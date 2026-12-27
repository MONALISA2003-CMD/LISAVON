import { db } from "@/lib/db";
import { metricSchema } from "@/lib/measurement";
import { checkOrigin, rateLimit, readLimitedJson, RequestError } from "@/lib/submissions";

export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const parsed = metricSchema.safeParse(await readLimitedJson(request));
    if (!parsed.success) throw new RequestError(400, "Invalid event.");
    await rateLimit(request, "MEASURE");
    await db.metricEvent.upsert({ where: { id: parsed.data.id }, create: parsed.data, update: {} });
    return new Response(null, { status: 204 });
  } catch (error) {
    return new Response(null, { status: error instanceof RequestError ? error.status : 503 });
  }
}
