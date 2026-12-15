import type { SeoServicePage } from "@/data/seo-pages";
import type { DepthSection } from "@/data/service-depth";

export const automationPage: SeoServicePage = {
  slug: "ai-automation-dubai",
  navLabel: "AI & Business Automation Dubai",
  title: "AI & Business Automation in Dubai",
  metaTitle: "AI Automation Dubai | CRM, WhatsApp & Business Workflows",
  metaDescription: "Plan AI and business automation in Dubai: CRM lead routing, WhatsApp workflows, document processing and reporting, with a scoped pilot and human review.",
  keywords: ["AI automation Dubai", "business automation UAE", "CRM automation Dubai", "WhatsApp automation Dubai", "AI integration UAE"],
  image: "/images/services-architecture-760.webp",
  imageAlt: "Business application architecture for connected CRM, reporting and automation workflows",
  heroCta: { label: "Discuss your automation project", href: "/contact/" },
  intro: [
    "If your team copies enquiries between WhatsApp, email and spreadsheets, start with that workflow. I help Dubai and UAE businesses plan and build connected systems for lead routing, follow-up tasks, document handling and reporting. AI is useful where a task involves language or unstructured documents; predictable business rules often need a reliable integration rather than a model.",
    "The first step is a scoped pilot: one process, named users, agreed data access and a measurable acceptance check. My FreightMargin internal prototype shows document findings beside their source evidence for human review; its public demo uses synthetic records and pattern rules, with no uploads or live AI-model calls. The industry examples below are possible engagements, not completed AI client projects or guaranteed savings.",
    "Share the tools you use, one sample process with sensitive details removed, the weekly workload and what goes wrong today. I can review whether an existing product, a custom integration or an AI-assisted step is appropriate before proposing a build."
  ],
  bestFor: ["SMEs with repeated administrative work", "Sales teams losing enquiry follow-ups", "Ecommerce teams handling order questions", "Agencies coordinating client requests", "Trading and distribution operations"],
  problems: ["Enquiries arrive in several channels with no clear owner.", "Staff retype the same customer or order details into different tools.", "Documents need manual classification before someone can review them.", "Managers assemble the same report from disconnected sources."],
  features: ["Workflow discovery and integration mapping", "CRM lead routing and follow-up tasks", "Approved WhatsApp Business Platform integrations", "AI-assisted classification and draft responses", "Document extraction with human review", "Reporting dashboards and exception queues", "Role permissions, logs and handover"],
  delivery: [
    "Discovery identifies the source of truth, trigger, required action, approval step and recovery path. The proposal separates setup work from hosting, model usage and third-party subscription or messaging charges. Integration availability and account permissions are checked before the scope is agreed.",
    "The pilot runs against agreed examples and failure cases before production access. Handover covers code ownership, provider accounts, credentials management, monitoring, support responsibilities and how to pause or reverse a workflow. No specific cost or delivery date is promised before the process and integrations are reviewed."
  ],
  faqs: [
    { question: "What is the difference between AI automation and workflow automation?", answer: "Workflow automation follows defined rules, such as creating a CRM task after a form submission. AI can help interpret text, classify a request or draft a reply. A useful system combines them only where needed and sends uncertain or consequential actions to a person." },
    { question: "Can you connect WhatsApp enquiries to a CRM?", answer: "A scoped integration can use the official WhatsApp Business Platform or a supported provider, subject to account access and platform requirements. The plan must account for opt-in, permitted messaging, templates, delivery failures and human handoff. It does not involve scraping personal WhatsApp accounts or bulk unsolicited messaging." },
    { question: "Which UAE industries can use these workflows?", answer: "Ecommerce, real estate, professional services, agencies, hospitality and distribution teams can each identify administrative processes to assess. The examples on this page are proposed use cases. Requirements, data permissions and domain constraints need review for each business." },
    { question: "How much does business automation cost in Dubai?", answer: "A quote depends on the number of systems, API availability, data cleanup, permissions, exception handling and support. Model usage, software subscriptions and messaging charges may recur. Send a process example for a scope-based quote; there is no fixed universal automation price." },
    { question: "Will AI send messages or change records without review?", answer: "That depends on the agreed workflow. A sensible first pilot drafts or recommends actions and requires approval before external messages or consequential record changes. Access controls, logging and a way to stop processing are part of the implementation plan." }
  ],
  related: [
    { label: "Freight document review: prototype and implementation", href: "/case-studies/freightmargin-freight-document-review-prototype/" },
    { label: "CRM development in Dubai", href: "/crm-development-dubai" },
    { label: "API integration services", href: "/api-integration-services" },
    { label: "Dashboard development", href: "/dashboard-development-dubai" },
    { label: "ERP workflow case study", href: "/case-studies/erp-operations-workflow-system-dubai" },
    { label: "Finance dashboard case study", href: "/case-studies/business-finance-dashboard-analytics" },
    { label: "Discuss your workflow", href: "/contact" },
    { label: "UAE AI adoption research — PwC", href: "https://www.pwc.com/m1/en/ceosurvey/2026/docs/29th-ceo-survey-uae-findings.pdf" }
  ]
};

