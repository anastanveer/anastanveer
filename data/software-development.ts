import type { SeoServicePage } from "@/data/seo-pages";
import type { DepthSection } from "@/data/service-depth";
import { projectProofLinks } from "@/data/solution-pages";

export const softwareDevelopmentPage: SeoServicePage = {
  slug: "custom-software-development",
  navLabel: "Custom Software Development",
  title: "Custom Software Development for Your Business Workflows",
  metaTitle: "Custom Software Development | UAE, UK & Canada",
  metaDescription: "Custom software development for UAE, UK and Canadian businesses: Laravel applications, ERP, CRM, portals, dashboards and integrations. Review work and discuss scope.",
  keywords: ["custom software development", "custom software development Dubai", "software development services UAE", "custom software development UK", "custom software development Canada", "business software development", "web application development services"],
  image: "/images/services-architecture-760.webp",
  imageAlt: "Architecture connecting business applications, operational data and integrations",
  areasServed: ["United Arab Emirates", "United Kingdom", "Canada"],
  heroPoints: ["Dubai-based developer", "UAE, UK & Canadian clients", "Existing systems or new applications", "Scope, ownership and handover"],
  heroCta: { label: "Discuss your software requirements", href: "/contact/" },
  quickAnswer: {
    question: "What is custom software development?",
    answer: "Custom software development creates or extends an application around a business's workflows, users, data and integrations. It can suit a client portal, ERP module, CRM workflow or reporting dashboard when an existing product cannot meet the important requirements at a reasonable operating cost."
  },
  decisionGuide: [
    { need: "Publish services, articles and a straightforward enquiry form", approach: "Assess a maintained website platform before commissioning a custom application.", href: "/wordpress-developer-dubai/", label: "Business website development" },
    { need: "Sell products with established store and checkout workflows", approach: "Assess ecommerce configuration and targeted customization before building a commerce backend.", href: "/shopify-developer-dubai/", label: "Shopify customization" },
    { need: "Support custom roles, approvals, portals or business rules", approach: "Scope an application around the workflow, authoritative records and required integrations.", href: "/laravel-developer-dubai/", label: "Laravel application development" },
    { need: "Connect existing CRM, finance, order or reporting tools", approach: "Check API access, field mapping and recovery requirements before replacing working systems.", href: "/api-integration-services/", label: "API integration services" },
    { need: "Interpret requests or find answers in approved documents", approach: "Evaluate an AI-assisted step with checked examples and a route to human review.", href: "/ai-chatbot-integration/", label: "AI assistant integration" }
  ],
  intro: [
    "When your business rules no longer fit the tools you use, a custom application can connect the work. I build and extend Laravel applications, ERP and CRM workflows, client portals, dashboards and APIs for businesses in the UAE, UK and Canada. Start with the process that needs to improve, then decide whether to configure, integrate or build.",
    "Existing work includes a finance dashboard, a trading platform, Shopify product customization and an ERP operations system. Those case studies show relevant implementation experience. Proposed AI features are evaluated separately; adding a model is useful only when it improves a defined task that ordinary rules or search cannot handle adequately.",
    "You work directly with Anas Tanveer, a developer based in Dubai. The proposal identifies deliverables, users, data ownership, external dependencies and how the result will be accepted. Meeting windows and support arrangements are agreed for your market rather than assuming continuous coverage across every time zone."
  ],
  bestFor: ["SMEs replacing disconnected records and manual processes", "Founders scoping a web application or SaaS MVP", "Agencies needing application development capacity", "Teams extending an existing Laravel platform"],
  problems: ["The same customer, order or invoice is entered into several systems.", "Staff permissions and approvals cannot be represented in the current tools.", "Managers cannot trace a report back to authoritative records.", "A prototype needs real application logic, integrations and controlled deployment."],
  features: ["Workflow discovery and requirements", "Laravel and database development", "Client portals and role permissions", "ERP and CRM modules", "Operational and finance dashboards", "API and webhook integrations", "Migration and release planning", "Maintenance and ownership documentation"],
  delivery: [
    "Discovery produces a workflow map, user roles, data sources, integration dependencies and a first release scope. Acceptance checks describe the expected behavior, including missing data, duplicate requests, permission boundaries and external-service failures. A backlog of agreed outcomes makes cost and scope changes reviewable.",
    "Implementation uses a development and staging process before release. Handover includes source ownership, account access, deployment instructions, backups, monitoring responsibilities and support scope. A small first release can establish the core workflow before optional modules are added."
  ],
  faqs: [
    { question: "How do I choose a software development company or agency?", answer: "Compare relevant working examples, the proposed workflow, acceptance criteria, who will implement the work, code ownership, recurring costs and post-launch responsibilities. Ask how the team handles failed integrations, migrations and rollback. A useful proposal explains the tradeoffs instead of relying on an agency ranking or a technology list." },
    { question: "Should I buy software or commission a custom system?", answer: "Start with the important requirements and the cost of operating an existing product. Configuration or integration can be suitable for standard workflows. Custom development becomes worth assessing when essential business rules, data access or integrations remain unsupported. Include maintenance and migration in the comparison." },
    { question: "How much does custom software development cost?", answer: "The cost follows users, workflows, permissions, integrations, migration, testing and support. A quote should separate discovery, implementation and recurring provider costs. Send a process example and existing-system details for a scoped estimate; there is no single reliable price for every business application." },
    { question: "How long does a custom application take to build?", answer: "A schedule depends on the agreed first release and external dependencies. Requirements, source access, provider approvals, content and review availability all affect delivery. The proposal should define milestones and client inputs before promising a launch date." },
    { question: "Do you build software for UAE, UK and Canadian businesses?", answer: "Yes. I am based in Dubai and work remotely with these markets. Calls, milestones, currency, ownership and support are agreed in the scope. The market pages explain the engagement; they do not represent additional local offices." },
    { question: "Who owns the code and provider accounts?", answer: "Ownership and access should be written into the agreement. The handover should identify source repositories, hosting, domains, third-party subscriptions, credentials management and maintenance responsibilities so the business understands what it controls." },
    { question: "Can you improve an existing application rather than rebuild it?", answer: "Yes. A review can assess current architecture, versions, deployment, data and failing workflows. Targeted changes may be preferable where the system is maintainable. A rebuild should follow a documented reason and migration plan." }
  ],
  related: [
    ...projectProofLinks,
    { label: "Laravel application development", href: "/laravel-developer-dubai/" },
    { label: "ERP workflows", href: "/erp-development-uae/" },
    { label: "CRM development", href: "/crm-development-dubai/" },
    { label: "UAE project enquiries", href: "/web-developer-uae/" },
    { label: "UK project enquiries", href: "/web-developer-london/" },
    { label: "Canadian project enquiries", href: "/web-developer-canada/" }
  ]
};

