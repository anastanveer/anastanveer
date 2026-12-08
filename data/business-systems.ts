import type { SeoServicePage } from "@/data/seo-pages";
import type { DepthSection } from "@/data/service-depth";

/**
 * Business-system pages: invoicing and e-invoicing, Shopify apps, WhatsApp
 * automation and real-estate CRM, plus the extra depth for the CRM and ERP pages.
 *
 * These exist because enquiries have moved from "build me a website" to "make my
 * operation run itself". Each page is written from systems that were actually
 * built, and says plainly which parts are delivered work and which are services
 * that can be scoped:
 *   - PackSlip: a Shopify app built and operated by Anas, listed on the App Store.
 *   - A fuel-distribution ERP with UAE VAT, FIFO stock and double-entry journals.
 *   - A workshop management platform in English and Arabic (not yet launched).
 *   - Opervia: a live CRM for UAE agents and service businesses.
 *   - A real-estate deal-workflow pilot that runs on sample data only.
 *
 * Do not add client names, install counts, revenue or savings figures here, and do
 * not describe e-invoicing network submission as delivered work: no project has
 * connected to an Accredited Service Provider yet. Tax dates change; keep the
 * wording that sends the reader to the Ministry of Finance / FTA for current dates.
 */

const image = "/images/services-architecture-760.webp";
const markets = ["United Arab Emirates", "United Kingdom", "Canada"];
const erpCaseStudy = { label: "Fuel-distribution ERP: existing project", href: "/case-studies/erp-operations-workflow-system-dubai/" };
const contact = { label: "Send your project brief", href: "/contact/" };

