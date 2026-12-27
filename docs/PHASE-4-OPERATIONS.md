# Phase 4 operations

## What runs

The website accepts project inquiries and academy interest through server routes. The server checks the origin, limits request size and rate, validates fields and saves the submission and notification job in one PostgreSQL transaction. A locked receipt protects concurrent retries for 24 hours. Reusing a live key with a different payload returns a conflict. A database failure returns an error and the form retains its contents.

The notification worker claims jobs using PostgreSQL row locks and leases. It retries after 1, 5, 30 and 120 minutes, then records an operator alert. The job ID is the email provider idempotency key. A provider may accept an email before a worker crashes, so check delivery history before manually retrying.

## Render setup

Keep DATABASE_URL and RATE_LIMIT_SECRET in Render secrets. Set SITE_URL to the exact public origin and ADDITIONAL_ALLOWED_ORIGINS to any other approved HTTPS origins. Keep TRUST_PROXY_HOPS at zero until the proxy chain has been verified. The default shared rate limit is deliberately conservative and may require edge protection as traffic grows.

Configure RESEND_API_KEY, EMAIL_FROM with a verified sender, and NOTIFICATION_EMAIL with the operator mailbox. Then set RUN_NOTIFICATION_WORKER to 1 to run the worker alongside the web process. This shares the web service resources and stops when a free Render service sleeps. For continuous delivery, use a separately provisioned background worker with the same database and email secrets. Leave RUN_NOTIFICATION_WORKER at 0 on the web service in that arrangement. Review hosting costs before provisioning.

An optional OPS_ALERT_WEBHOOK_URL receives only the alert ID, job ID and category over HTTPS. Treat the URL as a secret. Delivery is retried up to five times. Alerts remain in the database until acknowledged even when the webhook fails. Monitor the backlog and worker logs independently.

Deploy migrations before the new application starts. The readiness endpoint at /api/ready checks the required tables. The health endpoint at /api/health checks process liveness only. Verify an authorized synthetic inquiry and actual email receipt before declaring notifications ready.

## Restricted operator access

Run these commands from a trusted workstation or restricted service environment with DATABASE_URL in its secret manager. Access is controlled by database credentials. Do not expose these commands through a public route. Use a named database identity with only the permissions needed for the task. Set LEAD_OPERATOR to the operator name before reading personal details or changing records.

    npm run leads -- health
    npm run leads -- list
    npm run leads -- show LEAD_UUID
    npm run leads -- status LEAD_UUID QUALIFIED
    npm run leads -- alerts
    npm run leads -- retry JOB_UUID
    npm run leads -- ack ALERT_UUID
    npm run leads -- metrics

List omits contact details. Show prints personal information to the terminal, so avoid shared terminals and logs. Status changes record the previous value, next value, operator and timestamp. Review new leads on working days. A retry only resets a failed job and acknowledges its alert. Inspect the provider before retrying to reduce duplicate mail.

## Retention and recovery

Have the owner and a qualified privacy adviser approve the retention period and processor arrangements. Set LEAD_RETENTION_DAYS only after approval. The retention command previews closed records older than that period. Active leads are excluded. The confirm option deletes eligible records and their associated jobs and audit changes. Review the preview and backup implications first.

    npm run leads -- retention
    npm run leads -- retention --confirm

The worker removes expired receipts and rate buckets hourly. It also removes measurement events older than 30 days. Without a running worker, schedule equivalent cleanup through a restricted maintenance process.

Confirm the Neon backup and recovery window in the project settings. Before a release, restore to an isolated branch or database, check record counts and run the application against that copy with notifications disabled. Restrict access to restored personal data. Record the restore result and responsible operator. For a failed release, roll back the application deployment and preserve the database. Review migration compatibility before any schema rollback.

## Measurement

Measurement is off until the visitor allows it through Privacy choices. The visitor can change the choice at any time. Events contain an allowlisted public path, service or track, or contact channel. They contain no form contents or lead identifiers. Database submission counts are authoritative. Consent gaps and retries can make event counts incomplete. Review monthly counts alongside manually qualified leads and exclude synthetic records.

## Verification

Use a disposable PostgreSQL database. Run migrations, set RUN_DATABASE_TESTS to 1 and run npm test. The integration suite exercises concurrent requests, conflicts and expiry. Run typecheck, lint, build and browser tests before deployment. Verify mail delivery, alert delivery and restoration in a safe environment with the intended configuration.
