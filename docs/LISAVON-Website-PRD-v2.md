# LISAVON Website Product Requirements Document

**Version** 2.0  
**Status** Proposed for stakeholder approval  
**Product owner** LISAVON founder  
**Delivery owner** LISAVON engineering lead  
**Positioning** AI & Digital Engineering  
**Brand line** Build. Automate. Grow. Learn.  
**Markets** Uganda and international business clients  
**Supersedes for review** LISAVON-Website-PRD.md (original retained)

## 1. Executive summary

Launch a fast, accessible, premium public website that turns business visitors into qualified project inquiries, establishes technical credibility through verifiable work and introduces LISAVON Academy. The launch experience is a company website with lead capture. Products, customer accounts and paid learning are later decisions.

Primary conversion is an accepted project inquiry. Secondary conversions are academy interest and contact-channel clicks. A click is not a confirmed sale or booking.

## 2. Context and assumptions

- LISAVON is an early-stage company serving Ugandan and international customers. The owner has software, AI and digital marketing capabilities.
- English is the launch language. Mobile users and variable connections are important design considerations.
- The founder handles inquiries manually at launch. Team size, response capacity and pricing remain to be confirmed.
- The approved visual direction uses Warm Ivory, Deep Ink and Slate Sapphire. The supplied logo is a raster concept; obtain or produce a reviewed vector master before using it at large print sizes.
- The $1,500 monthly revenue goal is a business aspiration. The website alone cannot guarantee revenue.
- No client testimonials, results, instructors or product availability are assumed. Publish verified material or clearly labeled demonstrations.

## 3. Outcomes and measurement

The following are **proposed targets**, not historical results. The owner should approve or revise them after the first 30 days of data.

| Metric | Definition and source | Initial target | Review |
| --- | --- | --- | --- |
| Qualified inquiries | Unique accepted inquiries manually marked qualified in the lead register | 8 per month by month 3 | Weekly |
| Inquiry completion | Accepted unique inquiries divided by unique form starts in consented analytics, where measurable | 20% or higher after baseline | Monthly |
| Discovery calls | Calls actually held and recorded by the owner | 4 per month by month 3 | Monthly |
| New clients | New signed engagements recorded in the sales register | 2 per month by month 3 | Monthly |
| Academy interest | Unique accepted topic-interest submissions | Establish baseline in month 1 | Monthly |
| Organic discovery | Search Console clicks to indexable service pages | Establish baseline after indexing | Monthly |
| Revenue | Collected business revenue from finance records, attributed to website only when known | Track against $1,500 monthly aspiration | Monthly |

A qualified inquiry has a reachable contact, a need matching LISAVON's services and a plausible next step confirmed by the owner. Budget disclosure is optional. Track lead status as new, contacted, qualified, won, lost or spam. Owner records decisions manually using restricted operational access.

Report counts alongside rates. Exclude test traffic and known spam. Consent gaps, blocked analytics and cross-device use can make funnel rates incomplete. Never infer revenue from form submissions.

## 4. Audiences and jobs

| Audience | Job to be done | Success |
| --- | --- | --- |
| Ugandan business owner | Find an understandable solution for a real operating or growth problem | Understands scope and can contact LISAVON on mobile |
| International buyer | Assess technical credibility and delivery reliability | Reviews evidence and submits a scoped inquiry |
| Learner or employer | Find relevant practical training | Understands availability and registers interest |
| Returning prospect | Find a prior example or contact route quickly | Reaches the relevant page without searching externally |

Validate assumptions with short interviews and task tests with representatives of these groups. Record findings and adjust priorities.

## 5. Scope and priority

**Must for launch**

- Public Home, Solutions, three service detail pages, Work, project detail template, Academy, About, Contact and Privacy.
- Project inquiry and academy-interest forms with server validation, persistence and notification handling.
- Verified contact links, responsive layout, accessible interaction, search metadata and sitemap.
- Basic privacy-conscious measurement and an operator process for follow-up.
- Monitoring, backup and rollback procedures.

**Should after launch**

