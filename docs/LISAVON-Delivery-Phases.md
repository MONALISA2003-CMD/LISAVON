# LISAVON Website Delivery Phases

**Version** 1.1  
**Basis** LISAVON Website PRD v2.0  
**Status** Proposed delivery plan

## 1. Delivery goal

Launch a credible, accessible company website that explains LISAVON's services and captures qualified project inquiries. Treat the sequence below as milestone-based. Set dates after confirming capacity, vendors and content readiness.

## 2. Phase 0 — Discovery and decisions

**Owner** Founder with engineering support

- Confirm the launch scope, audiences, services and inquiry process.
- Confirm domain, verified email, optional WhatsApp and privacy contact.
- Gather approved logo assets, portfolio evidence and publishing permissions.
- Select hosting and data region after privacy review.
- Agree on proposed success metrics, retention and response expectations.

**Exit gate** Scope and owners recorded. Open decisions have an owner and due milestone. Live collection remains disabled until privacy and operations are approved.

## 3. Phase 1 — UX and visual design

**Owner** Design owner

- Create desktop and mobile wireframes for Home, Solutions, Work, Academy, About, Contact and Privacy.
- Specify navigation, typography, colors, spacing, buttons, cards and form states.
- Review accessibility, contrast, focus and reduced motion.
- Prepare approved copy and clearly labeled demo content.

**Exit gate** Founder approves the homepage and key page templates. Mobile navigation and form failure states are documented.

## 4. Phase 2 — Engineering foundation

**Owner** Engineering

- Initialize Next.js, TypeScript, styling tokens and shared components.
- Configure content validation, routing, metadata and sitemap generation.
- Set up PostgreSQL migrations, isolated environments and CI.
- Configure test tools, secrets and staging deployment.

**Exit gate** Production build passes in CI. Public routes and content schema work in staging.

## 5. Phase 3 — Public pages

**Owner** Engineering and content owner

- Implement the home page and three solution detail pages.
- Implement Work and project detail templates with truthful demo labels.
- Implement Academy, About, Contact and Privacy.
- Check responsive layouts, navigation, keyboard access and search metadata.

**Exit gate** All approved public pages render on desktop and mobile. Content owner approves claims and permissions.

## 6. Phase 4 — Lead capture and operations

Implementation and operator instructions are in [Phase 4 operations](PHASE-4-OPERATIONS.md). The release gate still requires configured email delivery, an operator review and a verified restore. Automated test results alone do not establish those operational checks.

**Owner** Engineering

- Implement server-side validation, idempotency and durable storage.
- Add notification outbox, worker, retries and operator alerts.
- Implement academy-interest capture and accessible form feedback.
- Configure restricted lead review, retention and backup procedures.
- Add privacy-reviewed conversion measurement.

**Exit gate** Valid, invalid, duplicate and outage scenarios pass. The operator can retrieve a lead and recover a failed notification.

## 7. Phase 5 — Quality and launch

The release procedure, automated checks and outstanding owner decisions are recorded in [Phase 5 release](PHASE-5-RELEASE.md).

**Owner** Engineering and founder

- Run PRD release tests, including keyboard and screen-reader checks.
- Review mobile performance, SEO, privacy configuration and content.
- Test backups and rollback in a safe environment.
- Deploy production, verify HTTPS and domain, and submit a synthetic inquiry.
- Verify notification delivery and exclude test records from reporting.

**Exit gate** Critical tests pass, owner approves launch, monitoring is active and rollback instructions are available.

## 8. Phase 6 — First 30 days

The operating plan, campaign links and reporting commands are in [Phase 6 growth operations](PHASE-6-GROWTH.md).

**Owner** Founder

- Review inquiries and follow up on working days.
- Review conversion, search and performance data weekly.
- Interview visitors or prospects about friction where practical.
- Compare results with proposed targets and revise assumptions at the monthly review.

**Exit gate** First performance report and prioritized improvement backlog are recorded.

## 9. Later releases

| Candidate | Dependency | Decision gate |
| --- | --- | --- |
| Insights and case studies | Approved original content | Content owner and publishing cadence agreed |
| Consultation booking | Availability and time-zone process | Scheduling provider and privacy review complete |
| Product landing pages | Working demos and support plan | Product owner confirms readiness |
| Paid academy | Instructors, dates and terms | Enrollment, payments and support scoped |
| AI assistant | Approved knowledge, budget and evaluation | Privacy, safety and usage controls tested |
| Customer portal | Validated product demand | Authentication, authorization and billing specified |

These features require their own scope and acceptance criteria before implementation.

## 10. Release checklist

- [ ] PRD requirements and critical tests traced to evidence.
- [ ] No placeholder contacts, unsupported claims or unapproved client material.
- [ ] Privacy notice, hosting region and data retention approved.
- [ ] Production secrets, HTTPS, database and worker verified.
- [ ] Inquiry and academy forms tested end to end.
- [ ] Monitoring, backup restoration and rollback verified.
- [ ] Founder approves the launch and follow-up workflow.

## 11. Change management

Record new requests with the affected requirement, value, effort, risk and owner. Protect the launch scope. Review priorities after each phase and use evidence from the first month to choose follow-on work.

## 12. Deployment baseline checks

- Before provisioning, approve the Render region, cost envelope and privacy review.
- In staging, measure mobile latency from Uganda and confirm web memory, database connections and worker throughput.
- Verify the Resend sending domain, notification retry behavior and provider idempotency window.
- Test a database restore and application rollback. Confirm alerts reach the operator.
- Recheck actual costs and performance after the first 30 days.
