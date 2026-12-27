# LISAVON Website Tech Stack

## Phase 6

The existing Next.js, TypeScript, Zod, Prisma and PostgreSQL stack supports published guides, optional campaign attribution and restricted growth reporting. No external analytics service is required. Search Console figures are entered manually after property verification.

## Phase 4 implementation

The application uses Next.js route handlers, TypeScript, Zod, Prisma and Neon PostgreSQL. A Node worker processes the database outbox and sends through Resend. The same application can run on Render, with optional Vercel API proxying. No analytics vendor or icon library is required. Operational requirements and deployment choices are documented in [Phase 4 operations](PHASE-4-OPERATIONS.md).

**Version** 2.0  
**Basis** LISAVON Website PRD v2.0  
**Status** Proposed implementation choices with deployment baseline

## 1. Stack summary

| Layer | Choice | Purpose |
| --- | --- | --- |
| Web framework | Next.js App Router | Public pages, server rendering and route handlers |
| Language | TypeScript | Typed components, schemas and server contracts |
| UI | React, Tailwind CSS and CSS variables | Responsive components and brand tokens |
| Content | Markdown with validated front matter | Service pages, projects and academy copy |
| Validation | Zod | Shared input schemas with server-side enforcement |
| Database | PostgreSQL | Inquiries, academy interest, idempotency and notification jobs |
| Database access | Prisma ORM and migrations | Typed data access and schema evolution |
| Email | Transactional email provider, selected before launch | Operator notifications |
| Jobs | PostgreSQL-backed durable outbox and worker | Retry notifications after persistence |
| Testing | Vitest, Playwright and axe-core | Unit, integration, browser and accessibility checks |
| Quality | ESLint, TypeScript checks and CI | Consistent automated verification |
| Hosting | Managed Next.js-compatible hosting and managed PostgreSQL | HTTPS, deployment and backups |
| Observability | Structured server logs, error monitoring and uptime checks | Operational visibility without form contents |

Select supported versions during project setup and commit the lockfile. Confirm framework, runtime and provider compatibility in CI before deployment.

## 2. Front-end approach

