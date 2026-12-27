export type Microservice = { name: string; description: string };
export type ServiceGuide = {
  definition: string;
  why: string;
  when: string;
  how: string[];
  trust: string;
  client: string;
  microservices: Microservice[];
};

const micro = (name: string, description: string): Microservice => ({ name, description });

export const serviceGuides: Record<string, ServiceGuide> = {
  "ai-automation": {
    definition: "Workflow automation connects the steps in a business process. AI can help interpret messages, documents and other information that varies from case to case.",
    why: "Reduce repeated data entry and missed follow ups while keeping people in control of important decisions.",
    when: "Start when a task repeats often, has an identifiable owner and can be measured before and after a change.",
    how: ["Map the current process and exceptions.", "Connect approved tools and define review points.", "Test real scenarios and hand over monitoring guidance."],
    trust: "We agree on the process with your team, document the rules and test exceptions before a workflow goes live.",
    client: "Bring a description of the task, sample records with sensitive details removed and the names of the tools involved.",
    microservices: [
      micro("Process discovery", "Map repetitive tasks, bottlenecks and approval points."),
      micro("Document processing", "Extract and validate fields from forms and invoices."),
      micro("Lead routing", "Send new inquiries to the right person for follow up."),
      micro("Reporting automation", "Prepare recurring reports from approved data sources."),
      micro("Tool integrations", "Connect forms, email, CRM and business applications."),
      micro("Human review workflows", "Send uncertain or sensitive cases to a person."),
      micro("AI integration", "Connect approved models to existing business applications."),
      micro("Workflow monitoring", "Track errors and review how the workflow performs.")
    ]
  },
  "rag-assistants": {
    definition: "Retrieval augmented generation, or RAG, finds relevant passages in an approved knowledge collection and uses them to help form an answer.",
    why: "Staff can find information across policies and manuals with references they can check.",
    when: "Consider it when useful information is spread across documents and ordinary search leaves people hunting for answers.",
    how: ["Review document quality and permissions.", "Build retrieval and source references.", "Evaluate answers with representative questions."],
    trust: "We test source relevance, access boundaries and unanswered questions with your team.",
    client: "Bring approved documents, examples of common questions and a description of who may access each source.",
    microservices: [
      micro("Knowledge preparation", "Organize documents and remove outdated copies."),
      micro("Document ingestion", "Index approved policies, manuals and other sources."),
      micro("Vector search", "Retrieve passages by meaning and relevant filters."),
      micro("Source references", "Link responses to passages people can inspect."),
      micro("Access controls", "Respect document permissions during retrieval."),
      micro("Answer evaluation", "Test relevance, unsupported answers and failure cases.")
    ]
  },
  "ai-assistants": {
    definition: "An AI assistant helps people through a conversation, using approved information and carefully scoped tools.",
    why: "Handle routine questions consistently and give staff a useful handoff for complex requests.",
    when: "Use an assistant when people repeatedly need help finding information or completing a well defined task.",
    how: ["Define audiences and conversation boundaries.", "Connect approved knowledge and tools.", "Test conversations and human handoff."],
    trust: "We define what the assistant may do, test common failures and keep sensitive actions subject to review.",
    client: "Bring common questions, approved answers and the channels where your team wants support.",
    microservices: [
      micro("Website assistants", "Answer questions about your services on your site."),
      micro("Staff assistants", "Help employees navigate approved internal resources."),
      micro("Support handoff", "Route complex conversations to the right team."),
      micro("Conversation design", "Plan prompts, clarifications and fallback responses."),
      micro("Tool connections", "Connect approved actions with permission checks."),
      micro("Response testing", "Review answers against common questions and known limits.")
    ]
  },
  "web-development": {
    definition: "Web development creates websites and browser applications that customers and staff can use across screen sizes.",
    why: "A clear website helps customers understand your offer and contact you. A web application can support bookings, sales or daily work.",
    when: "Build or improve a site when your offer is hard to find, inquiries are difficult to submit or existing tools no longer fit.",
    how: ["Agree on audiences, content and the actions visitors need.", "Review page designs and working flows with your team.", "Build, test on devices and prepare hosting and handover."],
    trust: "We make scope and review points clear, test key journeys and provide deployment and maintenance guidance.",
    client: "Bring your business goals, brand assets, existing content and examples you like. We can scope content preparation with you.",
    microservices: [
      micro("Business websites", "Present services clearly with useful inquiry paths."),
      micro("Ecommerce", "Build product browsing, cart and checkout flows."),
      micro("Booking platforms", "Let customers choose and confirm available times."),
      micro("Customer portals", "Give customers secure access to their records."),
      micro("Web applications", "Build browser tools for staff and customers."),
      micro("Website redesign", "Review usability, content and performance of an existing site."),
      micro("Hosting and support", "Plan deployment, updates and ongoing maintenance."),
      micro("Responsive design", "Adapt layouts and navigation for phones, tablets and desktops."),
      micro("Accessibility review", "Check keyboard use, contrast and clear form labels.")
    ]
  },
  "mobile-apps": {
    definition: "Mobile app development creates software for phones and tablets, with screens and interactions suited to the people using them.",
    why: "Customers can book or manage services on their phones, while field teams can record work away from the office.",
    when: "Consider an app when frequent mobile use, device features or offline needs justify a dedicated experience.",
    how: ["Map users, devices and connectivity needs.", "Review screen flows and build the agreed platform scope.", "Test on devices and prepare release and support."],
    trust: "We discuss platform tradeoffs early, test key tasks on devices and document release requirements.",
    client: "Bring the main user tasks, target devices, existing systems and any offline requirements.",
    microservices: [
      micro("Android apps", "Build mobile experiences for Android users."),
      micro("iOS apps", "Scope and build experiences for iPhone users."),
      micro("Booking apps", "Let customers browse and manage appointments."),
      micro("Field tools", "Capture orders or visits while staff are on the move."),
      micro("Mobile integration", "Connect app data to approved backend services."),
      micro("Device testing", "Check key flows across agreed devices and network conditions.")
    ]
  },
  "business-systems": {
    definition: "A business system brings records and workflows into a shared application designed around your operations.",
    why: "Reduce duplicate records and give teams a clearer view of stock, customers, orders or approvals.",
    when: "Consider a system when spreadsheets and disconnected tools make it difficult to track ownership or reconcile records.",
    how: ["Map roles, records and current processes.", "Design screens, permissions and integrations.", "Test workflows with staff and plan the rollout."],
    trust: "We review real workflows with your team and document access rules, data ownership and handover.",
    client: "Bring sample records, process steps, staff roles and a list of existing tools.",
    microservices: [
      micro("Inventory systems", "Track stock movements and available quantities."),
      micro("CRM systems", "Organize customer records and follow up activity."),
      micro("Order management", "Track orders from receipt through fulfillment."),
      micro("Staff dashboards", "Show relevant work and reporting by role."),
      micro("Approval systems", "Record requests, decisions and responsible staff."),
      micro("Data migration", "Plan and validate the transfer of existing records.")
    ]
  },
  "api-development": {
    definition: "An API is a defined way for software systems to exchange information or request actions.",
    why: "Connect tools so teams spend less time copying records and can trace updates across systems.",
    when: "Use an integration when applications need to share data or a new service must safely connect to an existing platform.",
    how: ["Agree on data contracts and permissions.", "Build and test requests, responses and failure handling.", "Document endpoints and monitoring responsibilities."],
    trust: "We plan validation, authentication and error handling, and provide tests and integration documentation.",
    client: "Bring system documentation, available test access and examples of the records to exchange.",
    microservices: [
      micro("Custom APIs", "Expose documented operations for approved applications."),
      micro("Third party integrations", "Connect supported business platforms."),
      micro("Webhooks", "Notify connected tools when events occur."),
      micro("Data synchronization", "Keep selected records aligned across systems."),
      micro("API security", "Define authentication, permissions and validation."),
      micro("Monitoring", "Track failures and agree on recovery procedures.")
    ]
  },
  "seo": {
    definition: "Search engine optimization, or SEO, improves a website so search engines can understand it and people can find useful pages in search.",
    why: "Relevant search visibility can bring prospective customers to service pages when they are researching a need.",
    when: "Start with an audit when pages are hard to find, a site is launching or relevant search traffic is not turning into inquiries.",
    how: ["Review search intent and technical discoverability.", "Prioritize useful pages, titles and internal links.", "Monitor search queries and inquiries over time."],
    trust: "We explain priorities and reporting measures. Search positions depend on many factors and cannot be guaranteed.",
    client: "Bring your website, target markets, services and access to existing search reports if available.",
    microservices: [
      micro("Technical SEO", "Review crawling, indexing and site performance."),
      micro("Keyword research", "Understand the language customers use in search."),
      micro("On page SEO", "Improve page titles, headings and useful content."),
      micro("Local SEO", "Review local business information and relevant location pages."),
      micro("Content planning", "Plan helpful pages around real customer questions."),
      micro("Search reporting", "Review Search Console trends and prioritize next steps.")
    ]
  },
  "social-media": {
    definition: "Social media marketing plans and publishes content on social platforms to reach and engage relevant audiences.",
    why: "A consistent presence helps customers understand your offer, ask questions and stay in touch.",
    when: "Use it when your audience spends time on social channels and you can maintain a useful publishing and response routine.",
    how: ["Choose audiences, channels and goals.", "Prepare a content calendar and creative assets.", "Review engagement and inquiries against the agreed goal."],
    trust: "We agree on channels, approval steps and reporting before publishing. Your team can review content and performance.",
    client: "Bring brand assets, audience information, approved offers and a contact for content review.",
    microservices: [
      micro("Social strategy", "Choose channels and content themes around your audience."),
      micro("Content calendars", "Plan posts, campaigns and publishing dates."),
      micro("Creative direction", "Develop briefs for useful visuals and copy."),
      micro("Community support", "Plan responses and escalation for customer questions."),
      micro("Campaign reporting", "Review relevant engagement and inquiries.")
    ]
  },
  "paid-search": {
    definition: "Paid advertising places messages in search or social channels using an agreed budget and campaign objective.",
    why: "Reach people researching a service and measure which campaigns produce useful actions.",
    when: "Consider paid campaigns when you have a clear offer, a relevant landing page and a budget for testing.",
    how: ["Agree on audiences, budget and conversion goals.", "Prepare ads, landing pages and tracking.", "Review spend and results before adjusting campaigns."],
    trust: "We agree on spending limits and reporting in advance. Media spend is separate from service fees unless the proposal says otherwise.",
    client: "Bring your offer, target locations, budget and access to approved advertising accounts.",
    microservices: [
      micro("Search campaigns", "Plan ads around relevant search intent."),
      micro("Paid social", "Reach selected audiences on suitable platforms."),
      micro("Landing page review", "Align the page with the ad and the intended action."),
      micro("Conversion tracking", "Define and test agreed inquiry or purchase events."),
      micro("Budget monitoring", "Review spend, performance and suggested adjustments.")
    ]
  }
};
