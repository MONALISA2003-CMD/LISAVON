import { randomUUID } from "node:crypto";

const raw = process.env.RELEASE_BASE_URL || process.env.SITE_URL;
if (!raw) throw new Error("Set RELEASE_BASE_URL to the website origin.");
const url = new URL(raw);
const local = ["localhost", "127.0.0.1"].includes(url.hostname);
if ((!local && url.protocol !== "https:") || url.pathname !== "/" || url.search || url.hash || url.username || url.password)
  throw new Error("Use an HTTPS origin or a local test origin.");
const base = url.origin;
let failures = 0;
function check(label, condition) {
  console.log((condition ? "PASS " : "FAIL ") + label);
  if (!condition) failures++;
}
async function request(path, options = {}) {
  return fetch(new URL(path, base), { ...options, cache: "no-store", signal: AbortSignal.timeout(60_000), redirect: "error" });
}
async function run() {
  for (const path of ["/", "/services", "/services/web-development", "/work", "/academy", "/academy/ai", "/about", "/contact", "/privacy"]) {
    const response = await request(path);
    const html = await response.text();
    check(path + " renders", response.ok && html.includes("<h1"));
    const canonical = path === "/" ? base : new URL(path, base).href;
    check(path + " canonical", html.includes('rel="canonical"') && html.includes('href="' + canonical + '"'));
    if (path === "/") {
      check("security headers", response.headers.get("x-content-type-options") === "nosniff" &&
        !!response.headers.get("content-security-policy")?.includes("frame-ancestors"));
    }
  }
  const ready = await request("/api/ready");
  const state = await ready.json();
  check("database readiness", ready.ok && state.status === "ready" && state.database === "connected");
  const sitemap = await request("/sitemap.xml");
  const xml = await sitemap.text();
  check("canonical sitemap", sitemap.ok && xml.includes(base + "/services/web-development") && !xml.includes("/api/"));
  const robots = await request("/robots.txt");
  check("robots sitemap", robots.ok && (await robots.text()).includes(base + "/sitemap.xml"));
  check("unknown route returns 404", (await request("/services/not-a-real-service")).status === 404);
  const key = randomUUID();
  async function submit(body, origin = base) {
    return request("/api/inquiries", { method: "POST", headers: {
      Origin: origin, "Content-Type": "application/json", "Idempotency-Key": key
    }, body: JSON.stringify(body) });
  }
  check("invalid inquiry rejected", (await submit({ name: "x" })).status === 400);
  check("untrusted origin rejected", (await submit({}, "https://untrusted.example")).status === 403);
  if (process.argv.includes("--submit")) {
    if (!local && !process.argv.includes("--confirm-live")) throw new Error("Live submission requires --confirm-live.");
    const token = randomUUID();
    const body = { name: "LISAVON Release Check", email: "release-check+" + token + "@example.com",
      service: "web-development", description: "LISAVON automated release verification. No client follow up is needed." };
    console.log("Release check token: " + token);
    check("synthetic inquiry accepted", (await submit(body)).status === 201);
    check("synthetic replay deduplicated", (await submit(body)).status === 200);
    check("changed payload rejected", (await submit({ ...body, name: "Changed Release Check" })).status === 409);
  }
}
try { await run(); } catch (error) {
  console.error("Release check failed: " + (error instanceof Error ? error.message : "network error"));
  failures++;
}
if (failures) process.exitCode = 1;
