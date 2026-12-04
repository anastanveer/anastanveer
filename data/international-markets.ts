import type { SeoServicePage } from "@/data/seo-pages";
import type { DepthSection } from "@/data/service-depth";
import { projectProofLinks } from "@/data/solution-pages";

const solutions = [
  { label: "Finish or repair an AI-built website", href: "/fix-ai-generated-website/" },
  { label: "AI chatbot and assistant integration", href: "/ai-chatbot-integration/" },
  { label: "API integrations and business systems", href: "/api-integration-services/" },
  ...projectProofLinks,
  { label: "Discuss your project", href: "/contact/" }
];

// Upgrade the existing market hubs; retired city variants remain retired.
export const internationalMarketUpdates: Record<string, Partial<SeoServicePage>> = {
  "web-developer-london": {
    navLabel: "Web Development for UK Businesses",
    title: "Web Development for London and UK Businesses",
    metaTitle: "Web Developer for UK Businesses | Laravel, Shopify & AI",
    metaDescription: "Remote developer for London and UK businesses: Laravel applications, Shopify fixes, AI-built website repairs and business integrations. Clear scope and code ownership.",
    keywords: ["web developer London", "remote web developer UK", "Laravel developer UK", "Shopify developer UK", "fix AI website UK"],
    areasServed: ["United Kingdom"],
    heroPoints: ["Serving UK businesses remotely", "Developer based in Dubai", "Agreed meeting windows", "Written scope and handover"],
    heroCta: { label: "Discuss your UK project", href: "/contact/" },
    intro: [
      "A website should help a customer understand your service and take the next step. If your UK business has an unfinished AI-built site, a fragile WordPress setup, a Shopify issue or an application that does not match the way your team works, I can review the problem and scope the development needed to resolve it.",
      "I am Anas Tanveer, a Dubai-based developer working remotely with UK clients. My work includes Laravel applications, API integrations, dashboards, WordPress websites and Shopify customization. This is a direct development engagement: agree the problem, deliverables, review dates and code ownership before work starts.",
      "For London agencies and other UK teams, a useful brief includes the existing stack, the customer journey that fails, who approves changes and the release deadline. We agree a meeting window in your time zone and document decisions so the project does not depend on being online at the same time all day."
    ],
    bestFor: ["UK SMEs improving an existing website", "Founders completing an AI-built prototype", "Agencies needing implementation support", "Teams with Laravel or API integration backlogs"],
    problems: ["A website attracts visits but its offer or enquiry path is unclear.", "A generated frontend still needs real forms, authentication or backend work.", "A Laravel application needs dependable maintenance or new integrations.", "An agency needs a developer to implement an agreed design and acceptance criteria."],
    features: ["Laravel development and application repairs", "WordPress and Shopify customization", "AI-built website review and completion", "API and CRM integration", "Technical SEO and mobile checks", "AI assistant pilot scoping", "Milestone previews and handover"],
    delivery: [
      "The proposal separates investigation from implementation and identifies dependencies such as provider accounts, final content and existing code access. Work is reviewed on staging before production release, with scope changes agreed explicitly.",
      "Handover covers source code, deployment, account ownership, maintenance and agreed support. A website implementation alone does not establish legal compliance: the business supplies approved policies and its advisers review any requirements relevant to the project."
    ],
    faqs: [
      { question: "Are you a developer based in London?", answer: "I work remotely from Dubai and serve UK businesses. The meeting schedule and delivery arrangements are agreed before the project. This page does not represent a London office." },
      { question: "Can you work on an existing Laravel project?", answer: "Yes. A review can cover the current version, deployment, failing workflows, integrations and maintainability before estimating the agreed changes. Repository access and a staging environment help make the scope concrete." },
      { question: "Can you finish an AI-generated business website?", answer: "Yes, subject to reviewing the builder, code export and hosting restrictions. The scope may involve targeted fixes or completing missing backend and release work. A rebuild is recommended only when the assessment supports it." },
      { question: "What does a UK project cost?", answer: "The quote follows the deliverables, integrations, migration needs and support scope. It identifies the agreed currency and separates implementation from recurring hosting, software and model usage costs. No market-wide price average is implied." }
    ],
    related: [...solutions,
      { label: "UK AI adoption research — GOV.UK", href: "https://www.gov.uk/government/publications/ai-adoption-survey-2026" },
      { label: "ARS Developer: UK company site", href: "https://arsdeveloper.co.uk/" }]
  },
  "web-developer-canada": {
    navLabel: "Web Development for Canadian Businesses",
    title: "Web Development for Canadian Businesses and Agencies",
    metaTitle: "Web Developer Canada | Shopify, Laravel & AI Integrations",
    metaDescription: "Remote web development for Canadian teams: Shopify customization, Laravel applications, AI website repairs and CRM integrations. Review real work and discuss your scope.",
    keywords: ["web developer Canada", "Shopify developer Canada", "remote Laravel developer Canada", "AI website help Canada", "CRM integration Canada"],
    areasServed: ["Canada"],
    heroPoints: ["Serving Canadian teams remotely", "Developer based in Dubai", "Meeting times agreed by time zone", "Client-owned accounts and code"],
    heroCta: { label: "Discuss your Canadian project", href: "/contact/" },
    intro: [
      "For a Canadian ecommerce team, the immediate problem may be a product option that confuses customers or a store workflow that needs staff to copy orders by hand. For an agency or founder, it may be an AI-built website that needs a real backend, dependable forms and a controlled launch. I start with that specific problem and scope the development around it.",
      "I am Anas Tanveer, a Dubai-based developer available for remote Canadian projects. Existing work includes Shopify product customization, Laravel applications, API integrations, finance dashboards and ERP workflows. The case studies linked here describe relevant work; proposed AI integrations are scoped separately rather than presented as completed client results.",
      "Canada spans several time zones. Share your city or preferred time zone and meeting window so we can agree an overlap that works. Milestone previews, written updates and a clear review owner keep decisions moving between calls. I do not claim a Canadian office or automatic availability throughout every Canadian working day."
    ],
    bestFor: ["Canadian Shopify teams improving product journeys", "Agencies adding remote development capacity", "SMEs connecting orders, CRM and reporting", "Founders completing an AI-assisted MVP"],
    problems: ["A Shopify product page needs custom options, size logic or clearer mobile interaction.", "Order or customer information is repeatedly copied between tools.", "A website prototype needs connected forms, permissions and deployment.", "A custom application needs a maintenance plan and an accountable code owner."],
    features: ["Shopify theme and product customization", "Laravel and API development", "AI-assisted website completion", "CRM and reporting workflows", "Mobile and technical SEO checks", "Knowledge-assistant integration pilots", "Source and deployment documentation"],
    delivery: [
      "The first review checks the current platform, source access, customer journey and business dependencies. A proposal names the deliverables, acceptance checks, client inputs, agreed currency and recurring third-party costs. An existing system is repaired or extended where that fits the requirements.",
      "Content languages, accessibility requirements and data handling are project inputs, not assumptions. If French content is required, the business provides or approves a qualified language review. Relevant legal and privacy requirements should be confirmed with the client's advisers; development alone is not a compliance certification."
    ],
    faqs: [
      { question: "Are you based in Canada?", answer: "I am based in Dubai and deliver Canadian projects remotely. We agree meeting times and support coverage before work starts. No local Canadian office is represented by this page." },
      { question: "Can you improve a Shopify store rather than replace it?", answer: "Yes. Product options, theme behavior, speed issues and integrations can be assessed individually. Existing Shopify customization work is linked here so you can review the kind of implementation experience involved." },
      { question: "Can you integrate AI with our existing business tools?", answer: "A pilot can assess approved document search, support triage or enquiry-to-CRM workflows. The actual scope depends on API access, data permissions, source quality and human review requirements." },
      { question: "How do Canadian project quotes work?", answer: "Send the current URL or system, required changes and preferred timeline. The quote states the currency, milestones, dependencies, ownership and recurring costs. It does not assume one price fits every Canadian business." }
    ],
    related: [...solutions,
      { label: "Canadian AI use — Statistics Canada", href: "https://www150.statcan.gc.ca/n1/pub/11-621-m/11-621-m2026010-eng.htm" },
      { label: "TorontoBytes: related Canadian brand", href: "https://torontobytes.ca/" }]
  },
  "web-developer-uae": {
    title: "Web Development and Business Integrations for UAE Teams",
    metaTitle: "Web Developer UAE | Websites, Integrations & AI Workflows",
    metaDescription: "Dubai-based developer for UAE business websites, AI-built site repairs, Shopify stores, Laravel applications and CRM workflows. Review your project before a scoped quote.",
    keywords: ["web developer UAE", "website development UAE", "AI website developer Dubai", "business automation UAE", "API integration Dubai"],
    areasServed: ["United Arab Emirates"],
    heroPoints: ["Based in Dubai, UAE", "Existing sites and custom systems", "English and Arabic requirements scoped", "Direct developer communication"],
    heroCta: { label: "Discuss your UAE business problem", href: "/contact/" },
    intro: [
      "A UAE business website needs a clear route from service information to a real enquiry. I help teams repair existing websites, complete AI-generated prototypes, customize ecommerce stores and connect business systems. The first question is what your customer or staff member needs to accomplish and where the current process breaks.",
      "For a service company, that may mean a working quote form and a clear WhatsApp handoff. For a retailer, it may mean product logic and order integrations. For a trading or distribution team, it may mean a dashboard, approvals and reliable records instead of disconnected spreadsheets. Existing Shopify, dashboard and ERP work is linked below.",
      "I work from Dubai with Laravel, PHP, WordPress, Shopify, React and APIs. AI-assisted classification, knowledge search and draft responses can be assessed when they solve a defined step; ordinary business rules and integrations often handle the rest. Scope, access, acceptance checks and ongoing costs are agreed before implementation."
    ],
    bestFor: ["UAE service businesses improving enquiry journeys", "Ecommerce teams needing custom workflows", "Operations teams connecting data and approvals", "Founders preparing an AI-assisted site for launch"],
    problems: ["Customers cannot clearly identify the service or next step.", "Forms, messages and enquiries are disconnected from the team handling them.", "A prototype looks ready but important business functions are missing.", "Manual records and reporting make operational decisions harder."],
    features: ["Business websites and targeted repairs", "Laravel applications and dashboards", "Shopify product and order workflows", "API and CRM integration", "Technical SEO and mobile checks", "AI assistant and automation pilots", "Staging, release and handover"],
    delivery: [
      "Start with a public URL or a walkthrough of the process, the systems involved and one example of the issue. The proposal identifies implementation work, data migration, client-supplied content, provider approvals and recurring costs. Scope can be a focused repair rather than a full website replacement.",
      "Arabic content, right-to-left layouts, payment providers and invoicing requirements are confirmed for the specific business. The finished work is checked against agreed journeys and handed over with source, account ownership and maintenance responsibilities documented."
    ],
    faqs: [
      { question: "Do you only work with Dubai companies?", answer: "I am based in Dubai and can work with businesses elsewhere in the UAE remotely. Any on-site requirements and travel arrangements need to be agreed as part of the scope." },
      { question: "Can you fix a site made with an AI website builder?", answer: "Yes, after reviewing the project's code access, platform and hosting restrictions. Common areas to assess are mobile layout, enquiry delivery, missing backend work, indexing and integration failures." },
      { question: "Can you automate our enquiry follow-up?", answer: "A scoped workflow can connect approved enquiry channels to a CRM task or review queue. Account access, message permissions, duplicate handling and human handoff are checked before rollout." },
      { question: "What information do you need for a quote?", answer: "Send the current site or system, the problem, expected outcome, required integrations and timeline. The quote separates deliverables from ongoing hosting, subscriptions, model usage and support." }
    ],
    related: [{ label: "AI automation in Dubai", href: "/ai-automation-dubai/" }, ...solutions]
  }
};

