# LISAVON Phase 1 Design Specification

**Version** 1.0  
**Status** Ready for founder review  
**Inputs** LISAVON Website PRD v2.0, Delivery Phases and approved brand direction  
**Prototype** Open index.html in a browser. No installation is required.

## 1. Design objective

Present LISAVON as an intelligent, refined and approachable AI & Digital Engineering company. Help business visitors understand the offer, inspect evidence and start a project. Give learners a clear route to Academy.

The primary action is **Start a Project**. Explore Solutions is the secondary action. The visual theme uses the approved ivory, ink and sapphire identity with restrained classical typography.

## 2. Design principles

1. Lead with business outcomes. Explain technical terms in context.
2. Preserve generous spacing and clear hierarchy across screen sizes.
3. Use motion-inspired artwork sparingly. Keep content readable without animation.
4. Show evidence honestly. Label illustrative work as a concept demo.
5. Make navigation, forms and feedback usable by keyboard and touch.

## 3. Visual tokens

| Token | Value | Usage |
| --- | --- | --- |
| Warm Ivory | #F5F2EA | Page canvas and light text on ink |
| Deep Ink | #17212B | Headings, body text, primary buttons, dark artwork |
| Slate Sapphire | #526D91 | Eyebrows, supporting accents |
| Muted Text | #475564 | Supporting copy |
| Paper | #FBF9F3 | Cards and form surfaces |
| Line | #D8D5CD | Decorative borders and dividers |
| Light Blue | #92AACC | Artwork accent on dark surfaces |
| Link Blue | #405B80 | Underlined text links |
| Error | #922C2C | Errors with accompanying text |

Calculated contrast is approximately 14.56:1 for Deep Ink on Warm Ivory, 4.75:1 for Slate Sapphire on Warm Ivory and 6.86:1 for Light Blue on Deep Ink. Verify all final component combinations, including focus and disabled states. Decorative dividers do not convey essential information.

### Typography

The prototype uses Georgia for display headings and Segoe UI with Arial fallback for body text and controls. Final font selection can change after licensing and rendering review. The logo artwork is a separate asset.

| Role | Desktop | Mobile |
| --- | --- | --- |
| Hero heading | Fluid, up to 82 px | 42–62 px, constrained by width |
| Section heading | 34–50 px | 34 px or larger |
| Card heading | 21 px | 21 px |
| Body | 16 px | 16 px |
| Lead | 17–21 px | 17 px |
| Eyebrow | 12 px, uppercase | 12 px |

Use comfortable line height and avoid long paragraphs. The prototype spacing scale uses 8, 16, 24, 32, 48 and 72 px, with fluid section padding.

## 4. Layout

The desktop content area is at most 1240 px wide with generous side margins. The hero pairs headline and actions with a dark artwork panel containing the approved monogram and subtle motion lines.

| Width | Behavior |
| --- | --- |
| Above 900 px | Full navigation, two-column hero and four capability cards |
| 801–900 px | Full navigation where space permits, two-column capability cards |
| 701–800 px | Expandable navigation, two-column hero where content fits |
| 481–700 px | Stacked hero, compact navigation and single-column cards |
| 320–480 px | Stacked hero and full-width primary actions |

The prototype uses fluid layout rather than fixed device detection. Test at 320, 390, 768, 1024 and 1440 px and with text zoom. Review intermediate widths for wrapping.

## 5. Navigation

Header links are Solutions, Work, Academy and About. Start a Project leads to Contact. The brand links to Home. Footer links include Privacy.

The mobile menu exposes its expanded state. Escape closes it and restores focus to the toggle. Selecting a link closes it. Route changes move focus to the main content in the prototype.

## 6. Page specifications

### Home

1. Header and project action.
2. Hero with AI & Digital Engineering eyebrow, “Intelligence built for business.” headline, supporting copy and two actions.
3. Capability cards for AI & Automation, Software Engineering, Digital Growth and Academy.
4. Solutions in practice with clearly labeled concept demos.
5. Delivery process with Discover, Plan, Build, Launch and Improve.
6. Academy introduction, project invitation and footer.

