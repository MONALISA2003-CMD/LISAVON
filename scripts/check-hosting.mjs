// Verify the Vercel production build can reach Render and its PostgreSQL database.
if (process.env.VERCEL_ENV === "production") {
  const backend = process.env.BACKEND_URL;
  const site = process.env.SITE_URL;
  if (!backend || !site) throw new Error("BACKEND_URL and SITE_URL are required for production.");
  const origin = new URL(backend);
  if (origin.protocol !== "https:" || origin.pathname !== "/" || origin.search || origin.hash || origin.username || origin.password)
    throw new Error("BACKEND_URL must be an HTTPS origin.");
  let ready = false;
  for (let attempt = 0; attempt < 3 && !ready; attempt++) {
    try {
      const response = await fetch(new URL("/api/ready", origin), { signal: AbortSignal.timeout(45000), cache: "no-store" });
      const data = response.ok ? await response.json() : null;
      ready = data?.status === "ready" && data?.database === "connected";
    } catch {}
    if (!ready && attempt < 2) await new Promise(resolve => setTimeout(resolve, 3000));
  }
  if (!ready) throw new Error("Render or its PostgreSQL database is not ready.");
  console.log("Vercel build verified Render API and Neon database readiness.");
}
