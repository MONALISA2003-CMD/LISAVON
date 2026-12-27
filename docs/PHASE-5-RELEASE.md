# Phase 5 release and quality

## Release checks

The public site is served from https://lisavon-api.onrender.com. Set SITE_URL to the canonical public origin before building. The release check expects that origin in the canonical tags, sitemap and robots file.

    RELEASE_BASE_URL=https://lisavon-api.onrender.com npm run release:check

On PowerShell, set the variable with $env:RELEASE_BASE_URL before running the command. The default check reads public pages and sends invalid requests only. It checks security headers, database readiness, canonical links, sitemap, robots, missing pages and request validation. A failed check exits with a nonzero status.

For an authorized synthetic inquiry, add -- --submit --confirm-live to the npm command. The script prints a token before submitting. It verifies acceptance, replay and conflict handling. The server marks only the complete reserved test signature as synthetic. These records are excluded from the normal lead list and retention selection. Inspect the notification status with the restricted operator command before cleanup.

    npm run leads -- release-check TOKEN
    npm run leads -- release-check TOKEN --confirm

Cleanup deletes only synthetic submissions with the exact token and requires LEAD_OPERATOR. Keep the token in the release record until the check is complete. A synthetic email uses the reserved example.com domain. Do not treat a stored inquiry as proof of email delivery.

## Verification and monitoring

Run migrations and the full test suite against a disposable PostgreSQL database. Build the application before running browser tests with PLAYWRIGHT_PRODUCTION set to 1. GitHub Actions runs these checks on pushes and pull requests.

The public release workflow runs every six hours and can also be started manually. Render health checks cover process liveness. GitHub scheduled jobs can be delayed and do not provide continuous alerting. Review failed runs and configure repository notifications for the responsible operator. Monitor the notification backlog separately.

The performance script takes three mobile browser samples with CPU throttling and a simulated slow connection. Run it against the production build with RELEASE_BASE_URL set. The optional --enforce flag checks median lab LCP and CLS budgets. Field measurements require real traffic and cannot be inferred from this test. INP remains a field measurement target.

## Accessibility and content

Automated checks cover keyboard navigation, form labels, mobile overflow at 320, 768 and 1440 pixels, and selected WCAG rules. Before a formal launch, have a person test the main journeys with a screen reader, keyboard, text zoom and reduced motion. Review contrast and focus states in context. Confirm that service claims, example labels, contact details and privacy information are accurate.

## Recovery

For a local snapshot rehearsal, stop application connections to the disposable database, set DATABASE_URL to a local database whose name ends in _test, and run npm run quality:restore -- --confirm-local. The command creates a uniquely named local copy, compares table counts and removes that copy. It requires database creation privileges. It refuses remote hosts and production mode.

The Phase 5 schema change adds a defaulted column and index. The previous application can continue using the database. If a release fails, use the Render Deploys page to select an eligible previous successful deploy. Confirm the live health and inquiry paths after rollback. Render may disable automatic deploys after a rollback. Reenable them only after correcting the source and checking the saved configuration.

Do not reverse a database migration or restore production automatically. Confirm the Neon history window and restore a copy to an isolated branch for recovery testing. Restrict access to the copy and disable notifications there. Compare record counts and test the application before planning any production recovery. A production restore can interrupt connections and overwrite current data.

## Release owner checks

The owner must confirm the privacy notice and retention period, verified contact details, actual email delivery, alert ownership and the Neon recovery window. Test a provider notification and an isolated Neon restore before recording final launch approval. The local database snapshot test establishes local recovery behavior only.

## References

- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Render rollbacks](https://render.com/docs/rollbacks)
- [Neon restore documentation](https://neon.com/docs/postgres/backup-restore/branch-restore)
