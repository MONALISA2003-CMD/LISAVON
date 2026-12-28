import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
  async rewrites() {
    const backend = process.env.BACKEND_URL;
    if (!backend) return { beforeFiles: [] };
    const url = new URL(backend);
    if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password)
      throw new Error("BACKEND_URL must be an HTTPS origin.");
    return {
      beforeFiles: [
        ...["/api/inquiries", "/api/academy-interest", "/api/measure"].map(path => ({ source: path, destination: url.origin + path })),
        { source: "/api/ready", destination: url.origin + "/api/ready" },
        { source: "/api/backend-ready", destination: url.origin + "/api/ready" }
      ]
    };
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
        { key: "Strict-Transport-Security", value: "max-age=31536000" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
      ]
    }];
  }
};
export default config;
