# LISAVON

Production-oriented website and lead intake system for LISAVON, an AI, software engineering, digital marketing and technology education business.

## What is included

- Responsive home, service, work, academy, about, contact and privacy pages.
- Eight service detail pages and three academy learning paths.
- Project inquiry and academy interest forms with server-side validation, origin checks, request size limits, rate limiting and idempotent persistence.
- PostgreSQL storage and a durable notification outbox. A separate worker delivers notifications through Resend with retries.
- Search metadata, sitemap, robots rules, accessible navigation and a health endpoint.
- Unit, optional PostgreSQL integration and browser accessibility tests, plus GitHub Actions and a Render Blueprint.

Work examples are explicitly illustrative. Replace them with approved client case studies when available.

## Project history

The repository also retains the original planning documents in `docs/`, brand exports in `brand/` and the design-review prototype in `phase-1/`. The Next.js application at the repository root is the production implementation.

## Local setup

Use Node 22 and PostgreSQL 16 or a compatible PostgreSQL version.

1. Run `npm ci`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` and `SITE_URL`. Never commit real credentials.
3. Run `npm run db:generate` and `npm run db:deploy`.
4. Run `npm run dev` and open http://localhost:3000.
5. To deliver emails, configure a verified Resend sender and run `npm run worker` in another terminal. Submissions are saved even while the worker is offline.

## Verification

See [Phase 5 release](docs/PHASE-5-RELEASE.md) for production checks, monitoring, performance tests and recovery procedures.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

For database integration tests, use a disposable database, run migrations and set `RUN_DATABASE_TESTS=1` with `DATABASE_URL`. The test deletes its own submission. CI provisions PostgreSQL automatically.

## Production deployment

### Vercel + Render + Neon

For a split deployment, connect this repository to Vercel as the frontend and run the same Next.js application on Render as the API. Set `BACKEND_URL` on Vercel to the Render HTTPS origin before building. The frontend then proxies the two submission endpoints to Render. Set `SITE_URL` on both platforms to the exact public Vercel origin. Leave `BACKEND_URL` unset on Render.

Set `DATABASE_URL` and a random `RATE_LIMIT_SECRET` of at least 32 characters on Render only. Use a direct Neon connection for `npm run db:deploy` and a pooled connection for application traffic if needed. Run migrations once before accepting traffic. Keep database credentials out of Git and browser-visible environment variables. Configure a separate notification worker with the database URL and verified email provider credentials if email delivery is required.

The existing Render Blueprint below provisions its own PostgreSQL database. For Neon, create the web service separately and supply the Neon URL instead.

The `render.yaml` Blueprint defines a paid web service, worker and PostgreSQL database. Review current costs before creating resources. Connect the repository to Render, review the Blueprint and provide the requested environment values. Set `SITE_URL` to the exact public HTTPS origin, configure `CONTACT_EMAIL`, and supply the worker's `RESEND_API_KEY`, `EMAIL_FROM` and `NOTIFICATION_EMAIL`. The sender domain must be verified with Resend. Render generates the rate-limit secret. Use a secret manager for other hosts.

The web service runs migrations before deployment. The worker may start before the first migration completes and retries database failures. Check health, submit a real test inquiry, verify its database record and notification, and inspect worker logs. Configure backups and test restores. Apply backward-compatible schema changes when deploying rolling releases.

## Operations and security

Phase 6 adds practical guides, optional campaign attribution and a restricted growth register. See [Phase 6 growth operations](docs/PHASE-6-GROWTH.md).

Phase 4 configuration, restricted lead review, notification recovery, retention and backup checks are documented in [Phase 4 operations](docs/PHASE-4-OPERATIONS.md). The worker requires a verified email sender and provider credentials before notifications can be delivered.

- `/api/health` is a process liveness check. It does not assert database or email availability.
- Rate limiting uses a shared bucket by default. Set `TRUST_PROXY_HOPS` only after verifying your host's trusted proxy chain and that clients cannot spoof the selected address. Otherwise keep it at zero and apply edge rate limiting for higher traffic.
- Failed notifications remain in `NotificationJob` with status `FAILED`. Monitor worker logs and database backlog. After fixing configuration, an authorized operator can reset failed jobs to `PENDING` with attempts zero and a current `nextAttemptAt`. Review potential duplicates before replaying.
- Submissions contain personal information. Restrict database access, establish retention and deletion procedures, and review the privacy page against applicable Ugandan and client-market requirements before launch. No admin dashboard is exposed publicly.
- The notification provider's idempotency window is limited. A crash after provider acceptance can produce duplicate mail on later retries. The database remains the source of truth.
- Configure HTTPS, monitoring, backups, secret rotation and an incident owner before accepting live leads.

## Structure

- `app/` contains routes and API handlers.
- `components/` contains reusable UI and forms.
- `lib/` contains service content, validation and persistence logic.
- `prisma/` contains the schema and versioned migrations.
- `worker/` processes the notification outbox.
- `tests/` contains unit, database and browser tests.

## Live hosting

Production uses Vercel for the frontend, Render for the API, and Neon for PostgreSQL. Both hosts track the GitHub `main` branch. Vercel requires `BACKEND_URL` and `SITE_URL`. Render requires `DATABASE_URL`, `RATE_LIMIT_SECRET`, `SITE_URL` and `RUN_MIGRATIONS=1`. Store credentials in the hosting secret managers. Never commit `.env` files or database URLs containing real passwords.

The Render `/api/ready` endpoint checks database connectivity and required tables. After a deployment, verify the frontend and submit a controlled test inquiry when notification processing is configured.