export const automationDepth: DepthSection[] = [
  {
    heading: "Industry examples: choose a process before choosing an AI tool",
    body: [
      "Real estate: route a property enquiry by area and budget, attach its source to the CRM and assign an agent. A draft reply can summarize the enquiry, while the agent checks availability and approves what is sent. This is a possible sales workflow, not a claim of delivered real estate AI work.",
      "Ecommerce and distribution: connect order status to the support queue, flag stock exceptions and prepare a daily operations summary. Use direct system data for quantities, prices and delivery status. AI can summarize an exception; it should not invent an answer when the source system is unavailable.",
      "Professional services and agencies: classify incoming requests, create a review task, collect missing brief fields and prepare a draft project update. Salons and hospitality teams can assess booking enquiries and reminders with approved messaging and staff handoff. Healthcare administration needs a separate data and permissions review; diagnosis and treatment decisions are outside this offer."
    ]
  },
  {
    heading: "A practical pilot: enquiry to assigned CRM task",
    body: [
      "Start with a website enquiry. Validate required fields, check for a duplicate, create or update the CRM record and assign a follow-up task. If the message is free text, an optional model step can suggest a category. Keep the original enquiry alongside the suggestion so a staff member can correct it.",
      "Acceptance checks include a repeated webhook creating only one task, missing fields reaching a review queue, an unavailable CRM being retried safely and an owner seeing unresolved failures. A draft response stays a draft until the person responsible approves it. Existing form validation and spam protection remain part of the flow."
    ]
  },
  {
    heading: "Documents and internal knowledge need traceable answers",
    body: [
      "For invoices, purchase orders or support documents, first identify the approved input formats and fields to extract. Compare a pilot against examples a person has checked. Low-confidence fields, inconsistent totals and missing reference numbers should enter a review queue instead of silently updating business records.",
      "An internal question-answering assistant needs an approved document collection, access permissions and a visible source for each answer. It should say when it cannot find a supported answer. Search and summarization can help staff locate information; they do not replace the authoritative business system or professional judgment."
    ]
  },
  {
    heading: "When n8n, Make, Zapier or a custom Laravel integration fits",
    body: [
      "A workflow tool can suit a short sequence supported by maintained connectors. A custom API service can be more suitable for complex permissions, high transaction volumes, sensitive data boundaries or detailed recovery rules. The choice follows the process, provider limits and who will maintain it; no single platform is required for every project.",
      "Agree where credentials live, which data each provider receives, how long logs are retained and who can approve changes. Monitor failed jobs and usage costs. A workflow with no owner, no alerting and no recovery procedure remains a manual problem with extra moving parts."
    ]
  },
  {
    heading: "Measure the result before expanding to another department",
    body: [
      "Record a starting sample: requests per week, median handling time, missed follow-ups and the number of records needing correction. Compare the pilot on the same task with staff review included. Report the observed result rather than assuming an industry-wide percentage improvement.",
      "The UAE AI adoption research linked on this page supports exploring sales, service and operations use cases; it is not keyword search-volume data or evidence of results for this service. Expand only when the pilot meets the agreed accuracy, reliability and operating-cost checks."
    ]
  }
];
