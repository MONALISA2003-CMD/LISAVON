import { randomUUID } from "node:crypto";
// Non-blocking diagnostics from Render's network. No valid inquiry is submitted.
if (process.env.RENDER === "true" && process.env.SITE_URL) {
  const origin = new URL(process.env.SITE_URL).origin;
  async function probe(label, path, options = {}) {
    try {
      const response = await fetch(new URL(path, origin), { ...options, signal: AbortSignal.timeout(20000), cache: "no-store" });
      const body = await response.text();
      const valid = label === "homepage" ? response.ok && body.includes("LISAVON") : label === "backend readiness" ? (() => { try { const data = JSON.parse(body); return response.ok && data.status === "ready" && data.database === "connected"; } catch { return false; } })() : response.status === 400;
      console.log("Public routing probe " + label + ": HTTP " + response.status + "; expected content: " + valid);
    } catch (error) {
      console.log("Public routing probe " + label + ": failed (" + (error?.cause?.code || error?.name || "network error") + ")");
    }
  }
  await probe("homepage", "/");
  await probe("backend readiness", "/api/ready");
  await probe("invalid inquiry validation", "/api/inquiries", {
    method: "POST", headers: { Origin: origin, "Content-Type": "application/json", "Idempotency-Key": randomUUID() },
    body: JSON.stringify({ name: "x" })
  });
}
