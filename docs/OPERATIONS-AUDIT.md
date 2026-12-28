# LISAVON operations audit

## Deployment topology

Vercel serves the frontend and proxies the inquiry, academy, measurement and readiness routes to Render when BACKEND_URL is set. Render connects to Neon. Configure SITE_URL to the public origin and keep DATABASE_URL and RATE_LIMIT_SECRET in Render's secret manager.

The Vercel /api/ready and /api/backend-ready routes both report Render database readiness. /api/health only checks the application process.

## Operational checks

* Check the latest production deployment on both hosts and request /api/backend-ready from Vercel and /api/ready from Render.
* Check Vercel runtime errors and Render logs. Run the production browser suite, lint, type checking, unit tests and dependency audit before releases.
* Monitor NotificationJob counts by status and the age of pending jobs. Configure a notification worker with DATABASE_URL, RESEND_API_KEY, EMAIL_FROM and NOTIFICATION_EMAIL to deliver messages. Verify the sender with the provider before enabling it.
* Review Neon recovery retention, backups, branch protection and restore procedures. Test restores in an isolated environment before relying on them.
* Configure alerts for failed readiness checks, growing notification backlog and failed deployments. Assign an operator to review them.
* Confirm proxy trust before changing TRUST_PROXY_HOPS. The shared default limits traffic across all clients.
* Set a documented retention schedule for submissions and restrict operator access. Do not include credentials or lead details in logs.

## Release checks

Use the public Vercel hostname and the Render hostname independently. A TLS reset on one client network can coexist with a successful platform-side request. Record DNS, TLS and HTTP results before changing domain configuration.

Run database integration tests only against a disposable database. A controlled end-to-end inquiry and notification check requires an authorized test recipient and a configured worker.
