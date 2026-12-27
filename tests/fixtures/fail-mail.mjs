// The worker integration test must never contact a real email provider.
globalThis.fetch = async () => new Response(null, { status: 503 });