export const businessSystemPages: SeoServicePage[] = [
  {
    slug: "e-invoicing-software-uae",
    navLabel: "E-Invoicing & VAT Invoicing Software UAE",
    title: "Invoicing Software Built for UAE VAT and Ready for E-Invoicing.",
    metaTitle: "E-Invoicing Software UAE | VAT Invoicing & ERP Integration",
    metaDescription: "Custom invoicing for UAE businesses: TRN tax invoices, credit notes, VAT reports and payment links, structured so your system is ready for UAE e-invoicing.",
    keywords: ["e-invoicing software UAE", "e-invoicing UAE developer", "VAT invoicing software Dubai", "tax invoice software UAE", "ERP e-invoicing integration UAE"],
    image, imageAlt: "Architecture linking sales records, tax invoices, VAT reports and an e-invoicing provider",
    heroPoints: ["TRN tax invoices and credit notes", "VAT codes and period reports", "ERP, CRM and Shopify sources", "Prepared for an accredited provider"],
    heroCta: { label: "Review your invoicing process", href: "/contact/" },
    intro: [
      "Most UAE businesses already issue VAT invoices. The difficulty is where those invoices come from: a Word template, a spreadsheet, an accounts package someone updates at the end of the week. The numbers are retyped from a quotation or a delivery note, credit notes are improvised, and the VAT return becomes a reconciliation exercise every quarter.",
      "I build invoicing that is generated from the record of the sale itself. The customer, the TRN, the items, the VAT treatment of each line and the invoice number come from the system, so the document, the ledger and the VAT report cannot disagree. This can be a module inside a custom ERP or CRM, or a focused service that sits between your sales tools and your accounting software.",
      "This is also what electronic invoicing requires. The UAE is introducing e-invoicing in phases, with invoices exchanged as structured data through accredited providers rather than as PDFs. A business whose invoice data is already complete and consistent has an integration to do. A business still typing invoices has a migration to do first."
    ],
    bestFor: ["Trading and distribution companies", "Service firms invoicing from quotations or job sheets", "Shopify and ecommerce sellers issuing tax invoices", "Businesses preparing systems for UAE e-invoicing"],
    problems: [
      "Invoices are typed from quotations or delivery notes, so prices, quantities and TRNs are copied by hand.",
      "Invoice numbers are managed in a spreadsheet and occasionally skip or repeat.",
      "Credit notes and corrections are handled outside the system, so VAT reports need manual adjustment.",
      "Nobody can say which system would supply invoice data to an e-invoicing provider, or whether that data is complete."
    ],
    features: ["Tax invoices with supplier and customer TRN", "Sequential numbering controlled by the system", "Credit notes linked to the original invoice", "VAT codes per line: standard, zero-rated, exempt, reverse charge", "VAT summary and exception reports by period", "PDF generation, email delivery and payment links", "Structured export ready for provider integration"],
    delivery: [
      "Work starts by following ten real invoices from order to payment and listing every field that is retyped. The first release replaces the document step: invoices and credit notes generated from the sale, numbered by the system and stored against the customer, with the VAT report produced from the same records.",
      "Integration with accounting software, payment providers and, when you appoint one, an accredited e-invoicing provider is scoped as a separate stage once the provider's API and requirements are known. The quote for that stage follows the provider's documentation rather than an assumption about it."
    ],
    faqs: [
      { question: "Is e-invoicing mandatory in the UAE?", answer: "The UAE is introducing mandatory e-invoicing in phases, beginning with larger businesses and extending to others. Dates and thresholds are set by the Ministry of Finance and the Federal Tax Authority and have been refined over time, so confirm the current timetable with them or your tax adviser before planning around a date." },
      { question: "Have you connected a system to a UAE e-invoicing provider?", answer: "Not yet. What I have built is the invoicing underneath it: tax invoices with TRNs, VAT codes per line, credit notes, numbering and VAT period reports inside ERP and workshop systems. Connecting to an Accredited Service Provider is an API integration that I scope against that provider's documentation once you have chosen one." },
      { question: "Can you add compliant invoicing to our existing system?", answer: "Often, yes. If your current ERP, CRM or store holds the sale data and has an API or database access, an invoicing layer can be added without replacing it. I review what data exists and what is missing before quoting." },
      { question: "Will this replace our accounting software?", answer: "Usually not. Accounting software remains the book of record. The invoicing system creates accurate documents from operational data and posts them across, so nothing is keyed twice." },
      { question: "Can invoices be issued in Arabic and English?", answer: "Yes. Bilingual and right-to-left PDF invoices are something I have built before. The layout, wording and required fields are agreed with your accountant during scoping." }
    ],
    related: [
      { label: "UAE e-invoicing and Peppol: software readiness", href: "/blog/uae-einvoicing-peppol-software-readiness-2026/" },
      { label: "ERP development UAE", href: "/erp-development-uae/" },
      { label: "API integration services", href: "/api-integration-services/" },
      { label: "Custom software development", href: "/custom-software-development/" },
      erpCaseStudy, contact
    ]
  },
  {
    slug: "shopify-app-development",
    navLabel: "Shopify App Development",
    title: "Shopify Apps From a Developer Who Runs One on the App Store.",
    metaTitle: "Shopify App Development | Custom & Public Shopify Apps",
    metaDescription: "Custom and public Shopify app development: embedded admin tools, order documents, fulfilment, checkout functions and automation, by the developer of PackSlip.",
    keywords: ["Shopify app development", "Shopify app developer Dubai", "custom Shopify app", "Shopify plugin development", "Shopify automation app"],
    image, imageAlt: "Architecture of a Shopify app with admin interface, webhooks, background jobs and storefront extensions",
    areasServed: markets,
    heroPoints: ["Custom apps for one store", "Public apps for the App Store", "Admin, checkout and storefront extensions", "UAE, UK & Canada"],
    heroCta: { label: "Discuss your Shopify app", href: "/contact/" },
    intro: [
      "A Shopify store usually outgrows its apps before it outgrows Shopify. One app prints packing slips, another makes invoices, a third exports orders, a fourth books the courier, and each has its own subscription and its own idea of how your team should work. At some point it is cheaper and faster to have one tool that does exactly what your operation needs.",
      "I build Shopify apps: private apps installed on a single store, and public apps listed on the Shopify App Store. That covers the embedded interface staff use inside the Shopify admin, the backend that talks to Shopify's APIs and reacts to webhooks, and the extensions that appear on the storefront, at checkout and in customer accounts.",
      "I also build and operate my own public app, PackSlip, so the parts of this work that are invisible in a demo are routine for me: Shopify's review requirements, API version retirements, Shopify Billing, mandatory privacy webhooks, and supporting merchants after they install."
    ],
    bestFor: ["Merchants replacing several small apps with one tool", "Stores with a fulfilment process no app supports", "Brands needing custom discount or bundle logic", "Founders and agencies with a Shopify app idea"],
    problems: [
      "Staff export orders to spreadsheets every morning because the admin cannot show what they need on one screen.",
      "Packing, invoicing and courier booking happen in three apps that do not share data.",
      "A discount or bundle rule the business relies on cannot be expressed in Shopify's built-in settings.",
      "An app built by a previous developer runs on a retired API version and nobody knows what it does."
    ],
    features: ["Embedded admin apps with Shopify App Bridge", "Packing slips, invoices, pick lists and Excel exports", "Batch fulfilment and dispatch workflows", "Webhook-driven automation with duplicate protection", "Shopify Functions for checkout discounts", "Theme app extensions for the storefront", "Shopify Billing, privacy webhooks and App Store submission"],
    delivery: [
      "The first step is deciding whether an app is needed at all. Shopify Flow, a theme change or an existing app is sometimes the right answer, and that costs you far less. When an app is justified, the permissions it requests and the data it stores are defined first and kept to the minimum, because that is what Shopify reviews and what your customers' data deserves.",
      "The app is built against a development store with realistic orders, covered by automated tests, and released to the live store in stages. For a public app the listing, review preparation and support process are part of the scope. Hosting, monitoring and API version updates continue after launch under a support agreement."
    ],
    faqs: [
      { question: "What is PackSlip?", answer: "PackSlip is a Shopify app I designed, built and operate, listed on the Shopify App Store. Its free core produces packing slips, invoices and order exports and includes a dispatch desk for batch picking and packing. It also has courier booking, order risk scoring, a returns flow, storefront blocks, a checkout discount function and an AI-written daily brief. I can demonstrate it on a development store." },
      { question: "Should we build a custom app or a public app?", answer: "A custom app is installed on your store only, needs no App Store review and can be shaped entirely around your process. A public app can be installed by any merchant and charge through Shopify Billing, but must meet Shopify's requirements and needs ongoing merchant support. Most merchants need a custom app." },
      { question: "Can you take over an existing Shopify app?", answer: "Yes. I start with a review of its code, API version, webhooks and hosting, and give you a written list of what needs attention before quoting any changes." },
      { question: "Will an app slow down our storefront?", answer: "Admin apps do not affect storefront speed. Storefront features are built as theme app extensions that merchants add as blocks, and their effect on load time is measured before release." },
      { question: "Do you work with stores outside the UAE?", answer: "Yes. Shopify app work is delivered remotely from Dubai for merchants in the UAE, UK and Canada, with a written scope and agreed review calls." }
    ],
    related: [
      { label: "How to print packing slips on Shopify", href: "/blog/how-to-print-packing-slips-shopify-free-app/" },
      { label: "Shopify developer Dubai", href: "/shopify-developer-dubai/" },
      { label: "Ecommerce website development Dubai", href: "/ecommerce-website-development-dubai/" },
      { label: "API integration services", href: "/api-integration-services/" },
      { label: "Shopify product customization: existing project", href: "/case-studies/shopify-conversion-optimization-size-mapping/" },
      contact
    ]
  },
  {
    slug: "whatsapp-automation-dubai",
    navLabel: "WhatsApp Business Automation Dubai",
    title: "WhatsApp Automation Connected to Your CRM, Orders and Bookings.",
    metaTitle: "WhatsApp Automation Dubai | WhatsApp Business API Integration",
    metaDescription: "WhatsApp Business API integration for UAE companies: order updates, booking reminders, lead capture into your CRM and reply-to-confirm flows on the official platform.",
    keywords: ["WhatsApp automation Dubai", "WhatsApp Business API integration UAE", "WhatsApp CRM integration Dubai", "WhatsApp chatbot Dubai", "WhatsApp API developer UAE"],
    image, imageAlt: "Architecture connecting the WhatsApp Business Platform to CRM, orders and booking systems",
    heroPoints: ["Official WhatsApp Business Platform", "Linked to CRM, store and bookings", "Templates, consent and opt-out", "Human handover built in"],
    heroCta: { label: "Plan a WhatsApp integration", href: "/contact/" },
    intro: [
      "In the UAE, WhatsApp is where business actually happens. Customers ask for prices, confirm orders, send locations and chase deliveries there, usually to one employee's phone. That works until the employee is on leave, the conversation needs to be seen by someone else, or the customer was promised something nobody recorded.",
      "I integrate the WhatsApp Business Platform, Meta's official API, with the systems a business already runs: a CRM, a Shopify store, a booking tool or custom software. Messages go out from a verified business number, replies come back into the system, and every conversation is stored against the customer instead of on a handset.",
      "Only the official platform is used. Tools that automate the consumer app or an unofficial gateway can get a number banned without warning, and a business that depends on WhatsApp cannot afford that."
    ],
    bestFor: ["Ecommerce stores sending order and delivery updates", "Clinics, salons and service businesses confirming bookings", "Real-estate and sales teams capturing enquiries", "Cash-on-delivery sellers confirming orders before dispatch"],
    problems: [
      "Customer conversations live on personal phones and leave with the employee.",
      "Enquiries agreed over WhatsApp never reach the CRM, so follow-up depends on memory.",
      "Staff type the same order status, location and opening-hours replies all day.",
      "Delivery and appointment updates are sent by hand, and some customers are always missed."
    ],
    features: ["Business account, number and profile setup guidance", "Approved message templates in English and Arabic", "Order, dispatch and delivery notifications", "Booking confirmations and reminders with reply options", "New enquiries created as CRM leads with conversation history", "Reply-to-confirm flows that update your system", "Opt-in records, opt-out handling and delivery reporting"],
    delivery: [
      "The account, number and business verification are set up in your name. Templates for messages the business sends first are drafted with you and submitted for Meta's approval. Then real events in your systems are connected: a fulfilled order, a booked appointment, a new lead.",
      "A pilot runs with a small group of customers before wider use, with delivery and reply rates visible. Meta charges for messages by category, and you pay those charges directly; an estimate based on your volumes is part of the proposal."
    ],
    faqs: [
      { question: "What is the difference between WhatsApp Business app and the API?", answer: "The app is for a person replying by hand on a phone. The WhatsApp Business Platform lets your systems send and receive messages automatically, supports several staff on one number and connects to your CRM or store." },
      { question: "Have you built WhatsApp integrations before?", answer: "Yes. My Shopify app is integrated with Meta's WhatsApp Cloud API: it sends a shipped-order template when an order is fulfilled, runs a reply-to-confirm flow for cash-on-delivery orders, receives messages through a verified webhook and includes a setup wizard for a merchant's own number. A workshop management platform I built sends estimates and service reminders through the same API with a queued outbox." },
      { question: "Can we add an AI chatbot on WhatsApp?", answer: "An assistant limited to your own business tasks, such as answering from your approved content, checking an order or taking a booking, can be scoped. Meta's platform terms restrict general-purpose AI assistants, and those terms change, so the current policy is checked at the start of each project." },
      { question: "Can we send promotional messages?", answer: "Only to customers who have opted in, using approved marketing templates. Consent is recorded in the system and every message includes a way to stop. UAE rules on marketing messages and data protection should be confirmed with your adviser." },
      { question: "How much does WhatsApp automation cost?", answer: "There are two parts: a fixed project price for the integration, and Meta's per-message charges, which you pay directly. Both are estimated before you commit." }
    ],
    related: [
      { label: "AI and business automation in Dubai", href: "/ai-automation-dubai/" },
      { label: "CRM development Dubai", href: "/crm-development-dubai/" },
      { label: "AI chatbot integration", href: "/ai-chatbot-integration/" },
      { label: "Shopify app development", href: "/shopify-app-development/" },
      contact
    ]
  },
  {
    slug: "real-estate-crm-dubai",
    navLabel: "Real Estate CRM & Automation Dubai",
    title: "A CRM for Dubai Property Teams That Follows the Deal, Not Just the Lead.",
    metaTitle: "Real Estate CRM Dubai | Property CRM & Automation Software",
    metaDescription: "Custom real estate CRM for Dubai brokerages and property managers: portal leads, viewings, owner confirmations, commission invoices and automated follow-up.",
    keywords: ["real estate CRM Dubai", "property CRM software UAE", "real estate automation Dubai", "property management software Dubai", "custom CRM for brokerage Dubai"],
    image, imageAlt: "Architecture of a property CRM linking portal leads, units, viewings, deals and invoices",
    heroPoints: ["Portal and WhatsApp leads in one inbox", "Units, owners and availability", "Viewings, offers and deal tracking", "Commission and rent invoicing"],
    heroCta: { label: "Discuss a property CRM", href: "/contact/" },
    intro: [
      "A Dubai brokerage receives leads from property portals, its own website, social adverts and a great deal of WhatsApp. An agent replies from their phone, checks availability by calling the owner, arranges a viewing by message and records the result, if at all, in a spreadsheet. The business cannot see which leads were answered, which listings are actually available, or where a deal stopped.",
      "I build custom CRM and workflow systems for property teams. The system follows the whole path: the enquiry and where it came from, the units that match, the owner's confirmation that a unit is still available, the viewing, the offer, the paperwork and the invoice at the end. Generic CRMs stop at the lead. Property work is mostly what happens after it.",
      "Two things I have built inform this. Opervia is a live CRM I built for UAE agents and service businesses, with a lead pipeline, hot, warm and cold scoring, AI-drafted follow-ups and client-facing proposals. I have also built a pilot of a full deal workflow for the Dubai rental market, covering demand matching, owner confirmation with expiring evidence, viewing approval and a deal room. The pilot runs on sample data and is not a live marketplace; I can demonstrate both."
    ],
    bestFor: ["Brokerages with five to fifty agents", "Property management companies", "Holiday-home and short-let operators", "Developers' sales teams handling portal and event leads"],
    problems: [
      "Portal, website and WhatsApp leads arrive in different places and are answered at different speeds.",
      "Availability is confirmed by phone, so agents show units that were let last week.",
      "Management cannot see response times, viewings booked or where deals are lost.",
      "Commission and rent invoices are prepared by hand from deal notes at month end."
    ],
    features: ["Lead inbox with source, owner and response time", "Unit and owner records with availability status", "Requirement matching against live inventory", "Viewing scheduling with confirmations and reminders", "Deal stages, document checklist and tasks", "Commission and rent invoices with VAT where it applies", "Dashboards for agents, team leaders and owners"],
    delivery: [
      "The first stage is the lead inbox and pipeline, because response time is where most brokerages lose business. Portal lead emails, website forms and adverts are routed into one queue with an owner and a deadline. Units, owners and viewings follow in the second stage.",
      "Invoicing, owner statements and integrations with accounting software or messaging are scoped after the operational core is in use. Each stage has a fixed quote. Regulatory items such as advertising permits and tenancy registration stay your responsibility; the system records their reference numbers and reminds you when something is due."
    ],
    faqs: [
      { question: "Why not use an off-the-shelf property CRM?", answer: "For a small team with a standard process, an existing product is often the right choice and I will say so. A custom system makes sense when per-agent licences have become expensive, when your process differs from what the product assumes, or when you need it tied to your own website, accounting or owner reporting." },
      { question: "Can leads from property portals go straight into the CRM?", answer: "Lead notification emails can be parsed and routed into the inbox, and some portals offer feeds or APIs to approved partners. What is possible depends on your agreement with each portal, which I check before quoting." },
      { question: "Does it handle invoices and commission?", answer: "Invoicing can be built into the system: commission invoices raised from a closed deal, rent and service-charge schedules, numbered tax invoices showing TRNs, and VAT applied according to the rules your accountant confirms for each type of supply. I have built this kind of invoicing in ERP and workshop systems; for property it is scoped as a module, not presented as a finished product." },
      { question: "Can it send WhatsApp updates to clients and owners?", answer: "Yes, through the official WhatsApp Business Platform: viewing confirmations, reminders and status updates sent from a business number and recorded against the contact." },
      { question: "Who owns the system and the data?", answer: "You do. The code, the database and the hosting account are yours, and client and owner data stays under your control with role-based access and an audit trail." }
    ],
    related: [
      { label: "CRM development Dubai", href: "/crm-development-dubai/" },
      { label: "WhatsApp automation Dubai", href: "/whatsapp-automation-dubai/" },
      { label: "E-invoicing and VAT invoicing software UAE", href: "/e-invoicing-software-uae/" },
      { label: "AI and business automation in Dubai", href: "/ai-automation-dubai/" },
      { label: "Opervia CRM", href: "https://opervia.arsdeveloper.co.uk" },
      contact
    ]
  }
];