- Insights publishing, booking integration, product landing pages and additional case studies.
- Workshop registration when dates, instructors and terms are confirmed.

**Could later**

- Authenticated products, subscriptions, payments, learning management, interactive AI assistant and customer portal.

**Excluded from launch** Custom billing, account registration, automated AI chat, public admin interface and a bespoke learning platform. Review future features through separate discovery and requirements.

## 6. Services and positioning

| Service | Scope | Example offer | Next action |
| --- | --- | --- | --- |
| AI & Automation | RAG assistants, workflow automation, integrations, consulting | Knowledge assistant using approved documents | Discuss an AI project |
| Software Engineering | Websites, mobile apps, APIs, business systems, maintenance | Inventory or CRM system | Request a project quote |
| Digital Growth | SEO, paid search, social media, content and analytics | Digital growth audit | Request an audit |
| Academy | Practical AI, software and marketing training | Team workshop or beginner course | Register interest |

Each service page explains the problem, intended audience, deliverables, process, evidence and next action. Pricing is quote-based until approved packages exist. Avoid guaranteed search rankings or fabricated impact.

## 7. Information architecture

Header navigation is Solutions, Work, Academy and About, with Start a Project as the primary action. The logo links to Home. Contact and Privacy are accessible in the footer.

| Route | Purpose | Indexing |
| --- | --- | --- |
| / | Company overview | Index |
| /solutions | Service overview | Index |
| /solutions/ai-automation | AI and automation | Index |
| /solutions/software-engineering | Software services | Index |
| /solutions/digital-growth | Marketing services | Index |
| /work | Real work and labeled demos | Index |
| /work/[slug] | Project case study | Index when published |
| /academy | Training tracks and interest | Index |
| /about | Story, values and process | Index |
| /contact | Project inquiry | Index |
| /privacy | Privacy notice | Index |

Return a real 404 for unknown routes. Redirect changed published slugs where practical. Keep previews and staging out of public search and protect staging access.

## 8. Homepage and responsive experience

### Desktop sequence

1. Header with logo, navigation and Start a Project.
2. Hero with “Intelligence built for business.” Supporting copy explains AI, software and digital growth for Uganda and international clients. Actions are Start a Project and Explore Solutions.
3. Four capability cards with outcome-focused descriptions.
4. Featured work with verified results or clearly labeled demonstrations.
5. Delivery process with Discover, Plan, Build, Launch and Improve.
6. Academy introduction with training tracks and interest link.
7. Final project invitation and footer.

### Layout guidance

| View | Layout |
| --- | --- |
| Small, around 320–767 px | Single column, compact header, expandable menu, stacked actions and full-width fields |
| Medium, around 768–1023 px | Two-column cards where space permits, readable line lengths |
| Large, 1024 px and above | Constrained content width near 1200 px, balanced hero columns, up to four capability cards |

Breakpoints are implementation starting points. Test actual content at 320, 768 and 1440 px and at zoom. Maintain logical reading order. Menu supports Escape, focus return and visible keyboard focus.

### Visual tokens

| Token | Value | Role |
| --- | --- | --- |
| Warm Ivory | #F5F2EA | Main background |
| Deep Ink | #17212B | Text, primary buttons and dark sections |
| Slate Sapphire | #526D91 | Restrained accents and links where contrast passes |

Use refined serif display headings and readable sans-serif body text. Initial scale is 48–64 px desktop hero, 32–40 px mobile hero, 28–36 px section headings and 16–18 px body. Use a 4/8/12/16/24/32/48/64 spacing scale. Prefer flat backgrounds, subtle borders and generous whitespace. Do not rely on color alone for status. Motion is optional, brief and disabled for reduced-motion preferences.

### Component states

- Buttons have default, hover, focus, pressed and disabled states with accessible names.
- Fields have labels, help text where needed, focus and inline error states.
- Cards have clear linked titles and visible focus treatment.
- Forms show submitting, success, validation failure, rate-limit and service-unavailable states.
- Work and academy pages show honest empty states when content is unavailable.

## 9. Functional requirements and acceptance