export const softwareDevelopmentDepth: DepthSection[] = [
  { heading: "Scope a first release around one complete workflow", body: [
    "For a distribution business, a first release might cover a customer order, stock availability, approval and a dispatch record. Identify which users can perform each action and which system owns the underlying information. Reporting should follow those records rather than introduce a separate set of manually entered totals.",
    "A later release can add purchasing, customer portals or management summaries after the basic flow is usable. This approach keeps acceptance concrete: the team can walk an order through the agreed states and see how exceptions are handled. It is more reviewable than commissioning an unspecified all-in-one system."
  ] },
  { heading: "The business case includes the cost of keeping software running", body: [
    "Compare the current process with configuration, integration and custom development. Include licences, hosting, maintenance, staff training, migration and the cost of errors or delays you can actually document. Any time-saving or revenue estimate should come from the business's measurements and assumptions, not a general industry percentage.",
    "Name the owner who approves workflows and the people who will use the system. A technically complete application can still fail if nobody maintains its data, responds to alerts or decides how requests are prioritized. Those responsibilities belong in the implementation plan."
  ] },
  { heading: "Project evidence: use the work that matches the requirement", body: [
    "The finance dashboard case study is relevant to reporting interfaces and management visibility. The ERP workflow case study is relevant to operational records and permissions. The Shopify customization case study demonstrates product-specific storefront behavior. Review what each example actually describes instead of treating every project as proof of every capability.",
    "For your project, ask which parts are familiar and which require discovery or a pilot. Integration availability, data quality and legacy-system access are common unknowns. Calling them out early helps the client assess a quote and keeps the build from depending on untested assumptions."
  ] },
  { heading: "Where AI belongs in a custom business application", body: [
    "AI may help classify free-text requests, draft a summary or retrieve an answer from approved documents. A deterministic rule is usually easier to test for a known threshold, permission check or exact calculation. The application should enforce authorization and validate changes independently of a model's response.",
    "Evaluate a proposed AI step against representative examples, an explicit no-answer path and staff review where needed. Record its quality, latency and usage costs before wider rollout. A model integration is part of the software's operating process, not a reason to skip application testing or ownership planning."
  ] }
];
