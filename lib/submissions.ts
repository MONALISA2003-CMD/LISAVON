import "server-only";
import { createHash, createHmac } from "node:crypto";
import { isIP } from "node:net";
import { Prisma, SubmissionKind } from "@prisma/client";
import { db } from "./db";
import { academySchema, inquirySchema, requestKeySchema } from "./validation";

const MAX_BYTES = 16 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
class RequestError extends Error {
  constructor(public status: number, message: string, public retryAfter?: number) { super(message); }
}

function checkOrigin(request: Request) {
  const configured = process.env.SITE_URL;
  if (process.env.NODE_ENV === "production" && !configured) throw new RequestError(503, "Service unavailable.");
  let allowed: string[];
  try {
    allowed = [new URL(configured || request.url).origin];
    for (const value of (process.env.ADDITIONAL_ALLOWED_ORIGINS || "").split(",").map(v => v.trim()).filter(Boolean)) {
      const url = new URL(value);
      if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) throw new Error("Invalid origin");
      allowed.push(url.origin);
    }
  } catch { throw new RequestError(503, "Service unavailable."); }
  if (!allowed.includes(request.headers.get("origin") || "")) throw new RequestError(403, "Request origin is not allowed.");
}

async function readLimitedJson(request: Request): Promise<unknown> {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BYTES) throw new RequestError(413, "Request is too large.");
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))
    throw new RequestError(400, "Expected JSON.");
  const reader = request.body?.getReader();
  if (!reader) throw new RequestError(400, "Missing request body.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) { await reader.cancel(); throw new RequestError(413, "Request is too large."); }
    chunks.push(value);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { throw new RequestError(400, "Invalid JSON."); }
}

async function rateLimit(request: Request, kind: SubmissionKind) {
  const secret = process.env.RATE_LIMIT_SECRET;
  if (process.env.NODE_ENV === "production" && (!secret || secret.length < 32))
    throw new RequestError(503, "Service unavailable.");
  const hops = Number(process.env.TRUST_PROXY_HOPS || 0);
  const forwarded = (request.headers.get("x-forwarded-for") || "").split(",").map(v => v.trim());
  const candidate = Number.isInteger(hops) && hops > 0 ? forwarded[forwarded.length - hops] : "";
  const client = candidate && isIP(candidate) ? candidate : "shared";
  const digest = createHmac("sha256", secret || "local-development-only").update(client).digest("hex");
  const now = Date.now();
  const bucket = Math.floor(now / WINDOW_MS);
  const key = kind + ":" + bucket + ":" + digest;
  const expiresAt = new Date((bucket + 1) * WINDOW_MS);
  const row = await db.rateBucket.upsert({ where: { key }, create: { key, count: 1, expiresAt }, update: { count: { increment: 1 } } });
  const limit = client === "shared" ? 120 : 10;
  if (row.count > limit) throw new RequestError(429, "Too many requests. Please try again later.", Math.ceil((expiresAt.getTime() - now) / 1000));
}

export async function handleSubmission(request: Request, kind: SubmissionKind): Promise<Response> {
  try {
    checkOrigin(request);
    const key = requestKeySchema.safeParse(request.headers.get("idempotency-key"));
    if (!key.success) throw new RequestError(400, "A valid request key is required.");
    const input = await readLimitedJson(request);
    const parsed = (kind === "INQUIRY" ? inquirySchema : academySchema).safeParse(input);
    if (!parsed.success) return Response.json({ error: "Check the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
    await rateLimit(request, kind);
    const data = parsed.data;
    const hash = createHash("sha256").update(JSON.stringify({ kind, data })).digest("hex");
    try {
      await db.submission.create({
        data: {
          requestKey: key.data, payloadHash: hash, kind, name: data.name, email: data.email, service: data.service,
          description: "description" in data && typeof data.description === "string" ? data.description : undefined,
          company: "company" in data && typeof data.company === "string" ? data.company : undefined,
          phone: "phone" in data && typeof data.phone === "string" ? data.phone : undefined,
          notification: { create: {} }
        }
      });
      return Response.json({ accepted: true }, { status: 201 });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        const existing = await db.submission.findUnique({ where: { requestKey: key.data }, select: { payloadHash: true } });
        if (existing?.payloadHash === hash) return Response.json({ accepted: true }, { status: 200 });
        throw new RequestError(409, "This request key was already used.");
      }
      throw error;
    }
  } catch (error) {
    if (error instanceof RequestError) {
      return Response.json({ error: error.message }, { status: error.status, headers: error.retryAfter ? { "Retry-After": String(error.retryAfter) } : undefined });
    }
    console.error(JSON.stringify({ event: "submission_failed", kind, error: "service_unavailable" }));
    return Response.json({ error: "We could not save your request. Please try again." }, { status: 503 });
  }
}
