import { afterAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { db } from "../lib/db";

const enabled = process.env.RUN_DATABASE_TESTS === "1" && !!process.env.DATABASE_URL;
const run = promisify(execFile);
let submissionId: string | undefined;
let jobId: string | undefined;
describe.skipIf(!enabled)("notification recovery", () => {
  it("retries provider failures and records an alert after exhaustion", async () => {
    const lead = await db.submission.create({ data: {
      requestKey: randomUUID(), payloadHash: "test", kind: "INQUIRY", name: "Recovery Test",
      email: "recovery@example.com", service: "web-development",
      notification: { create: { nextAttemptAt: new Date(0) } }
    }, include: { notification: true } });
    submissionId = lead.id;
    jobId = lead.notification!.id;
    async function once() {
      await run(process.execPath, ["--import", "tsx", "--import", "./tests/fixtures/fail-mail.mjs", "worker/notifications.ts", "--once"], {
        timeout: 30_000, env: { ...process.env, RESEND_API_KEY: "test", EMAIL_FROM: "test@example.com",
          NOTIFICATION_EMAIL: "operator@example.com", OPS_ALERT_WEBHOOK_URL: "" }
      });
    }
    await once();
    const retry = await db.notificationJob.findUniqueOrThrow({ where: { id: jobId } });
    expect(retry.status).toBe("PENDING");
    expect(retry.attempts).toBe(1);
    expect(retry.nextAttemptAt.getTime()).toBeGreaterThan(Date.now());
    await db.notificationJob.update({ where: { id: jobId }, data: { attempts: 4, nextAttemptAt: new Date(0) } });
    await once();
    expect((await db.notificationJob.findUniqueOrThrow({ where: { id: jobId } })).status).toBe("FAILED");
    expect((await db.opsAlert.findUniqueOrThrow({ where: { jobId } })).category).toBe("notification_failed");
  }, 60_000);
});
afterAll(async () => {
  if (jobId) await db.opsAlert.deleteMany({ where: { jobId } });
  if (submissionId) await db.submission.deleteMany({ where: { id: submissionId } });
  await db.$disconnect();
});
