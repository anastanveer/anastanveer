import { businessSystemQuickAnswers } from "@/data/business-systems";

// Visible, page-specific answers. These are ordinary useful content, not special
// AI-search markup or a claim that an answer will be cited by a search engine.
export const quickAnswers: Record<string, { question: string; answer: string }> = {
  "fix-ai-generated-website": {
    question: "Can a developer fix an AI-generated website?",
    answer: "A developer can assess and repair an AI-built website when its platform and code access allow the required changes. The review should identify broken customer journeys, missing backend work, mobile issues and indexing defects, then recommend targeted fixes or a justified rebuild."
  },
  "ai-chatbot-integration": {
    question: "What does AI chatbot integration involve?",
    answer: "AI chatbot integration connects an assistant to a website, approved knowledge and supported business tools. A practical scope includes source retrieval, access controls, CRM handoff, failure handling, test questions and operating costs, with a human route for questions or actions outside the agreed limits."
  },
  "ai-automation-dubai": {
    question: "What can business automation help a UAE company do?",
    answer: "Business automation can connect enquiry capture, CRM tasks, document review and reporting. Defined rules handle predictable steps; AI can be evaluated for text classification, summarization or knowledge search. Start with one workflow, an accountable owner and acceptance checks before expanding."
  },
  "web-developer-london": {
    question: "Can a UK business work with a Dubai-based software developer?",
    answer: "Yes. A remote engagement can cover applications, websites and integrations with a written scope, agreed meeting windows, milestones and account ownership. Anas Tanveer works from Dubai; the project brief should define the UK team's review owner, delivery requirements and support expectations."
  },
  "web-developer-canada": {
    question: "What development support is available for Canadian businesses?",
    answer: "Canadian teams can scope remote Shopify customization, Laravel applications, website repairs and business integrations with Anas Tanveer. Relevant project examples are linked here. Meetings, currency, deliverables, source ownership and ongoing support are agreed before work begins."
  },
  "web-developer-uae": {
    question: "What software and website services are available for UAE businesses?",
    answer: "Dubai-based developer Anas Tanveer provides business website development and repairs, Laravel applications, Shopify customization, dashboards and API integrations. AI-assisted workflows can be evaluated through a scoped pilot. The appropriate solution follows the process, existing tools and required business outcome."
  },
  ...businessSystemQuickAnswers
};
