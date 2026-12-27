# LISAVON Website Architecture

## Phase 6 growth operations

Public guides use the existing static content and metadata system. A visitor can separately opt in to attach an allowlisted campaign to a submission. The browser keeps the first recognized campaign in session storage while permission remains enabled. The restricted growth CLI reads lead status history, sales activities, weekly search reviews and action records from PostgreSQL. It reports aggregates without contact details. See [Phase 6 growth operations](PHASE-6-GROWTH.md).

## Phase 4 implementation

Next.js route handlers validate requests and write submissions, notification jobs and expiring request receipts to Neon PostgreSQL. PostgreSQL row locks protect receipt reuse and worker claims. A separate worker process sends email through Resend, retries failures and records durable operator alerts. The restricted command line tool reviews leads and records status changes. An optional first party measurement route accepts only allowlisted events after visitor consent.

Render can run the worker alongside the web process when configured. Continuous delivery requires an always available worker. Vercel can proxy the public API to Render. See [Phase 4 operations](PHASE-4-OPERATIONS.md) for configuration, recovery and retention.

**Version** 1.1  
**Basis** LISAVON Website PRD v2.0  
**Status** Proposed architecture

## 1. Scope

The launch system serves public company content and captures project inquiries and academy interest. Products, customer accounts, billing and an interactive AI assistant are outside the launch architecture.

## 2. System context

```text
Visitor browser
    |
    | HTTPS
    v
Next.js web application ---- Published Markdown content
    |
    | Validated POST
    v
Submission service
    |
    | Database transaction
    v
PostgreSQL: inquiries / interests / idempotency / outbox
    |
    v
Notification worker ---> Transactional email provider
    |
    v
Operational logs and alerts ---> LISAVON operator
```

The public application and worker share data access contracts. The operator reviews private leads through restricted operational access.

## 3. Application boundaries

| Boundary | Responsibility |
| --- | --- |
| Presentation | Layouts, accessible components, responsive pages and form states |
| Content | Validate front matter, list published entries, resolve slugs and build sitemap |
| Submission service | Validate, authorize applicable operations, deduplicate and persist |
| Data access | Typed queries, transactions, migrations and least-privilege credentials |
| Notification worker | Claim jobs, send messages, retry and record outcomes |
| Operations | Monitoring, backups, recovery and restricted lead review |

Keep secrets and database access in server-only modules. Public content must never query private lead records.

## 4. Suggested repository structure

```text
src/
  app/
    page.tsx
    solutions/
    work/
    academy/
    about/
    contact/
    privacy/
    api/inquiries/route.ts
    api/academy-interest/route.ts
  components/
    layout/
    ui/
    forms/
  content/
    solutions/
    work/
  lib/
    content/
    validation/
    server/
      db/
      submissions/
      notifications/
  styles/
prisma/
  schema.prisma
  migrations/
worker/
tests/
  unit/
  integration/
  e2e/
```

This is a starting layout. Keep framework route conventions intact and enforce server-only imports.

## 5. Routes

Public routes follow the PRD

- /, /solutions and /solutions/[service]
- /work and /work/[slug]
- /academy, /about, /contact and /privacy

The service slugs are ai-automation, software-engineering and digital-growth. Return 404 for unknown or unpublished content. Generate canonical URLs and sitemap entries for published pages only.

## 6. Submission contract

### Project inquiry

POST /api/inquiries accepts name, email, service and description. Optional fields include company, country, budget and contact preference. A WhatsApp preference requires a phone number with country code.

### Academy interest

POST /api/academy-interest accepts name, email and topic. It records interest and makes no enrollment commitment.

Both endpoints accept an idempotency key. Validate payloads against server schemas and enforce the PRD's request-size and rate limits. Return 201 for a newly accepted submission, 200 for an identical replay, 400 for invalid input, 409 for conflicting key reuse, 413 for oversized requests, 429 for rate limits and 503 for temporary failures. Return only a safe confirmation or error and correlation ID.

### Transaction and failure behavior

1. Validate and normalize the request.
2. In a transaction, check the key and payload digest, then insert the submission and notification job if new.
3. Commit before acknowledging success. Enforce key uniqueness in the database to handle concurrent submissions.
4. The worker claims a job safely, sends through the provider and records the result.
5. Retry transient failures with bounded backoff. Alert the operator after exhaustion.

The proposed key window is 24 hours. A replay after expiry may create a new submission. A lost response can be retried with the same key. Email delivery can be duplicated if the provider accepts a message before a worker crash. Use provider deduplication when available.

## 7. Data model

| Entity | Key fields | Access |
| --- | --- | --- |
| Inquiry | ID, created time, contact fields, service, description, status, notice version | Restricted operator and server |
| AcademyInterest | ID, created time, name, email, topic, notice version | Restricted operator and server |
| IdempotencyRecord | Key, endpoint, payload digest, result reference, expiry | Server only |
| NotificationJob | ID, record reference, status, attempts, next attempt, error category | Worker and operator |
| ContentEntry | Slug, title, summary, body, category, publication state | Published entries public |

Use unique constraints for idempotency keys within their scope and for content slugs. Define retention and deletion for all personal data and backups before launch.

## 8. Security boundaries

- Terminate TLS at the hosting edge and enforce HTTPS.
- Validate untrusted inputs on the server and encode output in email and interfaces.
- Use restricted database roles, managed secrets and individual operator access.
- Apply request limits, rate limiting and appropriate origin or CSRF protections.
- Exclude form bodies and credentials from logs and analytics.
- Review hosting regions, processors and applicable Uganda privacy obligations before live collection.

## 9. Deployment and recovery

Maintain isolated staging and production environments. CI verifies tests and builds. Deploy compatible migrations with a documented rollback plan. Roll back the application if critical flows fail while preserving submitted records.

Monitor endpoint errors, pending-job age and exhausted jobs. Test backup restoration in isolation and verify a synthetic submission after each release. The owner reviews leads and failed jobs on working days.

## 10. Future boundaries

Introduce a separate AI service, vector storage, authentication or billing only when a product requires it. Review authorization, data isolation, cost and privacy for each new boundary.

## 11. Verification

Use the PRD's release tests for routes, forms, concurrency, outages, accessibility, SEO, analytics privacy and restoration. Record test evidence in CI or the release checklist.

## 12. Deployment baseline

Use a Render Node web service, paid Render PostgreSQL and a separate Render background worker in the same region. The worker sends through Resend with a stable notification idempotency key. GitHub Actions verifies changes before deployment. See the Tech Stack document for cost assumptions and region review.

Use private network connections where supported. Size database pools across web and worker instances. Use a direct connection for migrations. Rate limiting must use shared state or an appropriate edge control.

Frankfurt is a candidate region pending latency and privacy review. Region selection, budget and vendor agreements remain owner decisions. Keep infrastructure configuration in version control and secrets outside the repository.
