import { afterAll, describe, expect, it } from "vitest";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { randomUUID } from "node:crypto";
import { db } from "../lib/db";

const enabled = process.env.RUN_DATABASE_TESTS === "1" && !!process.env.DATABASE_URL;
const run = promisify(execFile);
let leadId: string | undefined;
let actionId: string | undefined;
async function growth(...args: string[]) {
  const result = await run(process.execPath, ["--import", "tsx", "scripts/growth.ts", ...args], {
    timeout: 30_000, env: { ...process.env, LEAD_OPERATOR: "Integration test" }
  });
  return JSON.parse(result.stdout);
}
describe.skipIf(!enabled)("growth operations", () => {
  it("records outcomes and reports them without exposing contact data", async () => {
    const lead = await db.submission.create({ data: {
      requestKey: randomUUID(), payloadHash: "test", kind: "INQUIRY", name: "Growth Test",
      email: "growth@example.com", service: "web-development", campaign: "uganda-web",
      createdAt: new Date(Date.now() - 86_400_000), status: "QUALIFIED"
    } });
    leadId = lead.id;
    const at = new Date(Date.now() - 60_000).toISOString();
    await growth("record", leadId, "DISCOVERY_HELD", at);
    await growth("record", leadId, "SIGNED", at);
    await growth("record", leadId, "PAYMENT_RECEIVED", at, "125.50", "USD");
    await expect(growth("record", leadId, "SIGNED", at)).rejects.toThrow();
    const action = await growth("add", "Review inquiry flow", "HIGH", "2027-01-08");
    actionId = action.id;
    await growth("action", actionId!, "DONE");
    const report = await growth("report", "30");
    expect(report.accepted.qualified).toBeGreaterThanOrEqual(1);
    expect(report.sales.collectedByCurrency.USD).toBe("125.50");
    expect(report.sales.signedEngagements).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(report)).not.toContain("growth@example.com");
  }, 90_000);
});
afterAll(async () => {
  if (leadId) await db.submission.deleteMany({ where: { id: leadId } });
  if (actionId) await db.growthAction.deleteMany({ where: { id: actionId } });
  await db.$disconnect();
});
