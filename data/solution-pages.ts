import type { SeoServicePage } from "@/data/seo-pages";
import type { DepthSection } from "@/data/service-depth";

const image = "/images/services-architecture-760.webp";
const markets = ["United Arab Emirates", "United Kingdom", "Canada"];
const proof = [
  { label: "Finance dashboard: existing project", href: "/case-studies/business-finance-dashboard-analytics/" },
  { label: "Shopify product customization: existing project", href: "/case-studies/shopify-conversion-optimization-size-mapping/" },
  { label: "ERP workflow: existing project", href: "/case-studies/erp-operations-workflow-system-dubai/" }
];

export const solutionPages: SeoServicePage[] = [
  {
    slug: "fix-ai-generated-website",
    navLabel: "Fix an AI-Built Website",
    title: "Fix Your AI-Built Website. Get Ready for Real Customers.",
    metaTitle: "Fix AI-Generated Websites | Bugs, SEO & Launch Help",
    metaDescription: "Developer help for AI-built websites: fix broken forms, mobile layouts, indexing, login flows and integrations. Remote support for UAE, UK and Canadian businesses.",
    keywords: ["fix AI generated website", "AI website developer help", "AI website SEO audit", "AI generated website not working", "finish AI built website"],
    image, imageAlt: "Architecture for reviewing a website, its forms, integrations and deployment",
    areasServed: markets,
    heroPoints: ["UAE, UK & Canada", "Remote developer support", "Review before rebuilding", "Scope and ownership agreed"],
    heroCta: { label: "Request a review of your website", href: "/contact/" },
    intro: [
      "You used an AI builder and have a site that looks close to finished. But the enquiry form does not reach your inbox, the mobile layout breaks, Google cannot find the right pages, or the checkout and login flows still rely on placeholder logic. I review the existing project, identify what is blocking customers and agree a focused repair or completion scope.",
      "This service is for founders, small businesses and agencies in the UAE, UK and Canada with an existing AI-assisted website or prototype. Bring the live URL, the builder or framework, repository access where available and one example of a failing journey. Export access, hosting restrictions and the current platform determine what can be changed safely.",
      "AI-generated code is a starting point, not evidence that a product is ready. The review separates visual defects, missing backend work, search indexing issues and release risks. You receive a prioritized assessment before committing to a rebuild; usable work should be retained where it supports the agreed result."
    ],
    bestFor: ["Founders preparing an AI-built MVP for launch", "Businesses with a broken enquiry journey", "Agencies completing a generated frontend", "Owners who need code and hosting handover"],
    problems: ["Forms show success but no confirmed enquiry reaches the business.", "The desktop preview looks right but mobile navigation or layout fails.", "Important pages lack crawlable content, distinct titles or a clear canonical URL.", "Login, payments or data screens are mockups rather than connected workflows."],
    features: ["Code and deployment review", "Form and API diagnosis", "Mobile layout repairs", "Metadata, crawlability and sitemap checks", "Authentication and permission review within scope", "Release checklist and rollback plan", "Source-code and account handover"],
    delivery: [
      "The first deliverable is a list of reproducible issues, business impact and repair options. Each agreed fix has a way to verify it: a form acknowledgement and inbox check, a working navigation journey, an authorized data request, or a page that returns the intended status and indexable content.",
      "Implementation is staged and reviewed before release. The handover names the code owner, hosting account, ongoing subscriptions and maintenance responsibilities. Pricing follows the inspected scope; a generated frontend with no backend is a different project from a finished site with one broken component."
    ],
    faqs: [
      { question: "Can you fix a website built with Lovable, Bolt, Replit or another AI tool?", answer: "I can assess the project and its export or repository access. The repair options depend on the actual framework, hosting, account permissions and whether the builder allows the required changes. Send the project details before assuming a full migration is needed." },
      { question: "Can you fix SEO on an AI-generated website?", answer: "The review can cover crawlable page content, response codes, canonicals, metadata, mobile usability, internal links and sitemap coverage. It also checks whether the page explains a useful service and provides evidence. Correcting these does not guarantee a Google ranking." },
      { question: "Do I need to rebuild the whole site?", answer: "That decision follows inspection. A targeted repair can suit isolated defects. A rebuild may be appropriate if the project cannot support required data handling, permissions, ownership or maintainable deployment. The assessment should explain the tradeoff." },
      { question: "Can you complete payments, login and database connections?", answer: "Those can be scoped as development work after the current implementation is reviewed. Test accounts, provider access and clear permission rules are required. A visual login screen or payment button alone does not establish that those systems exist." },
      { question: "Do you work with clients in the UK and Canada?", answer: "Yes, work is delivered remotely from Dubai with a written scope, agreed call times, progress reviews and account ownership defined before development. Share your time zone and preferred meeting window with the brief." }
    ],
    related: [
      { label: "Integrate an AI assistant", href: "/ai-chatbot-integration/" },
      { label: "Technical SEO and website development", href: "/seo-friendly-website-development/" },
      { label: "Website speed diagnosis", href: "/website-speed-optimization-dubai/" },
      ...proof, { label: "Send your project brief", href: "/contact/" }
    ]
  },
  {
    slug: "ai-chatbot-integration",
    navLabel: "AI Chatbot & Assistant Integration",
    title: "Connect an AI Assistant to Your Website and Business Tools.",
    metaTitle: "AI Chatbot Integration | Website, CRM & Knowledge Assistants",
    metaDescription: "Scope an AI assistant for website enquiries, support and internal knowledge. CRM integration, source-backed answers and human handoff for UAE, UK and Canada clients.",
    keywords: ["AI chatbot integration", "AI assistant for business website", "CRM AI integration", "AI knowledge base chatbot", "AI customer support integration"],
    image, imageAlt: "Connected application architecture for website support and CRM integrations",
    areasServed: markets,
    heroPoints: ["UAE, UK & Canada", "Existing website integrations", "Approved knowledge sources", "Pilot before wider rollout"],
    heroCta: { label: "Discuss an assistant integration", href: "/contact/" },
    intro: [
      "A chatbot is useful when it can answer a real question from an approved source or move an enquiry to the right person. I help scope and build AI assistant integrations for existing websites and business tools: support triage, enquiry qualification, internal knowledge search and CRM handoff. Start with one task and a testable pilot.",
      "The work includes the application around the model: connecting data, controlling access, keeping provider keys on the server, recording failures and providing a route to a person. If a fixed FAQ or ordinary search solves the problem, that simpler option belongs in the proposal too.",
      "UAE, UK and Canadian teams can share a sample question set, approved documents, current support process and desired handoff. The examples here describe services that can be scoped; they are not claims of completed chatbot projects. The linked API, dashboard and ERP work shows relevant application-development experience."
    ],
    bestFor: ["Support teams answering repeated questions", "Sales teams routing incoming enquiries", "Businesses with approved help documentation", "Teams evaluating internal knowledge search"],
    problems: ["Generic answers do not match the business's actual policies or products.", "Enquiries disappear between a website widget and the sales team.", "Staff cannot tell which document supports an assistant's answer.", "A prototype has no access controls, usage limits or human handoff."],
    features: ["Question and knowledge-source discovery", "Website or application integration", "Knowledge retrieval with source references", "CRM handoff and review queues", "Server-side provider connections", "Role and data-access boundaries", "Evaluation cases and usage monitoring"],
    delivery: [
      "Define the task, accepted sources, answer limits and handoff conditions before choosing a provider. A prototype is evaluated on real questions, missing information and failure cases. Proposed external actions such as sending messages or changing records can require approval rather than execute automatically.",
      "A release scope covers integration code, provider accounts, knowledge refresh, monitoring, recurring usage costs and support ownership. The final quote depends on source quality, authentication, integrations, supported languages and the volume and complexity of requests."
    ],
    faqs: [
      { question: "Can the assistant use our documents rather than make up answers?", answer: "An integration can retrieve relevant approved material and show source references. That does not eliminate errors. The pilot needs questions with checked answers, an explicit no-answer path and human review for uncertain responses." },
      { question: "Can you connect a chatbot to our CRM?", answer: "A supported API can be used to create an enquiry, assign a task or prepare a record update. The scope depends on provider permissions, field mappings, duplicate handling and what should require staff approval." },
      { question: "Can it support English and Arabic or French?", answer: "Language requirements can be evaluated in the pilot using business-approved content and reviewers for each language. Translation quality and right-to-left display should be tested rather than assumed from a model's feature list." },
      { question: "Will you train a custom AI model?", answer: "Most initial projects should first evaluate an existing model with approved knowledge retrieval and a well-defined workflow. Custom training is a separate requirement, not an automatic part of adding a website assistant." },
      { question: "What costs continue after launch?", answer: "Possible recurring costs include model usage, hosting, storage, integration software, messaging and maintenance. The proposal should identify the account owner, usage limits and expected cost drivers without promising a universal monthly price." }
    ],
    related: [
      { label: "AI and workflow automation in Dubai", href: "/ai-automation-dubai/" },
      { label: "API integration services", href: "/api-integration-services/" },
      { label: "CRM development", href: "/crm-development-dubai/" },
      ...proof, { label: "Discuss the integration", href: "/contact/" },
      { label: "UK business AI adoption research", href: "https://www.gov.uk/government/publications/ai-adoption-survey-2026" },
      { label: "Canadian business AI use — Statistics Canada", href: "https://www150.statcan.gc.ca/n1/pub/11-621-m/11-621-m2026010-eng.htm" }
    ]
  }
];

