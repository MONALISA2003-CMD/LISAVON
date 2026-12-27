import { afterAll, describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import { randomUUID } from "node:crypto";

const enabled = process.env.RUN_DATABASE_TESTS === "1" && !!process.env.DATABASE_URL;
const db = new PrismaClient();
const requestKey = randomUUID();
describe.skipIf(!enabled)("PostgreSQL persistence", () => {
  it("creates an inquiry and notification atomically and enforces request uniqueness", async () => {
    const data = { requestKey, payloadHash: "test", kind: "INQUIRY" as const, name: "Test User",
      email: "test@example.com", service: "web-development", description: "Integration test submission." };
    const saved = await db.submission.create({ data: { ...data, notification: { create: {} } }, include: { notification: true } });
    expect(saved.notification?.status).toBe("PENDING");
    await expect(db.submission.create({ data })).rejects.toMatchObject({ code: "P2002" });
  });
});
afterAll(async () => {
  if (enabled) await db.submission.deleteMany({ where: { requestKey } });
  await db.$disconnect();
});
