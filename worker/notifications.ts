import { db } from "../lib/db";
import { randomUUID } from "node:crypto";

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.EMAIL_FROM;
const to = process.env.NOTIFICATION_EMAIL;
if (!apiKey || !from || !to || !process.env.DATABASE_URL) {
  console.error("Notification worker requires DATABASE_URL, RESEND_API_KEY, EMAIL_FROM and NOTIFICATION_EMAIL.");
  process.exit(1);
}
const mailConfig = { apiKey, from, to };
let stopping = false;
process.on("SIGTERM", () => { stopping = true; });
process.on("SIGINT", () => { stopping = true; });
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const log = (event: string, id?: string) => console.log(JSON.stringify({ event, id, time: new Date().toISOString() }));

async function processOne() {
  const leaseUntil = new Date(Date.now() + 120_000);
  const job = await db.$transaction(async tx => {
    const rows = await tx.$queryRaw<{ id: string }[]>`
      SELECT id FROM "NotificationJob"
      WHERE (status = 'PENDING' AND "nextAttemptAt" <= now())
         OR (status = 'PROCESSING' AND "leaseUntil" < now())
      ORDER BY "nextAttemptAt" ASC
      FOR UPDATE SKIP LOCKED LIMIT 1
    `;
    if (!rows[0]) return null;
    return tx.notificationJob.update({
      where: { id: rows[0].id },
      data: { status: "PROCESSING", leaseUntil, attempts: { increment: 1 } },
      include: { submission: true }
    });
  });
  if (!job) return false;
  const s = job.submission;
  const guard = { id: job.id, status: "PROCESSING" as const, leaseUntil };
  try {
    if (job.attempts > 5) throw new Error("attempts_exhausted");
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(15_000),
      headers: { Authorization: "Bearer " + mailConfig.apiKey, "Content-Type": "application/json", "Idempotency-Key": "lisavon-notification/" + job.id },
      body: JSON.stringify({
        from: mailConfig.from, to: [mailConfig.to], reply_to: s.email,
        subject: s.kind === "INQUIRY" ? "New LISAVON project inquiry" : "New LISAVON academy interest",
        text: ["Submission: " + s.id, "Type: " + s.kind, "Name: " + s.name, "Email: " + s.email,
          "Service: " + s.service, "Company: " + (s.company || "—"), "Phone: " + (s.phone || "—"),
          "Project: " + (s.description || "—")].join("\n")
      })
    });
    if (!response.ok) throw new Error("provider_" + response.status);
    const result = await response.json() as { id?: string };
    await db.notificationJob.updateMany({ where: guard, data: { status: "SENT", providerId: result.id, leaseUntil: null, errorCode: null } });
    log("notification_sent", job.id);
  } catch {
    const delays = [1, 5, 30, 120];
    const failed = job.attempts >= 5;
    await db.notificationJob.updateMany({ where: guard, data: {
      status: failed ? "FAILED" : "PENDING", leaseUntil: null, errorCode: "delivery_failed",
      nextAttemptAt: new Date(Date.now() + (delays[Math.min(job.attempts - 1, 3)] ?? 120) * 60_000)
    } });
    log(failed ? "notification_failed" : "notification_retry", job.id);
  }
  return true;
}

async function main() {
  log("worker_started", randomUUID());
  let lastCleanup = 0;
  while (!stopping) {
    try {
      if (Date.now() - lastCleanup > 3_600_000) {
        await db.rateBucket.deleteMany({ where: { expiresAt: { lt: new Date() } } });
        lastCleanup = Date.now();
      }
      const processed = await processOne();
      if (process.argv.includes("--once")) break;
      if (!processed) await sleep(3000);
    } catch {
      log("worker_database_error");
      if (process.argv.includes("--once")) { process.exitCode = 1; break; }
      await sleep(5000);
    }
  }
}
main().finally(() => db.$disconnect());
