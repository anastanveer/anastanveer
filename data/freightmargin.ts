// Public product facts and synthetic-demo screens verified on 15 December 2026.
export const freightMarginProject = {
  title: "FreightMargin AI — Freight Document Review Prototype",
  category: "Custom Coding",
  problem: "A supplier charge can arrive after customer billing. A reviewer needs the quotation, supplier invoice and customer bill together before deciding whether a discrepancy exists.",
  solution: "Built an internal ARS prototype that connects freight records and source evidence for human review. Its public demonstration uses synthetic documents and pattern rules, with no uploads or live AI-model calls.",
  stack: ["Python", "FastAPI", "HTML / CSS / JavaScript", "Document review"],
  accent: "from-emerald-400 to-cyan-400",
  image: "/images/freightmargin/editorial.webp"
};

export const freightMarginCase = {
  slug: "freightmargin-freight-document-review-prototype",
  title: freightMarginProject.title,
  requirement: "Bring quotations, supplier invoices and customer billing into one review workflow. A freight-finance reviewer should be able to follow a proposed discrepancy back to its source records, rather than decide from an isolated alert or a spreadsheet total.",
  challenge: "A late supplier charge is a reason to inspect the evidence. It does not by itself prove that money is recoverable or that the customer should be billed again. The prototype needed to keep source context, review status and the human decision visible together.",
  goal: "Demonstrate an evidence-led freight document review workflow, with a clear boundary between a proposed discrepancy and an approved business action.",
  strategy: "Start with synthetic examples and explicit pattern rules. Keep the reconciliation logic in Python, expose the application through FastAPI and build the reviewer interface with plain HTML, CSS and JavaScript. Present the overview, review and evidence screens as stages of the same investigation.",
  solution: "Implemented an internal prototype with an overview of review work, a queue of proposed findings, a focused finding view and linked source evidence. The reviewer can inspect the records that support an issue before deciding what should happen next. Human approval remains part of the workflow.",
  features: ["Connected quotation, supplier-cost and customer-billing context", "Review queue and proposed discrepancy details", "Source evidence alongside the finding", "Explicit human-review workflow", "Synthetic public demonstration", "Python reconciliation engine and FastAPI interface"],
  stack: freightMarginProject.stack,
  impact: "The implementation demonstrates the review interaction and its supporting architecture. It is an early-stage internal ARS Developer prototype, not a claim of a deployed customer finance system. No customer savings, recovered revenue, adoption figures or live accounting integrations are claimed.",
  result: "A public synthetic demonstration and a documented internal prototype. The demo accepts no uploads, uses pattern rules and makes no live AI-model calls. A real implementation would require its own approved data access, document handling, matching rules, exception checks and deployment review.",
  highlights: ["Internal ARS prototype", "Evidence beside each finding", "Human review before action"],
  images: ["/images/freightmargin/editorial.webp", "/images/freightmargin/review.webp", "/images/freightmargin/evidence.webp"]
};
