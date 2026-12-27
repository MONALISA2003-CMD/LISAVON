export type DemoStep = { label: string; value: string; detail: string };
export type Scenario = { name: string; steps: [DemoStep, DemoStep, DemoStep] };
export type Experience = {
  headline: string;
  applications: string[];
  question: string;
  answer: string;
  scenarios: [Scenario, Scenario];
};

export const experiences: Record<string, Experience> = {
  "ai-automation": {
    headline: "Give your team time for work that needs people.",
    applications: ["Route customer inquiries", "Prepare recurring reports", "Review incoming documents"],
    question: "Does every task need AI?",
    answer: "No. We look for the simplest reliable approach. Rules often handle predictable steps, while AI can help interpret unstructured information. People can review sensitive decisions.",
    scenarios: [
      { name: "Customer inquiry", steps: [
        { label: "Receive", value: "New inquiry", detail: "A form sends the request into a shared queue." },
        { label: "Classify", value: "Sales request", detail: "The workflow identifies the subject and prepares a draft." },
        { label: "Review", value: "Ready for review", detail: "A team member checks the draft before replying." }
      ] },
      { name: "Weekly reporting", steps: [
        { label: "Collect", value: "Sales records", detail: "Approved records are collected from connected tools." },
        { label: "Prepare", value: "Report draft", detail: "The workflow groups the figures and flags missing data." },
        { label: "Approve", value: "Manager review", detail: "A manager verifies the report before sharing it." }
      ] }
    ]
  },
  "rag-assistants": {
    headline: "Find answers in the knowledge you already have.",
    applications: ["Search internal policies", "Find product documentation", "Support staff with source references"],
    question: "How do you keep answers grounded?",
    answer: "We retrieve relevant passages from approved sources, show references where available and test against representative questions. Access permissions and unanswered questions need explicit handling.",
    scenarios: [
      { name: "Staff policy", steps: [
        { label: "Question", value: "How do I request leave?", detail: "A staff member asks about the leave process." },
        { label: "Retrieve", value: "Leave policy, section 3", detail: "The system retrieves an approved passage the staff member can access." },
        { label: "Answer", value: "Submit a leave request", detail: "The response links to the policy and explains the next step." }
      ] },
      { name: "Product manual", steps: [
        { label: "Question", value: "Where is the setup guide?", detail: "A support agent searches the product documentation." },
        { label: "Retrieve", value: "Setup guide, page 2", detail: "The relevant passage is selected from the current manual." },
        { label: "Answer", value: "Open the setup guide", detail: "The response provides a reference for the agent to verify." }
      ] }
    ]
  },
  "ai-assistants": {
    headline: "Put a helpful assistant where people already ask questions.",
    applications: ["Answer website inquiries", "Support internal teams", "Hand complex requests to staff"],
    question: "What happens when the assistant cannot help?",
    answer: "We define when the assistant should stop, ask for clarification or offer a human handoff. Sensitive actions require appropriate permissions and review.",
    scenarios: [
      { name: "Website inquiry", steps: [
        { label: "Ask", value: "Can you build a portal?", detail: "A visitor asks about a customer portal." },
        { label: "Respond", value: "Explain the service", detail: "The assistant uses approved service information." },
        { label: "Hand off", value: "Offer project inquiry", detail: "The visitor can send their requirements to the team." }
      ] },
      { name: "Support handoff", steps: [
        { label: "Ask", value: "I need account help", detail: "A customer requests help with an account issue." },
        { label: "Check", value: "Human review needed", detail: "The assistant recognizes that the request needs staff support." },
        { label: "Hand off", value: "Support request", detail: "The customer chooses whether to share a summary with support." }
      ] }
    ]
  },
  "web-development": {
    headline: "Websites and applications built around your business.",
    applications: ["Business websites", "Online stores and booking", "Customer portals and web apps"],
    question: "Can you improve an existing website?",
    answer: "We can review the current site, identify issues and scope targeted improvements or a rebuild. The recommendation depends on the existing platform and your goals.",
    scenarios: [
      { name: "Business website", steps: [
        { label: "Discover", value: "Service page", detail: "A visitor finds a clear description of the business offer." },
        { label: "Explore", value: "Project details", detail: "The visitor reviews relevant examples and information." },
        { label: "Contact", value: "Inquiry form", detail: "A short form captures the request for follow up." }
      ] },
      { name: "Customer portal", steps: [
        { label: "Sign in", value: "Customer access", detail: "A customer signs in to their account." },
        { label: "Review", value: "Order workspace", detail: "The portal displays permitted order details." },
        { label: "Act", value: "Support request", detail: "The customer can raise a request linked to the order." }
      ] }
    ]
  },
  "mobile-apps": {
    headline: "Useful mobile experiences for customers and field teams.",
    applications: ["Customer booking apps", "Field order capture", "Mobile access to operations"],
    question: "Will we need both Android and iOS?",
    answer: "We assess your audience, budget and device requirements before choosing platforms. Offline operation and synchronization are scoped where needed.",
    scenarios: [
      { name: "Field orders", steps: [
        { label: "Select", value: "Customer record", detail: "A field agent selects a customer on their phone." },
        { label: "Capture", value: "New order", detail: "The agent adds items and checks quantities." },
        { label: "Sync", value: "Order submitted", detail: "The app sends the order when connectivity permits." }
      ] },
      { name: "Booking", steps: [
        { label: "Browse", value: "Available times", detail: "A customer checks available appointments." },
        { label: "Select", value: "Choose a slot", detail: "The customer reviews the selected time." },
        { label: "Confirm", value: "Booking recorded", detail: "The app displays the confirmed booking." }
      ] }
    ]
  },
  "business-systems": {
    headline: "Bring your operations into a connected workspace.",
    applications: ["Inventory and order management", "Customer relationship systems", "Staff dashboards and approvals"],
    question: "Can the system connect to our current tools?",
    answer: "We review the tools, data and available integrations first. Scope includes access by role, data ownership, testing and handover.",
    scenarios: [
      { name: "Inventory", steps: [
        { label: "Receive", value: "Stock delivery", detail: "A staff member records incoming items." },
        { label: "Update", value: "Stock balance", detail: "The workspace updates the available quantity." },
        { label: "Review", value: "Activity history", detail: "A manager reviews the recorded movement." }
      ] },
      { name: "Approvals", steps: [
        { label: "Submit", value: "Purchase request", detail: "A team member submits a purchase request." },
        { label: "Review", value: "Manager queue", detail: "The responsible manager reviews the request." },
        { label: "Record", value: "Decision logged", detail: "The system records the decision and its owner." }
      ] }
    ]
  },
  "api-development": {
    headline: "Connect the systems your business depends on.",
    applications: ["Custom APIs", "Third party integrations", "Data synchronization and webhooks"],
    question: "How are integration failures handled?",
    answer: "We agree on validation, retry behavior, monitoring and ownership with your team. Documentation and tests cover expected responses and failure cases.",
    scenarios: [
      { name: "Order sync", steps: [
        { label: "Request", value: "Order created", detail: "The store sends a validated order event." },
        { label: "Process", value: "Update inventory", detail: "The receiving system checks and applies the update." },
        { label: "Response", value: "Update recorded", detail: "The integration records the result for monitoring." }
      ] },
      { name: "Customer sync", steps: [
        { label: "Request", value: "Contact updated", detail: "The CRM sends an authorized update." },
        { label: "Validate", value: "Check fields", detail: "The receiving system checks the record and permissions." },
        { label: "Response", value: "Sync status", detail: "The result is logged for review." }
      ] }
    ]
  },
  "seo": {
    headline: "Help customers find your business when they search.",
    applications: ["Technical search audits", "Content and keyword planning", "Local search visibility"],
    question: "Can you guarantee the first position?",
    answer: "No. Search rankings depend on many factors. We prioritize useful content and technical improvements, then monitor search performance over time.",
    scenarios: [
      { name: "Local search", steps: [
        { label: "Review", value: "Local search intent", detail: "We examine how customers look for the service locally." },
        { label: "Audit", value: "Service page gaps", detail: "We review relevant pages and business information." },
        { label: "Plan", value: "Priority actions", detail: "The team receives a prioritized list of improvements." }
      ] },
      { name: "Technical review", steps: [
        { label: "Inspect", value: "Crawl and index", detail: "We review discoverability and technical issues." },
        { label: "Assess", value: "Issue priorities", detail: "Findings are grouped by impact and effort." },
        { label: "Plan", value: "Search roadmap", detail: "The team receives actions and a reporting plan." }
      ] }
    ]
  },
  "social-media": {
    headline: "Give your audience a reason to engage with your brand.",
    applications: ["Channel and audience strategy", "Content calendars and campaigns", "Community and performance reporting"],
    question: "Which platforms should we use?",
    answer: "We choose channels around your audience, content capacity and goals. Publishing and community management responsibilities are agreed before work begins.",
    scenarios: [
      { name: "Menu launch", steps: [
        { label: "Plan", value: "Launch brief", detail: "A restaurant defines its audience and launch objective." },
        { label: "Create", value: "Content calendar", detail: "The campaign schedules menu highlights and stories." },
        { label: "Review", value: "Engagement report", detail: "The team reviews relevant engagement and inquiries." }
      ] },
      { name: "Brand content", steps: [
        { label: "Research", value: "Audience needs", detail: "We identify recurring questions from the audience." },
        { label: "Publish", value: "Editorial schedule", detail: "Useful posts are prepared for agreed channels." },
        { label: "Review", value: "Content insights", detail: "Reporting informs the next publishing cycle." }
      ] }
    ]
  },
  "paid-search": {
    headline: "Reach prospective customers with a clear campaign goal.",
    applications: ["Google Search campaigns", "Paid social campaigns", "Landing page and conversion review"],
    question: "Is advertising spend included?",
    answer: "Media spend is separate from our service scope unless a proposal explicitly says otherwise. We agree on budgets, conversion definitions and reporting before launch.",
    scenarios: [
      { name: "Course inquiries", steps: [
        { label: "Target", value: "Relevant searches", detail: "A training business identifies searches for its courses." },
        { label: "Connect", value: "Course landing page", detail: "An advertisement leads to a relevant course page." },
        { label: "Measure", value: "Completed inquiry", detail: "The campaign tracks agreed inquiry actions." }
      ] },
      { name: "Social campaign", steps: [
        { label: "Define", value: "Campaign objective", detail: "The business agrees on an audience and a goal." },
        { label: "Launch", value: "Creative variants", detail: "Approved ads run within the agreed budget." },
        { label: "Review", value: "Campaign results", detail: "The team reviews spend and relevant outcomes." }
      ] }
    ]
  }
};