export const businessSystemDepth: Record<string, DepthSection[]> = {
  "e-invoicing-software-uae": [
    { heading: "What invoicing I have built, and for whom", body: [
      "For a fuel-distribution business I built an ERP in which every sale produces a tax invoice showing the seller's and buyer's TRN, with the VAT code chosen per line: standard-rated, zero-rated, exempt, reverse charge or out of scope. The same records feed a VAT summary for the period, a detailed listing and an exceptions report that flags invoices missing a TRN or carrying an unusual code, so problems are found before the return is prepared, not after.",
      "For vehicle workshops I built invoicing in English and Arabic: sequentially numbered invoices and credit notes with a tax breakdown, PDF documents in right-to-left layout, cashier shifts, and payment records that cannot be edited once posted. A correction is a credit note linked to the original, which is exactly the discipline electronic invoicing expects."
    ] },
    { heading: "How UAE e-invoicing changes the job", body: [
      "Under the UAE model, a business does not email a PDF to its customer and keep a copy. The invoice is created as structured data in an agreed format and sent through an Accredited Service Provider, which validates it, delivers it to the buyer's provider and reports it to the tax authority. The PDF becomes a convenience for people; the data is the invoice.",
      "For software, that moves the difficult part upstream. The provider handles the network. Your system has to supply complete, correct data every time: legal names, TRNs, addresses, item descriptions, units, VAT categories, totals that add up, and a reference to the original invoice on every credit note. Most rejected e-invoices will be rejected for data a person used to fix by eye."
    ] },
    { heading: "A sensible order of work before the deadline that applies to you", body: [
      "First, find out where invoice data is created today and list every field that is typed by hand. Second, clean the master data: customer legal names and TRNs, product descriptions and units, VAT treatment per product or service. Third, generate invoices and credit notes from the system with controlled numbering, and run a quarter that way. Only then is choosing and integrating a provider a small, well-defined project.",
      "Timetables and thresholds are published by the Ministry of Finance and the Federal Tax Authority and have been adjusted as the programme develops. Treat any date you read on a developer's website, including this one, as something to verify with the official source or your tax adviser."
    ] }
  ],
  "shopify-app-development": [
    { heading: "What running a public app teaches you", body: [
      "PackSlip handles real orders for stores that installed it from the App Store. That means a new-order webhook can arrive twice, out of order, or while the previous one is still being processed, and the app must produce exactly one invoice and one risk assessment regardless. Incoming webhooks are signature-checked, recorded and de-duplicated before any work is done, and slow work runs in background jobs so Shopify always gets a fast response.",
      "It also means living with Shopify's calendar. API versions are retired on a schedule, billing must go through Shopify's own system, and three privacy webhooks are mandatory before an app can be listed. The app runs more than twenty scheduled jobs, from hourly tracking sync to a daily summary email, and is covered by over 700 automated tests, because a change that breaks dispatch for a merchant on a Monday morning is not acceptable."
    ] },
    { heading: "The parts of an app, and which ones you need", body: [
      "An embedded admin app is the interface staff use inside Shopify: a dispatch screen, a bulk action, a report. A backend receives webhooks, calls the Admin API and runs scheduled work. A theme app extension adds blocks merchants place on the storefront without editing code, such as a stock countdown or a reviews section. A Shopify Function runs your discount or delivery logic inside Shopify's checkout. A customer-account extension adds information to the order status page.",
      "Most custom apps need only the first two. Each additional surface adds review requirements and maintenance, so the scope starts with the problem and adds surfaces only when the problem demands them."
    ] },
    { heading: "What to bring to a first conversation", body: [
      "Describe the process as it runs today, step by step, including the spreadsheet or the workaround. Share order volume per day, the apps currently installed and what each costs, and the one outcome that would make the project worthwhile: orders dispatched by a certain time, fewer mis-picks, a discount structure customers can actually use.",
      "With that I can say whether an existing app, Shopify Flow or a custom app is the right answer, and give a fixed quote for a first version. If you are considering a public app as a product, I will also be candid about the continuing work: support, reviews, API updates and the cost of acquiring merchants."
    ] }
  ],
  "whatsapp-automation-dubai": [
    { heading: "Messages your business starts, and messages your customer starts", body: [
      "The platform treats these differently. When a customer writes to you, a service window opens in which your team or your system can reply freely. When you write first, for an order update, a reminder or an offer, you must use a template that Meta has approved, and the customer must have agreed to receive it. Templates are categorised as utility, authentication or marketing, and the category affects both approval and price.",
      "Designing the integration is largely deciding which events deserve a message. A dispatch notification with a tracking link reduces support calls. A fourth promotional message in a week gets your number reported. I draft the templates with you in English and Arabic and keep the set small."
    ] },
    { heading: "Reply-to-confirm: the flow that pays for itself", body: [
      "For cash-on-delivery sellers the most valuable message is a question. The customer receives the order summary and is asked to reply to confirm. A confirmation moves the order to dispatch and can book the courier; no reply after a set time holds the order for a call. I built this flow in my Shopify app, where confirmed orders move on to courier booking and the merchant receives an evening digest of what was confirmed, held and shipped.",
      "The same pattern fits appointments, quotation approvals and delivery slots. What makes it reliable is the handling around it: matching a reply to the right order, coping with a customer who replies twice or writes a sentence instead of a number, and handing the conversation to a person when the reply is not understood."
    ] },
    { heading: "Keeping the number safe", body: [
      "A business number has a quality rating based on how recipients react. Messages people block or report lower it, and a low rating restricts how many customers you can reach. Consent is therefore not only a legal matter. The system records when and how each customer opted in, honours a stop request immediately, and limits how often anyone is contacted.",
      "The Meta Business account, the number and the templates are registered to your company, not to me, so you are never dependent on a developer to keep your main sales channel working."
    ] }
  ],
  "real-estate-crm-dubai": [
    { heading: "Where property deals are actually lost", body: [
      "The first loss is speed. A portal lead answered in five minutes and one answered the next morning are different leads, and without a shared inbox nobody knows which happened. The second is availability: agents work from memory or an old sheet, send options, and discover at the viewing stage that the unit has gone. The third is the gap after the viewing, when an interested client hears nothing for three days.",
      "In the deal-workflow pilot I built, each of these has a mechanism. A requirement is matched against units by rules that can be explained to the client. An owner confirms availability through a scoped link, and that confirmation is stored as evidence with an expiry, so stale availability is visible. A viewing is requested and approved, not assumed. If a unit is lost, the system proposes alternatives that still meet the requirement."
    ] },
    { heading: "What a brokerage owner should be able to see", body: [
      "Leads by source this week and how quickly each was first answered. Viewings booked, completed and cancelled per agent. Deals by stage and how long each has been there. Listings with no confirmed availability in the last fortnight. None of this needs a large system; it needs the work to happen in one place instead of on fifty phones.",
      "Opervia, the CRM I run for UAE agents and service businesses, shows how light this can be: a pipeline board, rule-based scoring into hot, warm and cold, a daily email of follow-ups due, and follow-up messages and proposals drafted by a language model for the agent to edit and send. A custom system for a brokerage goes further into units, owners and deals, on the same principle."
    ] },
    { heading: "Invoices, commission and the regulatory edges", body: [
      "Closing a deal creates money to track: commission due from one or both sides, deposits, and for managed property a schedule of rent and service charges. A module can raise these as numbered invoices from the deal record, show TRNs, apply VAT as your accountant specifies for each type of supply, and report what is outstanding. As the UAE brings in electronic invoicing, those invoices will need to be produced as structured data, which is far easier when they already come from a system.",
      "Some obligations belong to the brokerage and its staff and cannot be delegated to software: licensing, advertising permits, tenancy registration, anti-money-laundering checks. The system's role is to hold the reference numbers and documents against each listing and deal, and to remind the right person before something expires."
    ] }
  ],
  "crm-development-dubai": [
    { heading: "CRM systems I have built and run", body: [
      "Opervia is a multi-tenant CRM I built for UAE real-estate agents and small service businesses, priced in dirhams and live today. It has a kanban lead pipeline, rule-based scoring that sorts leads into hot, warm and cold, AI-drafted follow-up messages for WhatsApp, email or SMS, and proposals the client opens on a public page to accept or decline. Subscriptions run through Stripe, and each user receives a morning email of the follow-ups due that day.",
      "For my own sales work I built a lead system that discovers prospects on a schedule, audits their websites, scores them and sends a two-step follow-up sequence that stops the moment someone replies, with unsubscribe and bounce handling built in. And for a contractor engagement I built a work ledger with time tracking, invoice and payment records, approval-gated PDF reports and an invite-only client portal with two-factor login."
    ] },
    { heading: "Follow-up is the feature that matters", body: [
      "Most CRM purchases are justified by reports and abandoned because of data entry. The part that earns money is narrower: every enquiry gets an owner and a next action with a date, and the system makes it hard to forget. In Dubai that follow-up usually happens on WhatsApp, so a CRM that cannot draft, send or at least record a WhatsApp conversation is working against the way your team sells.",
      "A custom CRM is worth building when that follow-up logic is specific to your business: a quotation that must be approved, a site visit before pricing, a renewal that falls due every year. If your process is standard and your team is small, configuring an existing product is cheaper, and I will tell you so."
    ] }
  ],
  "erp-development-uae": [
    { heading: "An ERP I built for fuel distribution", body: [
      "The system is multi-company, with roles for owners, accountants, sales staff and warehouse users. Sales are multi-line with VAT applied automatically and a guard that stops the same delivery note being invoiced twice for a vehicle. Stock is costed first-in-first-out, with transfers between locations, internal consumption, and reconciliations that need approval. Purchasing runs from purchase order to receipt to supplier payment.",
      "On the finance side, every transaction posts double-entry journals without anyone keying them, periods can be locked, and post-dated cheques and bank reconciliation from a statement file are built in. Reports cover VAT by period, profit and loss, balance sheet, cash flow and customer statements with ageing. Because the product is fuel, quantities work in litres, gallons, barrels and tonnes, with temperature correction for volume."
    ] },
    { heading: "A workshop platform in English and Arabic", body: [
      "For UAE vehicle workshops I built a multi-branch platform with a full right-to-left Arabic interface. A car is checked in with its plate and history, inspected with photographs and a damage map, and estimated; the customer approves the estimate from a link without creating an account. Work is tracked against a server clock, parts move through an append-only ledger, and the job ends with quality control, an invoice, payment at a cashier shift and delivery with a signature.",
      "Purchasing uses three-way matching between order, receipt and supplier invoice. The platform has more than a thousand automated tests and is being prepared for launch. I mention the tests because an ERP is trusted with money and stock, and a system that cannot prove its own arithmetic should not be."
    ] },
    { heading: "Why ERP projects are built in phases", body: [
      "Replacing everything at once is how ERP projects fail. The first phase should be the area that hurts most, usually stock or sales and invoicing, run alongside the existing method until the figures agree. Purchasing, accounts and reporting follow, each as its own fixed quote, each used in the real operation before the next begins.",
      "Many businesses keep their accounting software for statutory books and use the custom system for operations, with invoices and payments passed across by integration. That keeps your accountant on familiar tools and puts the custom work where packaged software fits worst: the way your particular business buys, stores, moves and sells."
    ] }
  ]
};