All requirements below are launch priorities unless marked otherwise. Tests may use isolated test data.

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-01 | Navigate between public pages | Every listed route loads; header, footer and mobile menu links resolve |
| FR-02 | Explain each service | Each service page includes problem, scope, process, evidence and contextual inquiry action |
| FR-03 | Display work honestly | Each item is labeled client work or demo; unpublished entries do not appear |
| FR-04 | Submit project inquiry | Valid submission creates one stored record and displays confirmation after persistence |
| FR-05 | Handle invalid input | Invalid fields show associated errors; server rejects invalid requests without storing them |
| FR-06 | Handle duplicate submission | Repeating the same request with the same idempotency key returns the original result within the key window |
| FR-07 | Notify operator | Accepted inquiry creates a durable notification job; transient failures are retried and visible to the operator |
| FR-08 | Capture academy interest | Valid name, email and topic are stored and acknowledged; no enrollment is implied |
| FR-09 | Preserve form data on failure | Network or server failure displays a retry option without clearing entered values |
| FR-10 | Provide contact alternatives | Only verified email and optional WhatsApp details are published |
| FR-11 | Publish content | Draft entries are excluded from public routes and sitemap; published entries have unique slugs |
| FR-12 | Measure conversions | Approved events fire once at defined points and exclude form contents |
| FR-13 | Present privacy information | Privacy notice is linked near forms and footer and matches actual processing |

### Form contract

Project form requires name, email, service and description. Company, country and budget are optional. Contact preference defaults to email. Selecting WhatsApp requires a phone number with country code.

Proposed limits are name 2–120 characters, email at most 254, description 20–5000 and company at most 160. Validate allowed service values on the server. Trim whitespace and reject malformed input. Accept plain text, safely encode any displayed content and never render submissions as HTML.

Proposed API routes

- POST /api/inquiries
- POST /api/academy-interest

Return 201 for a newly stored record, 200 for a recognized replay, 400 for invalid input, 409 for reuse of a key with a different payload, 413 for oversized requests, 429 for rate limiting and 503 for temporary unavailability. Return a generic error message and a correlation ID where appropriate. Never return private records.

The browser generates an idempotency key per submission attempt and retains it across retries. Store a key and payload digest with a proposed 24-hour expiry. Use a database uniqueness constraint and transaction to protect concurrent requests. A new edited submission receives a new key.

Persist the inquiry and notification job in one transaction. If the database is unavailable, return a failure and preserve the form. If email fails after persistence, retain the inquiry and retry the job without asking the visitor to resubmit. Use bounded exponential retry, alert on exhaustion and provide an operator recovery procedure.

## 10. Data and operations

### Records

- Inquiry — ID, timestamp, contact fields, service, description, optional budget and country, status, notice version and idempotency reference.
- Academy interest — ID, timestamp, name, email, topic and notice version.
- Notification job — ID, record reference, attempt count, next attempt, status and last error category.
- Content — slug, title, summary, body, category, publication state and timestamps.

Separate public content from private submissions. Use restricted database roles. The operator must have a secure way to review leads and retry notifications. Do not expose a public admin endpoint.

### Operational workflow

The owner reviews new leads on working days, updates status and follows up using the requested channel. Proposed first response target is two working days, subject to owner approval. Review failed notification jobs daily. Document backup schedule, restoration steps and responsible operator before launch.

## 11. Security and privacy

- Enforce HTTPS, server-side validation, request-size limits and parameterized database access.
- Start with a proposed 16 KB request limit and a configurable rate limit of 10 submissions per 10 minutes per IP, with additional abuse monitoring. Tune for shared networks and false positives.
- Return Retry-After on rate limiting. Use origin checks and CSRF protections where applicable to the chosen deployment and session model.
- Apply secure headers, dependency updates, secret management and least-privilege access. Escape untrusted content in emails and interfaces.
- Log operational IDs and error categories. Exclude raw message bodies, credentials and unnecessary personal data.
- Encrypt managed storage and backups where supported. Restrict staff access and review it periodically.
- Define retention and deletion before launch. A proposed starting period is 12 months for inactive inquiries, subject to legal and business review. Document exceptions and deletion from backups according to the backup lifecycle.
- Provide a privacy contact and a process for access, correction and deletion requests. Record requests securely and verify identity proportionately.
- Review Uganda's Data Protection and Privacy Act and Regulations with a qualified adviser. Confirm applicable PDPO registration and reporting obligations, hosting locations, processor terms and cross-border transfer safeguards before collecting live data.
- Assess applicable obligations for international visitors and any future marketing cookies. Do not enable optional tracking until required notices and consent controls are in place.

