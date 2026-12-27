import { afterAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { db } from "../lib/db";
import { storeLead } from "../lib/lead-store";

const enabled = process.env.RUN_DATABASE_TESTS === "1" && !!process.env.DATABASE_URL;
const key = randomUUID();
const createdIds: string[] = [];
const data = { name: "Test Operator", email: "test@example.com", service: "web-development",
  description: "An isolated integration test inquiry.", contactPreference: "email" as const };
describe.skipIf(!enabled)("atomic lead receipts", () => {
  it("deduplicates concurrent requests, rejects changed payloads and expires receipts", async () => {
    const results = await Promise.all(Array.from({ length: 8 }, () => storeLead(key, "hash-a", "INQUIRY", data)));
    expect(results.filter(r => r === "created")).toHaveLength(1);
    expect(results.filter(r => r === "replayed")).toHaveLength(7);
    expect(await storeLead(key, "hash-b", "INQUIRY", data)).toBe("conflict");
    const receipt = await db.requestReceipt.findUniqueOrThrow({ where: { key }, include: { submission: { include: { notification: true } } } });
    if (receipt.submissionId) createdIds.push(receipt.submissionId);
    expect(receipt.submission?.notification?.status).toBe("PENDING");
    await db.requestReceipt.update({ where: { key }, data: { expiresAt: new Date(0) } });
    expect(await storeLead(key, "hash-b", "INQUIRY", data)).toBe("created");
  });
});
afterAll(async () => {
  if (enabled) {
    const receipt = await db.requestReceipt.findUnique({ where: { key } });
    await db.requestReceipt.deleteMany({ where: { key } });
    if (receipt?.submissionId) createdIds.push(receipt.submissionId);
    if (createdIds.length) await db.submission.deleteMany({ where: { id: { in: createdIds } } });
  }
  await db.$disconnect();
});
