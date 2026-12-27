import { db } from "../lib/db";
import { randomUUID } from "node:crypto";
import { MAX_ATTEMPTS, retryDecision } from "../lib/notification-policy";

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
    if (job.attempts > MAX_ATTEMPTS) throw new Error("attempts_exhausted");
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(15_000),
      headers: { Authorization: "Bearer " + mailConfig.apiKey, "Content-Type": "application/json", "Idempotency-Key": "lisavon-notification/" + job.id },
      body: JSON.stringify({
        from: mailConfig.from, to: [mailConfig.to], reply_to: s.email,
        subject: s.isSynthetic ? "[RELEASE CHECK] LISAVON notification" :
          s.kind === "INQUIRY" ? "New LISAVON project inquiry" : "New LISAVON academy interest",
        text: ["Submission: " + s.id, "Type: " + s.kind, "Name: " + s.name, "Email: " + s.email,
          "Service: " + s.service, "Company: " + (s.company || "—"), "Phone: " + (s.phone || "—"),
          "Country: " + (s.country || "Not provided"), "Budget: " + (s.budget || "Not provided"),
          "Reply preference: " + s.contactPreference,
          "Project: " + (s.description || "—")].join("\n")
      })
    });
    if (!response.ok) throw new Error("provider_" + response.status);
    const result = await response.json() as { id?: string };
    await db.notificationJob.updateMany({ where: guard, data: { status: "SENT", providerId: result.id, leaseUntil: null, errorCode: null } });
    log("notification_sent", job.id);
  } catch {
    const { failed, nextAttemptAt } = retryDecision(job.attempts, Date.now());
    await db.$transaction(async tx => {
      const result = await tx.notificationJob.updateMany({ where: guard, data: {
        status: failed ? "FAILED" : "PENDING", leaseUntil: null, errorCode: "delivery_failed", nextAttemptAt
      } });
      if (failed && result.count) await tx.opsAlert.upsert({
        where: { jobId: job.id }, create: { jobId: job.id, category: "notification_failed" },
        update: { acknowledgedAt: null, deliveredAt: null, deliveryAttempts: 0, nextDeliveryAt: new Date() }
      });
    });
    log(failed ? "notification_failed" : "notification_retry", job.id);
  }
  return true;
}

async function deliverAlert() {
  const endpoint = process.env.OPS_ALERT_WEBHOOK_URL;
  if (!endpoint) return;
  const url = new URL(endpoint);
  if (url.protocol !== "https:" || url.username || url.password) throw new Error("invalid_alert_configuration");
  const alert = await db.$transaction(async tx => {
    const [row] = await tx.$queryRaw<{ id: string }[]>`
      SELECT id FROM "OpsAlert" WHERE "acknowledgedAt" IS NULL AND "deliveredAt" IS NULL
      AND "deliveryAttempts" < 5 AND "nextDeliveryAt" <= now()
      ORDER BY "createdAt" ASC FOR UPDATE SKIP LOCKED LIMIT 1
    `;
    if (!row) return null;
    return tx.opsAlert.update({ where: { id: row.id }, data: {
      deliveryAttempts: { increment: 1 }, nextDeliveryAt: new Date(Date.now() + 300_000)
    } });
  });
  if (!alert) return;
  try {
    const response = await fetch(url, {
      method: "POST", signal: AbortSignal.timeout(15_000),
      headers: { "Content-Type": "application/json", "Idempotency-Key": alert.id },
      body: JSON.stringify({ id: alert.id, jobId: alert.jobId, category: alert.category })
    });
    if (!response.ok) throw new Error("alert_delivery_failed");
    await db.opsAlert.updateMany({ where: { id: alert.id, acknowledgedAt: null }, data: { deliveredAt: new Date() } });
    log("alert_delivered", alert.id);
  } catch {
    log("alert_delivery_failed", alert.id);
  }
}

async function main() {
  log("worker_started", randomUUID());
  let lastCleanup = 0;
  while (!stopping) {
    try {
      if (Date.now() - lastCleanup > 3_600_000) {
        await db.rateBucket.deleteMany({ where: { expiresAt: { lt: new Date() } } });
        await db.requestReceipt.deleteMany({ where: { expiresAt: { lt: new Date() } } });
        await db.metricEvent.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 30 * 86_400_000) } } });
        lastCleanup = Date.now();
      }
      const processed = await processOne();
      await deliverAlert();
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
