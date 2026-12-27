# LISAVON Website Product Requirements Document

**Version** 1.0  
**Status** Proposed for review  
**Product** LISAVON public company website  
**Brand line** Build. Automate. Grow. Learn.  
**Positioning** AI & Digital Engineering  
**Primary markets** Uganda and international business clients

## 1. Product summary

Build a premium, responsive company website that explains LISAVON's capabilities, demonstrates real work and converts interested visitors into qualified project inquiries. It should also introduce training and make room for future products.

The first release is a public marketing and lead-generation website. Product subscriptions, customer accounts and a learning management platform are future initiatives.

## 2. Goals and measures

| Goal | Measure |
| --- | --- |
| Generate qualified business inquiries | Valid project submissions and qualified leads per month |
| Establish credibility | Visits to work examples and inquiry conversion after viewing them |
| Attract local and international clients | Inquiries by country and service, collected voluntarily |
| Validate training demand | Course-interest submissions by topic |
| Grow organic discovery | Search impressions, clicks and relevant landing-page visits |

Establish baselines after launch. Review monthly. Revenue targets depend on conversion, pricing and delivery capacity and are not guaranteed by the website.

## 3. Audience and jobs

- **Business owner in Uganda** needs an understandable solution, practical examples and a convenient contact route.
- **International decision-maker** needs evidence of engineering capability, delivery process and a reliable consultation route.
- **Learner or employer** needs available training topics, delivery format and a way to register interest.
- **Product prospect** needs a clear description, demo and next step when a product is available.

## 4. Scope and priorities

### Launch essentials

- Home, Solutions, Work, Academy, About, Contact and Privacy pages.
- Dedicated solution detail pages for AI & Automation, Software Engineering and Digital Growth.
- Project inquiry form with server-side validation, durable submission storage and a company notification.
- Real case studies or explicitly labeled demonstration projects.
- Responsive navigation, accessible forms and basic search metadata.
- Email contact and optional WhatsApp link once the owner provides a verified number.

### Follow-on release

- Insights articles and content publishing workflow.
- Consultation scheduling with time-zone handling.
- Product landing pages and demo requests when products are ready.
- Workshop listings and enrollment when dates and instructors are confirmed.
- Privacy-conscious analytics and conversion reporting.

### Future opportunities

- Authenticated customer portal, subscriptions and billing.
- Interactive AI assistant using approved public content with usage limits.
- Learning platform with courses, progress and payments.
- Product catalog with checkout and support workflows.

### Out of scope for launch

Custom payment processing, user accounts, automated AI chat, a full learning management system and a public admin dashboard.

## 5. Services and offers

| Area | Capabilities | Example offer |
| --- | --- | --- |
| AI & Automation | RAG assistants, workflow automation, AI integration and consulting | AI knowledge assistant for company documents |
| Software Engineering | Websites, mobile apps, custom business systems, APIs and maintenance | Custom inventory or CRM system |
| Digital Growth | SEO, paid search, social media, content and analytics | Digital growth audit |
| Academy | Practical AI, software development and digital marketing training | Team workshop or beginner course |

Describe each offer through the customer's problem, deliverables, process and next action. Publish prices only when approved. Do not imply a prototype is a deployed client product.

## 6. Information architecture

Primary navigation **Solutions · Work · Academy · About** with a prominent **Start a Project** action. The logo returns to Home. Contact is available from the primary action and footer.

| Route | Purpose |
| --- | --- |
| / | Overview and conversion |
| /solutions | Service overview |
| /solutions/ai-automation | AI services |
| /solutions/software-engineering | Software services |
| /solutions/digital-growth | Marketing services |
| /work | Case studies and labeled demos |
| /work/[slug] | Individual project story |
| /academy | Training tracks and interest |
| /about | Company story, values and delivery approach |
| /contact | Project inquiry |
| /privacy | Data collection and handling notice |

Add product and insights routes when content is ready. Provide a useful not-found page and consistent footer links.

## 7. Homepage experience