export const businessSystemQuickAnswers: Record<string, { question: string; answer: string }> = {
  "e-invoicing-software-uae": {
    question: "What does a UAE business need from its software for e-invoicing?",
    answer: "It needs invoices and credit notes generated from complete, structured sales data: legal names, TRNs, items, VAT category per line and controlled numbering. An Accredited Service Provider then exchanges and reports them. Systems that still produce invoices by hand need that foundation first."
  },
  "shopify-app-development": {
    question: "When does a Shopify store need a custom app?",
    answer: "A custom app is worth building when existing apps and Shopify Flow cannot support a process the business depends on, or when several small apps could be replaced by one tool. It is installed on one store, needs no App Store review and is built around that store's workflow."
  },
  "whatsapp-automation-dubai": {
    question: "How does WhatsApp automation work for a UAE business?",
    answer: "Your systems connect to Meta's official WhatsApp Business Platform. Events such as a new order or booking trigger approved template messages, customer replies return to your CRM or store, and staff can take over any conversation. Customers must opt in, and Meta charges per message."
  },
  "real-estate-crm-dubai": {
    question: "What should a real estate CRM in Dubai do beyond storing leads?",
    answer: "It should route portal, website and WhatsApp leads into one inbox with response times, hold units and owner-confirmed availability, schedule viewings, track each deal through its stages and raise commission or rent invoices, so management can see where enquiries and deals are lost."
  }
};