Reference the [Uganda PDPO](https://pdpo.go.ug/) and [2021 Regulations](https://pdpo.go.ug/media/2022/03/Data_Protection_and_Privacy_Regulations-2021.pdf). This document is a planning checklist, not legal advice.

## 12. Accessibility and performance

Target WCAG 2.2 AA for the complete launch experience. Test keyboard access, logical headings, labels, error associations, focus visibility, text resizing and screen-reader announcements.

Normal text should meet 4.5:1 contrast and large text 3:1, subject to WCAG exceptions. Check non-text control contrast and target sizes against the applicable criteria. Aim for comfortable touch targets and verify spacing where the standard allows exceptions.

Aim for good Core Web Vitals at the 75th percentile of real visits where sufficient field data exists

- LCP at most 2.5 seconds.
- INP at most 200 ms.
- CLS at most 0.1.

Optimize images, use appropriately sized fonts and avoid unnecessary client JavaScript. Before sufficient field data exists, run repeatable mobile lab tests and report their conditions. Lab tests do not establish field INP.

## 13. Search and content

- Use unique titles, descriptions, canonical URLs, semantic headings and crawlable links.
- Generate a sitemap of published canonical pages and configure robots directives.
- Add accurate organization structured data where supported. Verify domain ownership in Search Console.
- Publish original service content focused on customer questions. Avoid duplicate location pages and unsupported claims.
- Each case study includes challenge, approach, implementation and verified outcome. Obtain permission for names, screenshots and metrics.
- Content owner approves copy, claims, contact details, privacy notice and images before publication.

## 14. Measurement specification

Phase 6 adds optional campaign attribution with separate consent, published guides and a restricted growth register for discovery sessions, signed engagements, collected payments, search reviews and improvement actions. See [Phase 6 growth operations](PHASE-6-GROWTH.md).

Phase 4 implements optional first party events with consent stored in the visitor's browser. The database remains authoritative for accepted leads. Operator procedures and remaining release checks are in [Phase 4 operations](PHASE-4-OPERATIONS.md).

| Event | Trigger | Allowed properties |
| --- | --- | --- |
| service_view | Service detail viewed | Service slug |
| inquiry_start | First interaction with inquiry form | Service slug if known |
| inquiry_success | Server confirms accepted inquiry | Service slug |
| contact_click | Visitor activates contact link | Channel |
| academy_interest_success | Server confirms interest | Topic slug |
| work_view | Project detail viewed | Public project slug |

Use privacy-reviewed analytics. Do not send names, emails, phone numbers, descriptions or inquiry IDs to analytics. Count successful submissions in the database as the authoritative total. Deduplicate analytics events and respect consent choices. Owner reviews a monthly report.

## 15. Technical architecture

Proposed implementation uses Next.js and TypeScript, reusable token-based styles, structured Markdown content, PostgreSQL for private submissions and a transactional email provider with durable job processing. Use managed HTTPS hosting and separate staging and production configuration.

Render public content as static or server-rendered HTML where appropriate. Keep private form endpoints server-side. FastAPI and vector storage can be introduced for a defined AI feature. Select hosting, email and job infrastructure after confirming cost, operational ownership and data location.

## 16. Test plan and release gates

| Test | Scenario | Pass condition |
| --- | --- | --- |
| T-01 | Navigate at 320, 768 and 1440 px | No unintended horizontal overflow; controls remain usable |
| T-02 | Submit valid inquiry twice with same key | One record and one notification job |
| T-03 | Reuse key with changed payload | Conflict returned; original record unchanged |
| T-04 | Submit invalid or oversized input | Appropriate error; no record created |
| T-05 | Simulate database outage | Failure shown; form data retained |
| T-06 | Simulate email outage | Inquiry remains stored; retry and alert visible |
| T-07 | Exceed configured rate limit | 429 and retry guidance; no extra record |
| T-08 | Complete forms by keyboard and screen reader | Labels, focus, errors and confirmation are understandable |
| T-09 | Review public HTML and sitemap | Published canonical pages listed; drafts and private data absent |
| T-10 | Submit academy interest | One stored record and accurate acknowledgment |
| T-11 | Inspect analytics payloads | No personal form data; events respect consent |
| T-12 | Restore backup in isolated environment | Records recover and access remains restricted |
| T-13 | Check visual contrast and reduced motion | Applicable WCAG criteria pass manual and automated review |
| T-14 | Run production build and smoke tests | All launch routes and configured contact links work |

Automate unit tests for validation and status transitions, integration tests for persistence and retry, and end-to-end tests for primary journeys. Supplement automated accessibility checks with manual testing. Release requires all critical tests passing and owner approval of content and privacy configuration.

## 17. Delivery plan and ownership

| Stage | Owner | Exit condition |
| --- | --- | --- |
| Discovery | Founder | Services, audiences, contact details and scope confirmed |
| Design | Design owner | Desktop and mobile wireframes plus component states approved |
| Foundation | Engineering | Routes, tokens, content schema and CI build working |
| Implementation | Engineering | Public pages and secure forms pass integration tests |
| Content | Founder | Claims, work permissions and privacy notice approved |
| QA | Engineering and founder | Release gates pass on staging |
| Launch | Engineering | HTTPS, domain, monitoring and rollback verified |
| Review | Founder | First monthly metrics and lead feedback reviewed |

Estimate dates after available capacity and hosting are confirmed. Deploy staging first. Keep a rollback to the previous working release. Run a real test inquiry after deployment and remove test records from reporting.

## 18. Risks and dependencies

| Risk | Mitigation | Owner |
| --- | --- | --- |
| Limited portfolio evidence | Publish clearly labeled demos and obtain permission for client work | Founder |
| Too many launch features | Protect the launch scope and review additions separately | Founder |
| Spam or abuse | Rate limits, monitoring and server validation | Engineering |
| Lost leads | Durable storage, retry jobs, alerts and restore tests | Engineering |
| Weak mobile performance | Test on constrained connections and optimize assets | Engineering |
| Privacy or cross-border exposure | Review processing, vendors and applicable obligations before launch | Founder |
| Slow follow-up | Assign lead review and record status | Founder |
| Unverified brand assets | Confirm name rights and approve final logo files | Founder |

## 19. Open decisions

- Confirm official domain, contact email and optional WhatsApp number.
- Confirm legal business identity, privacy contact and applicable registration obligations.
- Select hosting, database region, email service and job runner.
- Approve retention period, privacy notice and analytics approach.
- Confirm actual portfolio material, permissions and training availability.
- Approve target metrics, response capacity and pricing policy.
- Assign named owners and launch date.

Wireframes can proceed with labeled placeholders. Live data collection requires the privacy, hosting and operational decisions to be resolved.

## 20. Research and references

- [Atlassian PRD guidance](https://www.atlassian.com/agile/product-management/requirements) informed scope, user needs and assumptions.
- [GOV.UK performance metrics](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service) informed baseline and measurement planning.
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) provides accessibility criteria.
- [OWASP Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) and [REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) informed request validation and security controls.
- [Google Search Essentials](https://developers.google.com/search/docs/essentials) informed crawlability and content requirements.
- [Core Web Vitals](https://web.dev/articles/vitals) informed performance targets.
- [Uganda PDPO](https://pdpo.go.ug/) and [Data Protection and Privacy Regulations](https://pdpo.go.ug/media/2022/03/Data_Protection_and_Privacy_Regulations-2021.pdf) inform the legal review checklist.

## 21. Wireframe and interaction detail

### Desktop home

```text
[LISAVON]      [Solutions] [Work] [Academy] [About]   [Start a Project]
[Intelligence built for business.]       [Approved abstract brand visual]
[AI, software and digital growth copy]
[Start a Project] [Explore Solutions]
[AI & Automation] [Software Engineering] [Digital Growth] [Academy]
[Featured work or labeled demos]
[Discover] [Plan] [Build] [Launch] [Improve]
[Academy introduction]  [Final project invitation]
[Footer: contact, navigation, privacy]
```

### Mobile home

```text
[LISAVON]                              [Menu]
[Headline]
[Supporting copy]
[Start a Project]
[Explore Solutions]
[Brand visual if it adds value]
[Capability cards stacked]
[Work] [Process] [Academy] [Invitation] [Footer]
```

The mobile menu expands below the header with an accessible expanded state. Escape closes it and returns focus to the toggle. Selecting a route closes the menu. The header must not obscure focused elements.

### Service and project templates

- Service page order is title, customer problem, deliverables, process, related work and contextual inquiry action.
- Project page order is project type, challenge, approach, implementation, evidence and related service link. Omit outcome metrics when unavailable.
- Contact page places the form alongside a short explanation on wide screens and stacks them on mobile. Show a contact alternative after a service failure.
- Academy page lists topics and availability, followed by an interest form. A topic selection prepopulates the form.
- Use real links for navigation and buttons for actions. Keep focus on the relevant error summary or field after invalid submission. Announce successful submission through an accessible status message.

## 22. Delivery verification and operational checks

| Requirement | Verification |
| --- | --- |
| FR-01 to FR-03 | Route smoke tests and content review on staging |
| FR-04 to FR-06 | API integration tests including concurrent replays and expired keys |
| FR-07 | Worker failure test, retry exhaustion alert and manual recovery drill |
| FR-08 to FR-10 | End-to-end form, failure and verified contact-link tests |
| FR-11 to FR-13 | Draft visibility, event payload and privacy notice review |

Use a proposed notification retry schedule of 1 minute, 5 minutes, 30 minutes and 2 hours. After exhaustion, mark the job failed and alert the operator. Manual retry reuses the job record. Delivery is at least once unless the chosen provider supports deduplication.

### Implementation and handover decisions

- Use a durable database-backed job queue or managed queue with a transactional outbox. The worker claims jobs safely across concurrent instances and records each attempt.
- Use the hosting provider's protected database console or a restricted internal tool for launch lead review. Require individual operator access and MFA where available. Document how to update lead status.
- Use separate staging and production databases and credentials. CI runs type checking, linting, tests and a production build before deployment.
- Test a simultaneous duplicate request, a lost response followed by retry and a replay after expiry. After expiry a request may create a new record, so show a clear retry window to the user.
- Verify that users can submit with JavaScript unavailable where supported by the chosen form implementation. If progressive enhancement is not supported, provide a visible email contact alternative.
- Run a short usability review with a business visitor and a learner on mobile. Record task completion, blockers and changes before launch.

Monitor endpoint errors, queue age and failed jobs. Proposed alert conditions are any exhausted notification job or repeated server errors over five minutes. Assign an on-call contact before launch. Use a synthetic test inquiry after deployment and verify storage and notification.

Rollback the application to the previous release if critical journeys fail. Preserve stored inquiries. Review database migrations for backwards compatibility before deployment and test restoration in a separate environment.

## 23. Decision and change control

The founder approves scope, content and business targets. Engineering owns implementation choices and test evidence. The founder and engineering lead may be the same person.

Record changes to launch scope with the reason, affected requirement IDs, effort and risk. Recheck acceptance criteria after changes. Review this PRD after usability testing and at the first monthly performance review.

## 24. Document review

This is a proposed specification. Its measurable targets and technical limits are starting assumptions pending owner review. A documentation score cannot establish product quality, legal compliance or launch readiness without implementation, testing and stakeholder validation.