1. **Header** — Approved LISAVON lockup, navigation and Start a Project button.
2. **Hero** — Headline “Intelligence built for business.” Supporting copy explains AI, software and digital growth. Primary action Start a Project. Secondary action Explore Solutions.
3. **Capabilities** — Four cards for AI & Automation, Software Engineering, Digital Growth and Academy. Each describes a customer outcome and links to a relevant page.
4. **Featured work** — Show real projects or clearly labeled demonstrations with a challenge, solution and available evidence.
5. **Process** — Discover, Plan, Build, Launch and Improve. Explain the output of each stage.
6. **Academy** — Introduce learning tracks and link to course interest.
7. **Final invitation** — Invite visitors to describe their business challenge.
8. **Footer** — Navigation, verified contact information and privacy link.

Keep the first screen focused on business value. Avoid invented testimonials, client logos, statistics or awards.

## 8. Key user journeys

### Business inquiry

1. Visitor lands on Home or a solution page.
2. Visitor reviews the service and relevant work.
3. Start a Project opens the contact form with the selected service prefilled when applicable.
4. The visitor submits valid details and receives confirmation only after the server accepts the submission.
5. The company receives a notification and follows up manually.

### Training interest

1. Visitor opens Academy and selects a topic.
2. Visitor provides name, email and topic with an appropriate privacy notice.
3. The server stores the request and confirms receipt.
4. The team follows up when a relevant workshop is available.

### Evaluation of work

1. Visitor browses Work and opens a project.
2. The page explains the problem, approach, implementation and verified outcome.
3. A contextual inquiry link carries the relevant service or project reference.

## 9. Functional requirements

### Navigation and content

- The header and footer work across all pages and device sizes.
- Mobile navigation supports keyboard operation, clear open and close controls and focus management.
- Service and work content is maintained in structured local content files initially.
- Work entries distinguish client work from internal prototypes.
- Academy displays available offerings or an honest coming-soon state.

### Project form

Required fields are name, email, service and project description. Company, country, budget range and preferred contact method are optional. If WhatsApp is selected, request a phone number with country code.

- Validate on both client and server with sensible length limits.
- Provide accessible inline errors and preserve entered values after failure.
- Prevent accidental duplicate submissions and apply rate limiting and spam protection.
- Persist accepted inquiries before sending a notification.
- Show a confirmation reference or clear success message after acceptance.
- If notification fails, retain the inquiry for retry and flag the failure for the operator.
- Never expose private submissions through public endpoints.

### Academy interest

- Collect name, email and topic.
- Store submissions separately from general inquiries or tag them clearly.
- Present a success state and handle validation and service failures.
- Avoid implying enrollment or payment when only interest is recorded.

### Contact alternatives

Display verified email and WhatsApp links when configured. Do not publish placeholder contact details. External messaging links open with a user-controlled message.

## 10. Visual design system

The approved identity is the intertwined L–V monogram, LISAVON wordmark and optional tagline.

| Token | Value | Use |
| --- | --- | --- |
| Warm Ivory | #F5F2EA | Main background |
| Deep Ink | #17212B | Text, primary actions and dark sections |
| Slate Sapphire | #526D91 | Restrained accents and supporting details |

- Use a refined serif display face for selected headings and a readable sans serif for body text and interface controls.
- Use generous whitespace, consistent spacing, thin borders and restrained corner radii.
- Maintain clear contrast and visible focus states. Verify text and control contrast in actual color combinations.
- Use the logo's classical balance and flowing connection as subtle visual inspiration.
- Avoid visual clutter, excessive gradients, stock robot imagery and continuous motion.
- Respect reduced-motion preferences. Keep text selectable and headings semantic.

### Responsive layout

- Small screens use a single column, compact navigation and full-width form controls.
- Medium screens may use two-column capability cards.
- Wide screens use a constrained content width and balanced columns.
- Test at 320 px, 768 px and 1440 px widths, plus real mobile devices where possible.

## 11. Content and assets

Required launch content includes approved logo assets, service descriptions, founder or company biography, real contact details, project examples and privacy notice.