### Solutions

Show the three commercial service areas and Academy entry. Service details explain the challenge, deliverables and contextual inquiry action. The production version adds the complete process and related evidence specified in the PRD.

### Work

Present project cards with type labels and concise descriptions. Detail pages explain the proposed approach and link to a related inquiry. Prototype examples are illustrative concepts.

### Academy

Show AI, software and digital marketing tracks. Each track states that course details remain to be confirmed. Topic selection prepopulates the interest form.

### About

Introduce the company direction and delivery approach. Production content requires founder-approved biography, values and contact information.

### Contact

Collect name, email, service and project description, with optional company. A service link preselects the relevant service. The prototype uses native validation and a simulated confirmation. Production adds the optional fields and server behavior from the PRD.

### Privacy

The prototype explains that forms do not transmit or store information. Production requires a reviewed notice matching actual processing and contact details.

## 7. Component specifications

| Component | Default | Interaction and states |
| --- | --- | --- |
| Primary button | Ink background, ivory text, 48 px minimum height | Darker/lighter hover, visible focus, disabled state during submission |
| Secondary button | Transparent background, ink border | Paper hover and visible focus |
| Text link | Underlined sapphire | Clear focus indicator |
| Capability card | Paper surface, subtle border, 12 px radius | Linked title or explicit action |
| Form field | Visible label, 46 px minimum input height | Focus outline, associated error and help text |
| Notice | Ivory surface and border | Text states purpose and outcome |
| Menu | Expanded navigation on small screens | Escape closes and focus returns to toggle |
| Artwork | Dark panel with monogram and decorative curves | No interaction required |

### Production form states

| State | Behavior |
| --- | --- |
| Idle | Required fields identified and privacy notice linked |
| Invalid | Display field errors, associate them with inputs and focus the error summary or first invalid field |
| Submitting | Prevent repeat clicks, retain data and announce progress |
| Accepted | Show confirmation only after server persistence |
| Rate limited | Explain retry timing without clearing fields |
| Unavailable | Preserve fields and offer retry or verified email contact |
| Notification failure | Keep accepted inquiry and retry internally |

The static prototype simulates acceptance only. No personal information is sent or persisted.

## 8. Accessibility and performance

Target WCAG 2.2 AA. Use semantic headings, accessible names, a skip link, visible focus, meaningful link text and non-color error indicators. Test with a keyboard and screen reader. Review touch target size, zoom and reflow. Respect reduced-motion preferences.

For production, optimize logo assets and fonts, render public content as HTML and minimize client JavaScript. Verify Core Web Vitals using field data when available. The prototype has no external font or script dependencies.

## 9. Key journeys

| Journey | Path | Success |
| --- | --- | --- |
| Business inquiry | Home → Solution → Start a Project | Valid inquiry accepted by server |
| Evidence review | Home → Work → Concept detail → Contact | Visitor understands project type and next step |
| Training interest | Academy → Topic → Interest form | Valid interest recorded by server |
| Company research | About → Solutions → Contact | Visitor reaches a relevant service or contact route |

## 10. Review checklist

- [ ] Founder approves the visual direction and hero copy.
- [ ] Founder confirms service labels and available portfolio evidence.
- [ ] Desktop and mobile layouts are reviewed at realistic widths.
- [ ] Navigation, contextual links and form states are reviewed.
- [ ] Logo master is approved for production use.
- [ ] Content and privacy details are confirmed before live collection.
- [ ] Accessibility testing and user task review are scheduled for implementation.

## 11. Handoff and limitations

The prototype is a static HTML, CSS and JavaScript preview with hash-based routes. It provides design interaction, not production routing, storage, analytics or notifications. The raster logo crops are temporary assets from the approved concept and should be replaced with a reviewed vector master when available.

The implementation should translate tokens and components into the Next.js stack from the Tech Stack document. Use real routes and server-side validation. Publish only verified content and configure the deployment controls described in the PRD.