- Render public content as HTML with server components or prerendering where practical.
- Use client components for the mobile menu, form interaction and other stateful controls.
- Use CSS transitions for brief feedback and honor reduced-motion preferences.
- Define shared design tokens for Warm Ivory (#F5F2EA), Deep Ink (#17212B) and Slate Sapphire (#526D91).
- Use an approved logo master and optimize images. Use a refined serif heading face and readable sans-serif body face with suitable licenses.
- Maintain accessible labels, visible focus and sufficient contrast. Target WCAG 2.2 AA.

## 3. Backend and data

Use Next.js route handlers for POST /api/inquiries and POST /api/academy-interest. Validate on the server even when the browser validates first.

Use PostgreSQL transactions and uniqueness constraints for submission deduplication and notification outbox insertion. Keep private data out of public content and logs. A separate worker processes pending notification jobs and retries failures with bounded backoff.

Deploy the worker on a platform that supports scheduled or persistent processing. Confirm the hosting model before selecting an implementation. Do not depend on background execution after an HTTP response.

## 4. Environments and deployment

- Local development uses a local or isolated development database and a test email transport.
- Staging uses separate credentials, a protected preview and non-production test records.
- Production uses HTTPS, restricted database roles, managed secrets and real notification configuration.
- CI runs type checking, lint, unit tests, integration tests, browser smoke tests and a production build.
- Run migrations through a controlled deployment step. Review rollback compatibility and back up before risky changes.
- Choose hosting and data regions after the Uganda privacy and cross-border review described in the PRD.

## 5. Security and operations

Apply input and size limits, rate limiting, appropriate origin and cross-site protections, secure headers and output encoding. Restrict operator access and use MFA where supported. Avoid logging contact details or project descriptions.

Monitor request failures, queue age and exhausted jobs. Test backup restoration and manual notification retry. Define retention and deletion procedures before collecting live data.

## 6. Future additions

FastAPI, vector search and model providers are candidates for a separately scoped AI product. Add authentication, billing and an LMS only when the associated product requirements are approved. No AI model or vector database is required for the launch marketing site.

## 7. Deployment baseline

| Component | Preferred implementation |
| --- | --- |
| Web | Render paid Node web service running Next.js |
| Database | Render paid PostgreSQL in the same region |
| Worker | Render background worker from the same repository |
| Email | Resend transactional API with verified sending domain |
| CI | GitHub Actions for checks and controlled deployment |
| Monitoring | Render service metrics and logs, external uptime checks and an error tracker with personal-data scrubbing |
| Infrastructure | Version-controlled Render Blueprint plus documented secrets setup |

Start by evaluating Frankfurt for Uganda and European visitors. Measure real latency from Uganda and review data transfers before choosing a region. Render does not support in-place region changes. Keep the web service, worker and database in one region for private networking.

Use a paid database with backups. Confirm recovery windows and rehearse a restore. Start with a modest paid web instance and worker, then load-test memory and response times before sizing production. Increase capacity if tests show pressure.

### Cost planning

At the published entry compute prices reviewed for this plan, a $7 web service, $7 worker and $6 database total about $20 per month in base compute. This is an illustration, not a quote. Storage, bandwidth, email, domain, monitoring, staging, workspace features, taxes and usage can add cost. Check the current [Render pricing](https://render.com/pricing) and provider limits before purchase.

Set spending alerts where available. If the worker's continuous cost is unjustified, evaluate a scheduled job with a defined delay target and test its failure recovery before switching.

## 8. Reliability and security decisions

- Use one database transaction for the submission, idempotency record and outbox job. Enforce unique keys in PostgreSQL.
- Claim jobs with a bounded lease or row locking. Record attempts and retry times, and alert on exhausted jobs. Do not hold a database transaction open during an email API call.
- Use a stable Resend idempotency key per notification. Provider deduplication has a limited window, so retain job state and handle uncertain deliveries explicitly.
- Reuse database clients within each process. Set connection limits based on the database plan and all running instances. Enable pooling only when needed and verify Prisma compatibility. Use direct connections for migrations or session-dependent operations.
- Use separate least-privilege runtime and migration credentials. Keep secrets in managed environment configuration. Redact form contents from logs and error reporting.
- Enforce server validation, size limits, rate limits and appropriate origin protections. Test abuse controls against shared-network false positives.
- Test backup restoration, notification failure, concurrent submissions and rollback before launch.
- Enforce rate limits in a shared store or trusted edge service. A process-local counter is insufficient across instances. If using PostgreSQL counters, expire them promptly and minimize identifiers.
- Trust client IP headers only from the configured hosting proxy. Verify the proxy behavior in staging. Test rate limits on shared networks.
- Verify the sending domain and SPF/DKIM configuration with the email provider. Keep the sender fixed and validate any reply-to address.

## 9. Delivery and quality gates

Run type checks, lint, unit tests, database integration tests, Playwright journeys, axe checks and the production build in CI. Include manual keyboard and screen-reader review.

Check public HTML, metadata, sitemap and canonical URLs. Track Core Web Vitals with field data when available. Use repeatable mobile lab tests before field data exists.

Require a staging smoke test and owner approval for content, privacy and live contact details. Deploy migrations with backwards-compatible changes. Verify a synthetic inquiry and notification after release. Roll back the application if critical journeys fail while preserving stored submissions.

## 10. Scope and tradeoffs

The launch uses one web application, one database and one worker. The worker adds operating cost in exchange for durable notification retries. A managed queue can replace it later if volume or maintenance warrants the change.

PostgreSQL and Prisma are appropriate for the lead workflow. Keep the data access layer small and avoid adding Redis, microservices, vector search or a separate Python API until a product needs them.

Provider selection remains subject to budget, privacy review and real load testing. No infrastructure has been provisioned by this document.

## 11. References

- [Next.js App Router](https://nextjs.org/docs/app)
- [Next.js route handlers](https://nextjs.org/docs/app/getting-started/route-handlers)
- [Tailwind CSS with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [Prisma documentation](https://www.prisma.io/docs)
- [Playwright documentation](https://playwright.dev/docs/intro)
- [OWASP REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
- [Render Next.js deployment](https://render.com/docs/deploy-nextjs-app)
- [Render background workers](https://render.com/docs/background-workers)
- [Render regions](https://render.com/docs/regions)
- [Render PostgreSQL pooling](https://render.com/docs/postgresql-connection-pooling)
- [Render backup and recovery](https://render.com/docs/postgresql-backups)
- [Resend idempotency](https://resend.com/changelog/idempotency-keys)
