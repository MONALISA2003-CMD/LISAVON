import { db } from "@/lib/db";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    await db.$queryRaw`SELECT 1 FROM "Submission" LIMIT 0`;
    await db.$queryRaw`SELECT 1 FROM "NotificationJob" LIMIT 0`;
    await db.$queryRaw`SELECT 1 FROM "RateBucket" LIMIT 0`;
    await db.$queryRaw`SELECT 1 FROM "RequestReceipt" LIMIT 0`;
    await db.$queryRaw`SELECT 1 FROM "OpsAlert" LIMIT 0`;
    await db.$queryRaw`SELECT 1 FROM "StatusChange" LIMIT 0`;
    await db.$queryRaw`SELECT 1 FROM "MetricEvent" LIMIT 0`;
    await db.$queryRaw`SELECT "campaign" FROM "Submission" LIMIT 0`;
    await db.$queryRaw`SELECT 1 FROM "SalesActivity" LIMIT 0`;
    await db.$queryRaw`SELECT 1 FROM "GrowthReview" LIMIT 0`;
    await db.$queryRaw`SELECT 1 FROM "GrowthAction" LIMIT 0`;
    return Response.json({ status: "ready", database: "connected" }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ status: "unavailable", database: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