export const solutionDepth: Record<string, DepthSection[]> = {
  "fix-ai-generated-website": [
    { heading: "A repair brief that starts with the broken customer journey", body: [
      "Describe what a visitor was trying to do, what happened instead and how the business noticed. For example: a customer submits a quote request, sees a success message, but the team has no enquiry record. Diagnosis follows that path through browser validation, the endpoint, the response and mail delivery. Replacing a button without checking delivery would leave the actual issue unresolved.",
      "For a launch review, list the essential journeys: find a service, understand the offer, contact the business and receive confirmation. Add account creation or checkout only if those are in scope. Check on a real phone, with a slow connection and with empty or invalid inputs. Record what passed so the owner can review the release."
    ] },
    { heading: "When a good-looking page is difficult for Google to understand", body: [
      "A generated page may share one title across several routes, output little useful content before JavaScript runs, or list URLs that redirect or are marked noindex in its sitemap. A technical review checks the actual HTTP response and rendered content, not just a builder's SEO score. Each important page should have a distinct purpose and a canonical URL that matches the intended indexable page.",
      "Content needs the same attention: who the service is for, the problem it addresses, deliverables, relevant project evidence and a clear next step. Repeating a city and a technology in every heading cannot replace this. A repaired crawl setup makes discovery possible; useful content and external trust still determine whether visitors choose the business."
    ] },
    { heading: "What to send for an accurate completion quote", body: [
      "Send the public URL, builder name, framework if known, hosting arrangement and a short screen recording or reproduction steps. Identify whether there is a repository, who controls the domain and whether a real backend already exists. Share access through the agreed provider flow; do not paste production secrets into a public brief.",
      "The proposal should distinguish investigation, fixes, missing features and ongoing support. It should also name what the client supplies, such as final copy, images, payment-provider approval or a reviewer for a translated page. Agree how changes are demonstrated and how the previous release is restored if deployment reveals an issue."
    ] }
  ],
  "ai-chatbot-integration": [
    { heading: "Three assistant workflows to evaluate", body: [
      "For an ecommerce team, a first pilot could answer published delivery or returns questions with links to the relevant policy, then hand an order-specific request to support. Order data requires authenticated access; a public chat should not reveal private records because someone supplies an order number.",
      "For an agency or professional-services team, an assistant could collect the type of project, existing system and preferred contact route, summarize the brief and prepare a CRM task. A staff member reviews the summary and decides the response. For operations teams, internal knowledge search can help locate an approved procedure and show which version it used. These are possible workflows, not delivered-project claims."
    ] },
    { heading: "Prompt design is one part of the integration", body: [
      "A useful instruction defines the assistant's task, allowed sources, output structure and response when information is missing. A support assistant might return an answer, supporting document and handoff reason. Instructions should distinguish retrieved material from trusted application rules; a customer message or uploaded document cannot grant itself permission to access data or take an action.",
      "The application must still enforce authorization, validate tool arguments, limit requests and keep credentials on the server. A prompt saying 'do not reveal private records' is not a substitute for access controls. Changes to instructions and knowledge content should be versioned and rechecked against the same evaluation questions."
    ] },
    { heading: "What a successful pilot has to demonstrate", body: [
      "Test answerable questions, ambiguous questions, outdated documents and requests outside scope. Check whether source links support the answer, whether unauthorized data stays unavailable and whether handoff preserves enough context for the staff member. Decide the acceptance criteria before seeing the results.",
      "Record response quality, unresolved requests, latency and provider usage for the actual sample. A high answer rate is not useful if answers are unsupported; a lower rate with reliable escalation may fit the business better. Expand the pilot only when the owner can understand both its usefulness and its operating costs."
    ] }
  ]
};

export const projectProofLinks = proof;
