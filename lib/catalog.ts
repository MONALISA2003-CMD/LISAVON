export type ServiceGroup = "AI & Automation" | "Software Engineering" | "Digital Growth";

export type Service = {
  slug: string;
  group: ServiceGroup;
  title: string;
  summary: string;
  challenge: string;
  deliverables: string[];
  outcome: string;
};

export const services: Service[] = [
  {
    slug: "ai-automation",
    group: "AI & Automation",
    title: "AI & Workflow Automation",
    summary: "Give your team time back by connecting routine tasks, from receiving an inquiry to reviewing and sending a reply.",
    challenge: "Manual data entry, reporting and following up on routine tasks take time away from serving customers.",
    deliverables: ["Workflow discovery and automation plan", "Integrated AI or workflows built around business rules", "Human review points, testing and handover"],
    outcome: "A documented workflow with clear ownership and measurable steps to improve over time."
  },
  {
    slug: "rag-assistants",
    group: "AI & Automation",
    title: "RAG & Knowledge Systems",
    summary: "Help staff find answers in your policies, manuals and product documents, with a link back to the source.",
    challenge: "Important answers are spread across documents, leaving teams searching for the latest information.",
    deliverables: ["Document ingestion and retrieval pipeline", "Answers with source references and access controls", "Evaluation set, limitations and maintenance guidance"],
    outcome: "A tested knowledge assistant grounded in the documents your organization approves."
  },
  {
    slug: "ai-assistants",
    group: "AI & Automation",
    title: "AI Assistants",
    summary: "Answer common questions using information you approve, and bring in a person when the conversation needs one.",
    challenge: "Teams answer the same questions repeatedly, while complex requests still need a person.",
    deliverables: ["Conversation design and approved knowledge", "Connections to selected tools with human handoff", "Quality testing and support guidance"],
    outcome: "An assistant with defined boundaries and a clear route to a person when needed."
  },
  {
    slug: "web-development",
    group: "Software Engineering",
    title: "Web Development",
    summary: "Give customers a website that makes it easy to explore your services, find answers and get in touch.",
    challenge: "When a site takes too long to load or makes contact details hard to find, visitors may leave before they get in touch.",
    deliverables: ["Responsive website or web application", "Accessible interfaces and search foundations", "Deployment, documentation and support options"],
    outcome: "A maintainable web experience with clear paths to inquiry or action."
  },
  {
    slug: "mobile-apps",
    group: "Software Engineering",
    title: "Mobile App Development",
    summary: "Build an app that helps people book, shop or get everyday work done from their phones.",
    challenge: "Customers and staff often need to get things done while they are on the move.",
    deliverables: ["Discovery and mobile interface design", "Android and iOS implementation scoped to your needs", "Testing, release preparation and maintenance plan"],
    outcome: "A tested mobile application with a clear release and support plan."
  },
  {
    slug: "business-systems",
    group: "Software Engineering",
    title: "Business Systems & APIs",
    summary: "Bring orders, stock and team activity together in a workspace built for your business.",
    challenge: "When each team keeps its own spreadsheet, it can be hard to tell which stock count or order status is current.",
    deliverables: ["Requirements and system architecture", "Custom CRM, inventory or operational workflows", "APIs, access by role and handover documentation"],
    outcome: "A system designed around your actual processes and integration requirements."
  },
  {
    slug: "api-development",
    group: "Software Engineering",
    title: "API Development & Integration",
    summary: "Help your tools share information securely, from an online order to the stock record behind it.",
    challenge: "When tools cannot exchange data reliably, teams repeat work and records drift apart.",
    deliverables: ["API contracts and integration design", "Authentication, validation and error handling", "Documentation, tests and monitoring guidance"],
    outcome: "Connected systems with clear ownership of data and a plan for handling failures."
  },
  {
    slug: "seo",
    group: "Digital Growth",
    title: "Search Engine Optimization",
    summary: "Help people find your business when they search for the services you offer.",
    challenge: "Potential customers struggle to discover your services in search results.",
    deliverables: ["Technical SEO and page content audit", "Prioritized content and internal linking plan", "Search performance reporting and recommendations"],
    outcome: "A measurable search improvement plan with transparent priorities and reporting."
  },
  {
    slug: "social-media",
    group: "Digital Growth",
    title: "Social Media Marketing",
    summary: "Share stories, offers and updates that give your audience a reason to engage with your business.",
    challenge: "Inconsistent publishing and unclear goals make social activity difficult to evaluate.",
    deliverables: ["Audience and channel strategy", "Content calendar and campaign assets", "Reporting on agreed engagement and conversion measures"],
    outcome: "A practical publishing and measurement process aligned with your business goals."
  },
  {
    slug: "paid-search",
    group: "Digital Growth",
    title: "Search & Paid Advertising",
    summary: "Put relevant ads in front of people looking for your services and follow their journey to an inquiry.",
    challenge: "Advertising spend is difficult to justify without clear targeting and conversion tracking.",
    deliverables: ["Campaign and audience planning", "Landing page and conversion tracking review", "Budget monitoring and performance reporting"],
    outcome: "A campaign plan with agreed budgets, measurable goals and regular review."
  }
];

export const groups: ServiceGroup[] = ["AI & Automation", "Software Engineering", "Digital Growth"];

export const tracks = [
  {
    slug: "ai", title: "AI & Automation", summary: "Learn practical AI concepts and build responsible automation workflows.",
    topics: ["AI fundamentals and limitations", "Python for AI workflows", "Retrieval and evaluation", "Practical automation projects"]
  },
  {
    slug: "software", title: "Software Development", summary: "Develop the skills to build and maintain useful software.",
    topics: ["Programming foundations", "Web applications and APIs", "Databases and testing", "Deployment practices"]
  },
  {
    slug: "marketing", title: "Digital Marketing", summary: "Learn to plan, execute and measure digital campaigns.",
    topics: ["SEO fundamentals", "Social media planning", "Paid search concepts", "Analytics and reporting"]
  }
] as const;

export const examples = [
  {
    slug: "knowledge-assistant", title: "Knowledge Assistant", service: "rag-assistants",
    category: "AI & Automation", summary: "A proposed document assistant that retrieves relevant passages and cites its sources.",
    approach: ["Prepare an approved document collection", "Retrieve relevant passages for each question", "Evaluate answer quality and source references"]
  },
  {
    slug: "inventory-workspace", title: "Inventory Workspace", service: "business-systems",
    category: "Software Engineering", summary: "A proposed workspace for recording stock movements and reviewing sales.",
    approach: ["Map stock and sales workflows", "Design a dashboard for each team role", "Test inventory updates and reporting"]
  },
  {
    slug: "growth-audit", title: "Digital Growth Audit", service: "seo",
    category: "Digital Growth", summary: "An illustrative audit that turns website and search observations into a prioritized plan.",
    approach: ["Review technical and content foundations", "Identify measurement gaps", "Prioritize improvements for the business"]
  }
];

export const findService = (slug: string) => services.find(service => service.slug === slug);