export const internationalMarketDepth: Record<string, DepthSection[]> = {
  "web-developer-london": [
    { heading: "Laravel support when the problem goes beyond a page builder", body: [
      "Use the business rules to decide the platform: permissions, approval chains, customer portals and integrations often need application work. Ask for a review of the failing workflow, data model and deployment before adding another plugin or rewriting the interface. The finance dashboard and ERP case studies show examples of this kind of systems work.",
      "For an agency engagement, agree which repository and environments are used, how changes are reviewed and who approves release. A small backlog with reproducible issues and acceptance criteria is more useful than a general request to improve everything."
    ] },
    { heading: "From an AI experiment to a supported business tool", body: [
      "UK AI adoption research describes many businesses starting with accessible tools and gradual integration. For an individual project, that suggests beginning with a workflow: classify an enquiry, retrieve an approved answer or prepare a CRM task. The question is whether that step works reliably inside the existing process, not whether a chatbot can be added to the homepage.",
      "A pilot needs an owner, approved source material, test questions and a handoff when it cannot answer. Agree the ongoing provider costs and maintenance as well as the initial build. The research supports evaluating these needs; it does not measure search volumes for this service."
    ] }
  ],
  "web-developer-canada": [
    { heading: "Shopify product customization with a concrete acceptance check", body: [
      "If shoppers cannot understand a size or product option, document how the choice should behave on desktop and mobile, what is saved to the cart and how staff will manage its data. A theme change should be reviewed with representative products, sold-out options and existing apps before release.",
      "The linked Shopify size-mapping case study is relevant implementation evidence. It does not establish a conversion uplift for your store. For your project, first record the problem and agree what a successful interaction looks like; measure any business impact after the change is live."
    ] },
    { heading: "AI integration starts with the source and the business process", body: [
      "Statistics Canada's research identifies analytics, text handling and virtual assistants among uses reported by businesses using AI. That gives useful areas to assess, while also recognizing that AI is not relevant to every business. A proposed integration should therefore name the task, required data, permissions and staff owner before a provider is chosen.",
      "For a support assistant, test source-backed answers and escalation. For reporting, verify the source records and update interval. For CRM routing, check duplicate submissions and failed API requests. These implementation checks are more useful to a buying decision than a general promise to automate an entire department."
    ] }
  ]
};
