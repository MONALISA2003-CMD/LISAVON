import { PrismaClient } from "@prisma/client";
import { randomUUID } from "node:crypto";

async function main() {
  const raw = process.env.DATABASE_URL;
  if (!raw || !process.argv.includes("--confirm-local") || process.env.NODE_ENV === "production")
    throw new Error("Use a disposable local test database and pass --confirm-local.");
  const source = new URL(raw);
  const name = source.pathname.slice(1);
  if (!["localhost", "127.0.0.1"].includes(source.hostname) || !/^[a-z][a-z0-9_]{0,35}_test$/.test(name))
    throw new Error("Only a local database with a name ending in _test is permitted.");
  const targetName = "lisavon_restore_test_" + randomUUID().replaceAll("-", "");
  const adminUrl = new URL(source); adminUrl.pathname = "/postgres";
  const targetUrl = new URL(source); targetUrl.pathname = "/" + targetName;
  const admin = new PrismaClient({ datasources: { db: { url: adminUrl.href } } });
  let created = false;
  try {
    await admin.$executeRawUnsafe(`CREATE DATABASE "${targetName}" TEMPLATE "${name}"`);
    created = true;
    const original = new PrismaClient({ datasources: { db: { url: source.href } } });
    const restored = new PrismaClient({ datasources: { db: { url: targetUrl.href } } });
    try {
      const counts = async (client: PrismaClient) => Promise.all([
        client.submission.count(), client.notificationJob.count(), client.requestReceipt.count(),
        client.statusChange.count(), client.opsAlert.count(), client.metricEvent.count(),
        client.salesActivity.count(), client.growthReview.count(), client.growthAction.count()
      ]);
      const [a, b] = await Promise.all([counts(original), counts(restored)]);
      if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error("Restored counts differ.");
      console.log("Local snapshot restored. Table counts match.");
    } finally { await original.$disconnect(); await restored.$disconnect(); }
  } finally {
    if (created) await admin.$executeRawUnsafe(`DROP DATABASE "${targetName}"`);
    await admin.$disconnect();
  }
}
main().catch(() => {
  console.error("Local restore check failed. Check the local database configuration and active connections.");
  process.exitCode = 1;
});