Each service page includes a clear outcome, scope, process, relevant examples and call to action. Each case study identifies whether it is a client project or demonstration and includes only verified outcomes.

Use optimized image formats, descriptive alternative text for informative images and empty alternative text for decorative assets. Obtain permission before publishing client names or work.

## 12. Technical approach

Proposed stack

- Next.js with TypeScript for public pages and server-side inquiry endpoints.
- Tailwind CSS or equivalent token-based styling for reusable components.
- Structured Markdown or MDX for service and project content.
- PostgreSQL for inquiries, with restricted access and migrations.
- Transactional email for notifications with retry logging.
- Managed hosting with HTTPS, environment secrets and separate development and production environments.

Add FastAPI, vector search and AI services when a concrete feature requires them. The initial marketing site does not require a vector database.

### Data model

**Inquiry** — ID, created time, name, email, optional company, country, service, description, optional budget and contact preference, status and notification state.

**Academy interest** — ID, created time, name, email, topic and notice version.

**Content entry** — slug, title, summary, body, category, publication state, timestamps and optional image metadata.

## 13. Security and privacy

- Use HTTPS, server-side validation, parameterized queries and least-privilege database access.
- Keep secrets in managed environment configuration.
- Collect only information needed for follow-up and disclose its purpose before submission.
- Restrict access to inquiry records, avoid logging message bodies and define a retention and deletion process before launch.
- Protect endpoints with rate limits and appropriate cross-site request protections.
- Back up stored inquiries and test recovery.
- Review applicable privacy obligations with the company before publishing the notice.

## 14. Search, accessibility and performance

- Provide unique titles and descriptions, canonical URLs, a sitemap and crawlable internal links.
- Use descriptive headings and accurate organization structured data where applicable.
- Connect Search Console after domain verification.
- Target WCAG 2.2 AA and test keyboard navigation, focus, contrast, screen-reader labels and errors.
- Optimize fonts and images, minimize client-side JavaScript and monitor Core Web Vitals.
- Aim for good Core Web Vitals at the 75th percentile when field data is available, with LCP at most 2.5 seconds, INP at most 200 ms and CLS at most 0.1.

Reference guidance

- https://developers.google.com/search/docs/essentials
- https://www.w3.org/WAI/standards-guidelines/wcag/
- https://web.dev/articles/vitals

## 15. Acceptance criteria

- Every launch route renders and all navigation links resolve.
- At 320 px there is no unintended horizontal scrolling and all primary actions remain usable.
- A valid inquiry persists once, confirms success and triggers or queues notification.
- Invalid submissions show accessible errors and do not create records.
- Simulated notification failure leaves the stored inquiry recoverable.
- Academy interest records are stored and acknowledged.
- All forms can be completed using a keyboard and have visible focus and accessible labels.
- Metadata, sitemap and robots configuration are verified in the production build.
- Published work is accurately labeled and contact details are verified.
- Production build, automated checks and manual mobile review pass.

## 16. Delivery plan

1. **Content and design** — Confirm services, contact details, brand assets and homepage copy. Produce responsive wireframes.
2. **Foundation** — Create the design tokens, shared components, routing and content structure.
3. **Pages** — Implement Home, Solutions, Work, Academy, About, Contact and Privacy.
4. **Lead handling** — Connect validation, storage, notifications and failure recovery.
5. **Quality review** — Test accessibility, responsive layouts, search metadata, performance and form delivery.
6. **Launch** — Configure the domain and HTTPS, deploy, verify forms and set up monitoring.
7. **Improve** — Review inquiries and search data, then prioritize the next features.

## 17. Decisions to confirm

- Official domain and verified email and WhatsApp contact details.
- Available portfolio examples and permission to publish them.
- Academy topics, instructors, dates and whether interest collection is ready.
- Hosting provider, notification recipient and data retention period.
- Approved pricing or quote-only service policy.

These decisions do not block initial wireframes. Production publishing and live forms require verified configuration and approved content.
