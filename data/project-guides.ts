export type ProjectGuide = {
  title: string;
  introduction: string;
  checks: Array<{ title: string; detail: string }>;
  example: { label: string; text: string };
  brief: string[];
  proof: { label: string; href: string };
  reference?: { label: string; href: string };
};

// Planning examples are illustrative. Project links point to existing public work;
// they do not turn these examples into client results or performance claims.
export const projectGuides: Record<string, ProjectGuide> = {
  "saas-web-application-developer": {
    title: "Define the first SaaS workflow you can test",
    introduction: "A useful MVP brief describes one customer's journey and the evidence needed to accept it. Agree these checks before choosing a larger feature list or a subscription tier.",
    checks: [
      { title: "Separate each customer's workspace", detail: "Describe which records belong to a customer account and what each role can view or change. Acceptance checks should cover both an allowed action and an attempt to access another account's records." },
      { title: "Write down subscription states", detail: "Specify what happens during a trial, a failed renewal, cancellation and a later return. Test these paths using the payment provider's test environment before accepting live subscriptions." },
      { title: "Make background work visible", detail: "Choose one important email, report or integration job. Define its expected result, how a failed run is surfaced and how a retry avoids creating duplicate work." },
      { title: "Agree the handover and running costs", detail: "Identify who owns the source, hosting and provider accounts. Separate development from subscriptions, usage charges and ongoing support, with an acceptance owner for the first release." }
    ],
    example: { label: "Illustrative acceptance scenario", text: "For a quotation SaaS, a member of Company A creates a draft, a manager approves it and the customer receives one notification. Company B cannot view it. A failed notification is visible to the operator and can be retried without creating a second quotation. This is a planning example, not a claimed customer result." },
    brief: ["First customer and workflow:", "Account boundary and user roles:", "Trial, billing and cancellation rules:", "Background jobs and failure handling:", "Acceptance scenarios and reviewer:", "Ownership, hosting and ongoing budget:"],
    proof: { label: "Review Laravel development services", href: "/laravel-developer-dubai/" },
    reference: { label: "Explore SaaS development for your project", href: "/saas-developer-dubai/" }
  },
  "dashboard-development-dubai": {
    title: "Define a dashboard your team can accept",
    introduction: "Before choosing charts, agree what one useful report must answer. A dashboard brief should identify the source records, the people using them and the decision they need to make.",
    checks: [
      { title: "Define the number", detail: "Name the measure, included statuses, reporting period and time zone. For an order count, specify how cancellations, test orders and duplicate imports are handled. A chart cannot resolve an ambiguous definition." },
      { title: "Reconcile with source records", detail: "Choose an anonymised sample and calculate the expected result before development. Check the displayed total and drill-down against the same records. Keep an explanation for any deliberate difference." },
      { title: "Test each role", detail: "List what an owner, manager and staff member may view or change. Acceptance includes the underlying access checks, exports and links to individual records, rather than only hiding a menu item." },
      { title: "Show data freshness", detail: "Agree the refresh interval and what happens when a source fails. Display the last successful update and distinguish missing data from a genuine zero, so a stale report does not look current." }
    ],
    example: { label: "Illustrative acceptance example", text: "For an orders view, supply a fictional sample containing a completed order, a cancelled order and a repeated import. Agree the expected count, status filters and permitted roles. The first release is accepted only when the view and export match those agreed rules." },
    brief: ["Decision the dashboard must support:", "Source systems and anonymised sample:", "Measures, statuses and reporting period:", "User roles and permitted actions:", "Refresh interval and failure behavior:", "First-release acceptance check:"],
    proof: { label: "See the business finance dashboard case study", href: "/case-studies/business-finance-dashboard-analytics/" }
  },
  "fullstack-developer-dubai": {
    title: "Scope one useful Laravel and React release",
    introduction: "A first release is easier to review when it completes one business journey. Define who starts the task, what the application must save and how someone verifies the result before adding more screens.",
    checks: [
      { title: "Describe a complete workflow", detail: "Start with a task such as receiving an enquiry, assigning it and recording the next action. Identify the users, records and completion state. Separate that first workflow from later reporting or automation ideas." },
      { title: "Make dependencies visible", detail: "List the existing application, supported APIs, approved content and accounts the work depends on. Confirm provider access before promising an integration. Record what the first release will do if a dependency is unavailable." },
      { title: "Agree acceptance on staging", detail: "Review a valid journey, invalid input, an unauthorised role and an unavailable integration. Use representative test data and an agreed review environment. Define who accepts the work and how changes to the scope are approved." },
      { title: "Plan the handover", detail: "Agree repository ownership, deployment instructions, configuration handover and support responsibilities. Record what another developer would need to make the next release without relying on an undocumented personal setup." }
    ],
    example: { label: "Illustrative first-release example", text: "A lead-management release could cover enquiry capture, staff assignment and status history. A forecasting dashboard and automated outbound messages would be separate decisions. This example describes a possible scope, not a claim that a client bought or achieved these results." },
    brief: ["User and task to complete:", "Existing platform or public URL:", "Records, roles and integrations:", "First-release inclusion and exclusion:", "Deadline and acceptance owner:", "Source ownership and support needed:"],
    proof: { label: "Review the ERP operations workflow case study", href: "/case-studies/erp-operations-workflow-system-dubai/" }
  },
  "wordpress-developer-dubai": {
    title: "Brief a WordPress repair before a rebuild",
    introduction: "An existing WordPress site needs a diagnosis tied to the failing customer journey. Share the public URL and what should happen; a focused form, theme or plugin repair may be a more useful starting point than a complete redesign.",
    checks: [
      { title: "Reproduce the issue", detail: "Describe the page, device and exact steps that fail. Include the expected outcome and a redacted screenshot if useful. Separate a repeatable fault from a visual preference or a feature that has never been implemented." },
      { title: "Prepare a recovery path", detail: "Agree a backup of the site files and database, confirm how it can be restored and arrange a suitable test copy before changes. Identify the hosting, theme and plugin dependencies without placing credentials in a public message." },
      { title: "Bound the repair", detail: "Specify the affected journey and what success means. A contact-form task might include validation, spam protection, notification delivery and acknowledgement. Replacing the entire theme or changing unrelated plugins needs its own justification." },
      { title: "Verify the release", detail: "Check the repaired journey on agreed mobile and desktop layouts, including errors and email reception where relevant. Confirm important URLs and navigation still work. Record the change and the ongoing update or support responsibility." }
    ],
    example: { label: "Illustrative repair workflow", text: "For a form that displays a success message but sends no email, the investigation should distinguish the browser result, application handling and mailbox delivery. This is a diagnostic example, not a customer case study or a claimed before-and-after result." },
    brief: ["Public page and failing task:", "Expected result and reproduction steps:", "Device or browser where it happens:", "Recent known changes:", "Backup and test-copy availability:", "Acceptance check and ongoing support:"],
    proof: { label: "Explore the existing WordPress website portfolio", href: "/work/" },
    reference: { label: "WordPress guidance on files and database backups", href: "https://developer.wordpress.org/advanced-administration/security/backup/" }
  },
  "laravel-developer-uk": {
    title: "Plan a remote Laravel engagement for your UK team",
    introduction: "I work from Dubai. A UK maintenance or development engagement should make review time, application access, delivery scope and ownership explicit so progress does not depend on everyone being online together.",
    checks: [
      { title: "Choose a bounded backlog", detail: "Identify one failing workflow or a small set of related changes. Supply the framework context, deployment setup and expected behavior. Agree whether the first deliverable is an investigation, a repair or a working feature." },
      { title: "Agree a review window", detail: "Choose meeting times in named time zones and record who reviews staging work. Confirm availability rather than assuming UK office hours from a domain or portfolio. Use written decisions to keep work moving between calls." },
      { title: "Make the quote comparable", detail: "Confirm the quote currency, included investigation, migration assumptions and third-party costs. Separate fixed deliverables from support or additional backlog work. Scope changes need an agreed estimate before implementation." },
      { title: "Keep the release transferable", detail: "Agree repository and account ownership, tests, deployment notes and rollback instructions. Define what the handover includes and who handles maintenance after acceptance. Any production access is arranged privately for the agreed task." }
    ],
    example: { label: "Illustrative remote maintenance brief", text: "A UK team might ask for one failing order-import job to be investigated on staging, corrected and reviewed with sample records. The proposal would name the provider dependency, review window and acceptance evidence before committing to a wider application rebuild." },
    brief: ["Application and failing workflow:", "Framework context and staging availability:", "Required integration or backlog item:", "UK review contact and time zone:", "Quote currency and first deliverable:", "Acceptance, deployment and support owner:"],
    proof: { label: "See an existing operations-system implementation", href: "/case-studies/erp-operations-workflow-system-dubai/" }
  },
  "web-developer-canada": {
    title: "Agree a clear handover for a Canadian website project",
    introduction: "Canadian clients work with me remotely from Dubai. Begin with the customer journey and a practical review arrangement, then agree the currency, account ownership and support needed for the website to remain usable after launch.",
    checks: [
      { title: "Choose the first customer journey", detail: "Specify whether the work concerns a service enquiry, Shopify product option, existing-site repair or a custom application. Use the current page and representative sample content to define the intended outcome." },
      { title: "Name the review time zone", detail: "Canada spans several time zones. Agree a specific review window, the person who accepts the work and how feedback is collected. Confirm any on-site requirement separately; this is a remote engagement from Dubai." },
      { title: "Separate project and running costs", detail: "Confirm the quote currency rather than inferring it from the page. Identify development, content work, hosting, app subscriptions and support separately. The business confirms its provider accounts and supplies approved policies and commercial information." },
      { title: "Check ownership and the next change", detail: "Agree who owns the domain, hosting, source and store accounts. Handover should cover the content or product edits your team needs to make, deployment where applicable, backup responsibilities and the boundaries of ongoing support." }
    ],
    example: { label: "Illustrative Shopify acceptance example", text: "For a product-option change, define what shoppers select, what appears in the cart and what staff need to see on the order. Test with fictional products on mobile and desktop. The linked size-mapping case study is existing implementation evidence, not a forecast of your store’s conversion rate." },
    brief: ["Website or store URL and customer task:", "Platform and representative sample:", "Required pages, product options or integrations:", "Review contact and Canadian time zone:", "Quote currency and launch dependency:", "Account ownership and support requirements:"],
    proof: { label: "Review the Shopify size-mapping case study", href: "/case-studies/shopify-conversion-optimization-size-mapping/" }
  },
  "website-cost-dubai-2026": {
    title: "Turn a website idea into a comparable quote",
    introduction: "Use the same short brief when requesting proposals. Describe the work the site must do, then ask each supplier to identify its deliverables, assumptions and recurring costs against that brief.",
    checks: [
      { title: "Match the actual deliverables", detail: "List page types, content responsibilities, forms, product data and integrations. State what you will supply and what the supplier must create. Ask for exclusions as well as inclusions, so different prices can be compared fairly." },
      { title: "Separate the cost categories", detail: "Record investigation, design, implementation, migration and launch as applicable. Keep hosting, licenses, provider charges and ongoing support separate. Use actual written figures; the calculation below is illustrative and does not establish a market average." },
      { title: "Ask what proves completion", detail: "Agree the journeys, review devices and acceptance owner. For an enquiry site, check invalid input, a valid submission, the confirmation screen and reception at the intended mailbox. For a store, specify the relevant product and order states." },
      { title: "Agree the change and handover rules", detail: "Ask how extra requests are estimated, who authorises them and which accounts or files are handed over. Clarify maintenance responsibilities and support boundaries before accepting the proposal." }
    ],
    example: { label: "A comparison question to use", text: "“Does your proposal include writing the service-page content, connecting the enquiry form, verifying mailbox delivery and handing over the hosting account?” A supplier’s itemised answer is more useful than comparing two totals that cover different work." },
    brief: ["Business goal and intended visitors:", "Required pages and customer journey:", "Content or product information I can supply:", "Forms, integrations and existing platform:", "Launch dependency and acceptance owner:", "Required ownership, support and quote currency:"],
    proof: { label: "Choose the development service that matches your brief", href: "/services/" }
  }
};
