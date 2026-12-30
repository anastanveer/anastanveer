## 2026-12-30 — Direct project CTAs to the existing enquiry form

- Keep the established design and business/SEO content; remove measured contact-entry scrolling by targeting the existing/new native project-enquiry fragment. Preserve general contact navigation and alternate booking/hiring journeys.
- Anas changes only the homepage and shared-header project CTA hrefs. ARS changes only the homepage primary CTA label/href, existing solution enquiry href fragments, and the contact shell id/scroll margin. Existing audit form, fields, actions, recipients, security fixes and patched dependencies are preserved.
- Validate baseline/candidate/public entry points at responsive sizes with JavaScript on/off, keyboard access, rendered SEO/form preservation and no real submissions or tracking events. Release completion requires independent live proof; local/source changes alone are not live evidence. Private scoped originals and hash-guarded rollback are required.
- Hypothesis: visitors can reach the first enquiry input in one click. Browser usability results do not prove organic CTR, client or revenue improvement. Owner audit: outputs/conversion-friction-2026-12-30.

## 2026-12-30 — Compatible contact-backend PHP security updates

- Update the backend lockfile within the existing root requirements, including Laravel 12.78.0, EmailValidator 4.0.7 and Guzzle 7.19.2. Frontend, enquiry validation, recipients and environment are unchanged.
- Add eight isolated contact-security regressions; ten backend tests / 48 assertions pass with array-only mail, mocked verification and no external requests. Updated locked production audit reports zero known advisories.
- Publication uses an exact-lock production-only vendor archive, private isolated staging, route/bootstrap/platform checks, atomic directory exchange and guarded rollback. No database, key, frontend routing or SEO changes. The release receipt must confirm installed versions before marking this live. Evidence: owner audit outputs/security-hardening-2026-12-30.

## 2026-12-30 — Protect the private contact application directory

- Deny direct access to the backend application with backend/.htaccess; retain the public entry point with the matching backend/public/.htaccess allow rule. Frontend root routing is unchanged; /api/contact keeps its existing contract.
- Validation: real Apache/TLS fixture preserves eight public/API routes and denies nine private/encoded-case variants; 178-page production export and sitemap preserved; TypeScript passes. Live guarded publication preserves seven public/API paths and denies five private HEAD paths. No private file body, real form or analytics submission.
- Release: two exact file hashes, private originals and scoped rollback. Integrity checks exclude generated PHP error logs only; source, configuration, frontend rules and environment are unchanged. Evidence: owner audit outputs/security-hardening-2026-12-30.

## 2026-12-30 — Buyer-focused dashboard overview and real modification dates

- Existing dashboard page: replace only the repeated overview opener with a concrete reporting-discrepancy brief; original hero, WordPress overview, metadata, schema and contact links preserved.
- Sitemap: date the dashboard update and the separately verified WordPress update to their actual 30 December revision, without changing URLs.
- Validation: production build and TypeScript; 178-page semantic preservation; SEO/internal-link/tracking/privacy checks; six isolated phone/tablet/desktop JS-on/off dashboard-to-contact scenarios. No form submission or real tracking event.
- Risk: shared template, exact-slug branch only. No new dependency, route, form, script, price or style. Rollback: focused revert after checking later source drift; private export backup before publication. Report: outputs/buyer-intent-release-2026-12-30 in the owner audit workspace.

## 2026-12-18 — Finish audited descriptions and preserve a legacy pricing link

- Supply five complete, individually written descriptions for Home, Laravel UK, Contact, Resume and the UK hiring guide; preserve current titles, canonicals, indexing rules, schema and all visual content. Other descriptions retain the existing formatter.
- Redirect the missing legacy Laravel cost slug to the existing consolidated website-cost guide, matching its pricing-guide alias. Preserve all security, backend and existing redirect rules.
- Scope: lib/seo.ts, public/.htaccess and this change log. No dependency, backend, form, tracking or credential change.
- Validation: typecheck, production build, existing SEO/analytics/design checks and full exported-page preservation before deployment. Private dated evidence records final results.
- Rollback: revert this focused source commit and redeploy with the existing workflow; the previous source is 52420abb96c485df334a73a67b7c096e0a1edd25.

## 2026-12-12 — Include displayed mobile step numbers in accessible names

- Fresh live Lighthouse found that the mobile process controls show padded numbers (01–07) while their names used 1–7. Use the same displayed number in each accessible name. No visual, behavior, content or SEO change. Production build, export preservation and existing design/analytics checks repeated.

## 2026-12-12 — Align accessible link names with visible labels

- Remove redundant home-wordmark labels and align hero/project accessible names with their visible text. Preserve the approved design, artwork, motion, all copy, metadata, schemas, routes, forms and analytics.
- Validation: production build/TypeScript, 47 analytics checks, 35 design checks and SEO/analytics/design export checks pass. Strict comparison retains all 177 exported pages with no protected content, metadata, schema, links or assets lost. Local phone/desktop axe checks pass.
- Risk: low; accessible names only. Rollback: revert this task commit and redeploy using the existing workflow.

# 2026-12-09 — Client-intent organic acquisition

## 2026-12-12 — Connect buyer guidance, services and real project evidence

- Rewrite only the existing ERP-vs-spreadsheets and remote-developer-vs-agency guides and their FAQ/checklist supplements. Explain alternatives, scope, ownership, migration, acceptance and support without blanket savings, delivery or timezone claims. Keep titles, URLs, original publication dates and image sources.
- Add a small server-rendered BuyerResources nav to those guides and the matching ERP, dashboard, full-stack and freelance service pages. It links the existing guide, relevant service, recorded case study and contact route; other page templates render identically.
- Update actual article modification dates and the ERP service sitemap date. Blog-index structured data and existing related cards propagate only those revised dates/excerpts.
- Record GA4 account read-back in the existing measurement runbook: correct stream and four named key events present with ONCE_PER_EVENT counting. No account setting or Anas tracking source changed.
- Files: data/site.ts and data/blogSeo.ts (two guides); components/seo/BuyerResources.tsx (existing-URL navigation); app/blog/[slug]/page.tsx and components/seo/SeoServicePageView.tsx (exact slug scoping); app/sitemap.ts (real revision date); docs/analytics-measurement-runbook.txt (verified account evidence).
- Risk: medium, indexed editorial content and shared server components. Preserve all 177 HTML pages, 114 sitemap URLs, existing link destinations, canonical/indexing rules, unrelated data entries, images, motion, forms, tracking, dependencies and hosting configuration.
- Validation: production build/TypeScript, 47 analytics checks, 35 design checks, SEO/analytics/design export checks and scoped all-page comparison pass. Two guide FAQs match visible data exactly. All 24 phone/desktop/theme cases pass. Test transports were mocked or blocked; no real enquiry or analytics event sent.
- Rollback: revert this focused task commit and deploy through the unchanged workflow. Private audience extracts remain outside public source; no ranking, CPC, traffic or lead guarantee.

## 2026-12-12 — Focus existing Dubai services on client projects

- Shorten repeated intros on dashboard, full-stack, freelance and WordPress pages; separate project buying from recruitment language and qualify dashboard data freshness.
- Surface existing service and quote-guide links on Home/Services and near the start of the existing cost guide. Preserve images, motion, metadata on the recently revised pages, URL inventory and canonical/indexing rules.
- Add the focused full-stack title/description and service-selection guide; visible FAQs and their schema share the same source. Update modification dates only for edited pages.
- Informed by existing-site Search Console query/page signals; no verified market-wide volume, CPC, ranking or lead guarantee. No tracking or real enquiry actions.
- Validation: production build, TypeScript, 47 tracking checks, 35 design checks and full export crawl pass. All 177 HTML pages and 114 sitemap URLs retained; 28 focused phone/desktop/theme cases pass. Four service intros reduced from 123–179 words to 77–83 words.
- Rollback: revert this task commit and run the unchanged static deployment workflow.

- Strengthened nine canonical hiring/platform/market pages with commercial-intent titles, visible project-selection copy, useful decision guides and source-matched FAQs. Search volume/CPC remain unverified because Ahrefs plan access is unavailable.
- Used recent main-site Search Console query signals to refine dashboard/freelance hiring coverage and the existing Dubai website-development cost guide; preserved its labelled illustrative pricing and added a scoped-quote next step.
- Added one substantive Pakistan remote-development page with honest Dubai location, relevant project options, quote inputs and handover guidance. Added visible market links on home/services and updated sitemap dates for changed pages only.
- Preserved the approved artwork, typography/motion behavior, existing redirects/noindex consolidation, unrelated content, forms, tracking and backend/configuration. No ranking or lead-volume guarantee, fake local office or mass city-page generation.

# 2026-12-09 — Readability tokens and controlled artwork motion

- Centralized active small typography, fluid body/headline scales, spacing and motion timing in shared CSS variables; increased small labels and supporting copy while preserving content and hierarchy.
- Added gentle transform-only float and pointer depth to the three approved artwork images, with persisted pause/play controls, offscreen/page-hidden suspension, reduced-motion and no-JavaScript fallbacks. Image binaries remain unchanged.
- Updated compact navigation and preview wrapping for larger readable labels. Preserved native scroll, project interactions, SEO/schema, form/tracking contracts and backend/configuration.

# 2026-12-09 — Homepage material and depth pass

- Extended the approved hero's sapphire-glass and satin-silver direction with two distinct transparent ImageGen illustrations for services and the closing invitation, delivered as lazy responsive WebP.
- Scoped tactile preview framing, dimensional real project images, authentic portrait framing, raised process nodes, reviews and journal covers to the homepage. Retained native touch/keyboard interactions and reduced-motion behavior.
- Added an optional artwork flag to the shared CTA; other pages retain their existing content and layout. Preserved SEO/schema, real project evidence, all copy, forms, tracking, routes, backend and hosting configuration.

# 2026-12-09 — Custom hero artwork refinement

- Replaced the homepage's stacked screenshot deck and rectangular grid backing with one custom ImageGen sapphire-glass/silver concept artwork on a transparent background.
- Added responsive alpha WebP assets, native desktop parallax and reduced-motion support. Preserved the real case-study links and product screenshots in the work sections; the hero artwork is labelled as a concept.
- Follow-up live timing fix: render the artwork immediately while retaining its transform entrance and native scroll motion, avoiding the initial opacity animation's LCP delay.
- Kept all existing H1/introductory copy, SEO/schema, forms, analytics, routes, backend and hosting configuration.

# CHANGELOG_AI.md — AI-Assisted Changes Log

Read this before every task to understand what was recently changed and why.

---

## 2026-12-09 — Load assistant conversation code on intent

**Authorization/problem:** Owner explicitly approved publishing the verified design. Release891a06d is live with successful CI and174-route verification. Production slow-network lab still exceeds the LCP target; the closed assistant loads noncritical conversation/motion code during startup.

**Change/risk:** Keep the same immediate launcher and import the full assistant on pointer/focus/click intent. Scope MotionConfig to the lazy assistant; main-page nativeCSS motion remains unchanged. Preserve local replies, user-triggered WhatsApp handoff/privacy and enquiry handlers. First click opens the assistant directly. Add focus-timeout cleanup, Escape/close focus restoration, conversation/input names and an explicit refresh/contact fallback for a failed deferred download. A small subtitle palette fix keeps resting contrast readable. All metadata, indexed content, URLs, redirects, forms/backend, tracking IDs and dependencies are unchanged.

**Evidence:** Typecheck/build,47 analytics and35 navigation/theme checks pass. Exact176-page preservation passes with all28 protected source contracts unchanged.13 focused browser checks cover first click, both sizes, local replies/private handoff, focus, reduced motion and failed-download recovery. Open-panel accessibility passes in both themes. Measured pre-interaction decodedJS778309→646666 bytes (~17%less); this is a decoded-payload comparison, not a timing/field-score claim. Actual before/after public performance is retained in the release evidence. No test message/email/analytics event was sent.

**Rollback:** Revert this focused follow-up to return to release891a06d; the release/visual-story-2026-12-09 reference retains that version. The original production backup remains backup/pre-visual-story-2026-12-09 at1a75f0d. Preserve concurrent changes when updating main.

---

## 2026-12-09 — Image-led visual storytelling revision

**Authorization:** Owner reviewed the first preview and explicitly asked to continue because it felt too text-heavy/static for the reference-led experience. Preserve preview commit `4e66000` and its static export; this revision is isolated on `design/visual-storytelling-2026-12-09`. No production deployment was performed.

**Changes/risk:** Real published-product and public portfolio interfaces lead the hero, with responsive screenshots, natural scroll-linked layer motion and keyboard focus handling. Keep the exact H1/intro and real owner identity. Move secondary project solution/stack, usage notes, background, article excerpts and service directory into labelled native disclosures; all original meaningful copy/links remain server rendered. Use a user-controlled native review rail with all six original reviews and no autoplay. Add contextual real portfolio evidence to shared page heroes, retaining their original scope text in native disclosures. Process retains all seven exact steps and gains a connected desktop route plus compact sticky mobile progress with44px controls. Existing reduced-motion and no-JS readability remain. Original image assets are unchanged; new resized WebP derivatives reduce hero transfer size. Background illustration links avoid speculative case-study downloads. Broad shared-hero impact is covered by all-page preservation and page-family QA.

**Validation:** Typecheck/static build, 47 analytics and35 theme/navigation checks, exact176-page/113-sitemap preservation and28 protected source contracts pass. Browser evidence:64 responsive checks,48 automated accessibility scans,19 interaction checks,12 layered-hero motion/readability checks,12 process tests and21 service-evidence tests. Six SSR variants preserve original copy. Local mocks sent no production enquiry/email/analytics event. Measured default-state text is approximately40% lower while full content remains available. Fixed-method lab performance and actual browser walkthrough are in the updated review package; no production Lighthouse/field INP, award or conversion claim is made.

**Rollback:** Revert this focused revision to return to `4e66000`; revert both isolated design commits to return to observed live base `1a75f0d`. Before any later release, recheck concurrent live-branch changes, rerun preservation on that head, retain the previous export and use the existing deployment flow. Backend, redirect configuration, analytics and form-handler source remain untouched.

---

## 2026-12-09 — Unified editorial portfolio and purposeful motion preview

**Authorization/baseline:** Owner explicitly requested a complete, reference-led UI redesign with separate creative, frontend/motion and SEO reviewers. Implementation is isolated on `design/unified-motion-2026-12-09`, based on the latest live `1a75f0d21f3c39a42540b7c89167ea446cc514a7`, including the CAPTCHA and conversion/privacy fixes. The eight-part implementation plan and evidence are retained in the task workspace. This is a reviewable preview; production has not been updated.

**Changes/risk:** Original full-width typographic hero, real portrait and SVG signature; work-first homepage with genuine PackSlip screenshot tabs, ERP/dashboard/CRM presentation, editorial services, ink process chapter, native FAQ/scope disclosures and source-linked reviews. Shared tokens, typography, navigation and reusable heroes cover all page families; case studies use real screenshot frames with separate readable titles; resume tools use descriptions instead of unsupported scores. Recruiter CV and contact form actions appear earlier on mobile. Arabic gets a matching open hierarchy. Native dialog handles menu focus/Escape; native scrolling remains in control. Transform-only optional entrances, bounded desktop parallax and scroll-linked progress disable for reduced motion; touch avoids parallax. Broad visual blast radius is mitigated by isolated preview and route-family/viewport QA. No new dependency or generated product interface.

**Preservation/validation:** Typecheck/static build pass (176 HTML pages). Exact before/after export comparison preserves titles, H1s, metadata, canonicals, schema, 113 sitemap URLs, meaningful copy and href destinations; all 28 protected source contracts unchanged. Existing 47 analytics and 35 theme/navigation checks pass. Browser evidence includes 64 responsive route/size checks, 48 automated accessibility scans, 16 local-mocked interaction checks and 15 actual motion/reduced-motion/no-JS checks. Independent creative review caught and verified fixes for tablet overlap, entrance text collision, mobile footer controls and contact/CV priority. No real test enquiries or analytics events sent. Performance and bounded viewport screenshots are in the dated review package; no award, ranking, field INP or Lighthouse score is claimed.

**Rollback/release:** Keep production at `1a75f0d` until preview review. Before any later release, recheck the live branch for concurrent work and rerun preservation against the actual head. Revert the focused design commit and rebuild/redeploy the previous static export to roll back a release; backend, redirects, forms and analytics source remain unchanged.

---

## 2026-12-08 — Audit-form CAPTCHA action matches the contact endpoint

**Authorization/problem:** Owner requested completion of analytics tests and necessary fixes. Both forms POST to the same contact endpoint. Its reference controller accepts reCAPTCHA action `contact_form`, but AuditForm requested `website_audit`; a local controller test with in-memory mail reproduced the rejection. The contact form already uses `contact_form`.

**Change/risk:** Align AuditForm's reCAPTCHA action with the existing endpoint. Preserve its distinct `form_name=website_audit` analytics label, source, payload, honeypot, score verification, rate limits and success-only lead tracking. Add action checking to the existing regression harness so the mismatch fails before a future deployment. Low, scoped form-behaviour risk; no backend, SEO, layout, tracking-ID or dependency changes. This changelog records the contract fix; account extracts remain private.

**Validation/rollback:** The new regression failed against the previous AuditForm and passes after the action change. Run analytics regression, typecheck, production build and export checks before deployment. Browser success/failure tests use intercepted form transport; local backend tests use memory mail, so no fabricated enquiries or production emails are sent. Revert this focused commit and deploy the revert to roll back. Production SMTP delivery is not established by these safe tests.

---

## 2026-12-08 — Shared editorial redesign across the public site

**Authorization:** User clarified that the earlier homepage work was not a full redesign and requested a distinct sitewide design plus completion of pending analytics. Eight-part plan presented; implementation and live deployment explicitly requested. Baseline `a96150014d8e4ee916e775ea9b40d09bb838a07a`.

**Scope:** New ivory/navy/blue shared design, wordmark/navigation/footer, default light mode with stored dark preference preserved, corrected theme hydration/storage race, editorial home composition with real portrait/project images, service/work/blog cards, page heroes with scoped project briefs, process and CTA layouts. Removed grid/cursor/card-tilt/smooth-scroll/hidden-reveal effects; tracking lifecycle retained in Providers. Mobile contact form now precedes secondary cards; WhatsApp shortcut available on mobile. Specific service CTA moves into the shared hero to avoid duplicates. Arabic nested main landmark corrected without copy/schema changes. Source content, project terms, form security, analytics IDs, attribution, routes, canonicals, robots and sitemap preserved. No dependencies or new bitmap assets.

**Validation:** Typecheck/build and 45 analytics regression checks pass. 35 theme/navigation/palette tests cover saved/default/blocked-storage preferences, toggle state, mobile open/close/Escape and color contrast. Export checks compare 176 pages against pre-change fingerprints: titles, descriptions, robots, canonicals, JSON-LD and H1 counts identical; all receive the new shared design. All 113 sitemap URLs retained. User explicitly authorized Chrome launch from terminal; isolated temporary headless Chrome profiles rendered desktop/mobile/light/dark and representative service/contact/work/blog/about previews with sandbox enabled. Visual QA found and corrected duplicate service CTAs and mobile form order. Preview rendering does not initialize production analytics.

**Pending account access:** Signed-in Chrome profile launch succeeded and an existing session accepted the Analytics URL, but CUA continues reporting chat-wide local browser access unavailable. Reporting connector has no GA4 Admin writes. Key-event flags, automatic-event redaction and signed-in DebugView/GSC UI checks remain unverified; no false completion or test enquiries sent.

**Rollback:** Revert the focused redesign commit and deploy the revert. Detailed before/after SEO fingerprints and genuine Chrome preview screenshots are retained locally in workspace audit-reports. No rank or conversion uplift is claimed from visual changes; compare real post-release cohorts separately.

---

## 2026-12-08 — Conversion tracking and performance audit

**Authorization:** User requested GA4/GSC audit, separate success/WhatsApp/CV/PackSlip conversion events, duplicate/PII safeguards and pre/post performance evidence. Eight-part plan presented. Baseline `9878633ff5de3d611889d2c9e51f08b8b5094056`.

**Changes:** Preserve `generate_lead` with fixed form_name, require strict server acknowledgement and deduplicate response processing; synchronous in-flight guards protect both forms. One delegated listener pair emits `whatsapp_click`, `cv_download`, `packslip_app_store_click`; email/phone contact_click remains. Explicit GA4 routing and fixed allowlisted labels avoid Ads duplication and user-input parameters. Automatic campaign/click-ID attribution remains unchanged; custom event context strips query/fragment and referrer paths. Production-host guard excludes local previews from initialization. Assistant brief removed from DOM href while preserving user-chosen WhatsApp handoff. Form action is the existing POST endpoint. Existing analytics IDs, spam protection, metadata/schema, URLs, redirects and indexing policy retained. CI now runs tracking and export checks; no dependencies added.

**Evidence:** Authenticated reporting extracts and the dated pre/post audit are retained locally in the workspace audit-reports folder. The initial short-window comparison does not establish engagement or qualified-enquiry uplift. Public live/build sitemap sets both contain 113 URLs, unchanged; sampled key pages return 200/self-canonical. Event semantics and operational verification are documented in docs/analytics-measurement-runbook.txt.

**Verification/limits:** 45 regression checks passed with mocked transport; typecheck/build/SEO export passed. Browser access unavailable in this chat despite the owner's logged-in profile; reporting connector offers no GA4 writes. Key-event Admin configuration, enhanced measurement/redaction audit, GSC UI inspection and live DebugView/network verification remain explicit follow-ups. No fake production lead, email, purchase, goal import or account setting change made. Revert the tracking release and attribution follow-up commits and redeploy to roll back.

---

## 2026-12-04 — Evidence-first homepage design

**Authorization:** User requested professional UI, stronger client trust and an agent review. Eight-part plan presented; existing authorization covers implementation/deployment. Baseline `af541d52e645e1c38d112114786efaa345b00e71`. Independent read-only agent review completed.

**Scope:** Homepage hero now uses a restrained split layout, owner identity, two clear enquiry/work links, and an existing ERP screenshot explicitly labelled demo data. Removed homepage background video and repeated counters/marquee. Trust strip links to verifiable background, case studies and source-linked reviews. Homepage project cards use each matching case study’s existing first screenshot. Neutral buyer checklist replaces unsupported agency/Fiverr comparisons. Clarified scope-change and support wording and removed vague legal-protection assurance. No new assets, packages, scripts, schema, URLs or contact-form changes.

**Validation/rollback:** Typecheck, production build and SEO export checks passed (171 HTML pages / 108 sitemap URLs). Desktop and 375px mobile dark/light layouts verified; no horizontal overflow, both hero images loaded, no video element, and primary CTA reaches the existing contact form. Revert the focused release commit and redeploy to roll back. Static hero avoids hydration/animation hiding of the headline and avoids video downloads; no field CWV or conversion improvement is claimed.

---

## 2026-12-04 — Accurate public identity and selected-review labels

**Authorization/scope:** User authorized remaining necessary SEO fixes; eight-part plan presented. Corrected Fiverr sameAs to the matching anasjutt244 profile; removed confirmed 404 Stack Overflow and unverified Upwork identity links. Removed unsupported award statements and degree/certification markup that described skills without identifying an issued credential from Person schema. Clearly labelled 4.9 as the average of six selected reviews, preserved all individual ratings and quotes, and added visible review-source/profile links. Corrected unsupported review-country description. No new aggregate review schema, external messages, or dependencies.

**Validation/rollback:** Production typecheck, build and SEO export validation passed: 171 HTML files, 108 sitemap URLs. Revert this focused commit to roll back. Exact keyword volume still requires an authenticated research data connection; plugin suggestions alone do not establish access.

---

## 2026-12-04 — Commercial software hub and visible answer blocks

**Authorization:** User requested broader competitive commercial keywords, full SEO/AEO implementation and software-provider visibility. Eight-part plan presented. Baseline `150c8bf981bc85c55877ed423b1a69784bbbe206`.

**Scope:** Added a substantive custom-software service hub covering applications, ERP/CRM, portals, dashboards and integrations; buyer FAQs, build-vs-buy comparison, project evidence and direct enquiry. Added concise visible answers on seven relevant pages. Homepage and specialist/market links now expose the hub. Canonical sitemap and revision dates updated; retired routes and existing indexing policy preserved.

**Evidence/limits:** Current commercial SERP research informs buyer expectations; exact market search volumes and difficulty are not available. Google's AI-search guidance supports normal useful indexed content, not special AI schema. No top-agency claim, invented results/reviews, extra offices, team size or guaranteed rankings added. Accurate existing service/FAQ/breadcrumb schema remains tied to visible content. Shared template changes are optional content blocks; no new JS, packages, external scripts or contact-security changes.

**Validation/rollback:** Typecheck and production build passed; extended export tests passed for 171 HTML files / 108 sitemap URLs. All seven answer blocks verified. Responsive table overflow found and corrected before release; desktop/mobile layout and contact navigation checked. Live verification follows deployment. Roll back by reverting the release commit and deploying the revert. Commercial keyword mapping and evidence distinctions are in `docs/commercial-seo-aeo-2026-12-04.txt`.

---

## 2026-12-04 — International solution-led SEO and content

**Authorization/scope:** User explicitly requested deeper implementation for UAE, UK and Canada, professional problem-solving copy, research/content prompts and sitemap updates. Eight-part plan presented before edits. Baseline `18383ab9754543668b91d3844ac4d7c0a4089911`.

**Evidence:** GSC 2 September–1 December: Canada 879 impressions / 1 click; UK 284 / 1 click. Canadian Shopify terms include positions 12.5 and 18.1 with small samples; UK Laravel developer terms remain around 51–61. Domain property includes subdomains and historical retired URLs. UK government, Statistics Canada and prior UAE primary research inform use cases, not market search-volume claims.

**Change:** Added substantive AI-built website repair/completion and AI assistant integration offers. Rewrote existing UAE, UK and Canada hubs around practical deliverables, honest remote engagement, ownership and real project links. Removed unsupported market-hub claims about local presence, guaranteed compliance, entity documentation, market prices and universal availability from their rendered copy. Homepage metadata/hero and shared discovery section now introduce international solutions. Added explicit service-area/hero-point overrides in the existing template, targeted headings, canonical sitemap entries/dates and contextual links. Preserved existing redirects/noindex policy and sister-brand links.

**Maintainability/testing:** New content modules provide typed solution definitions and explicit market overrides; old city variants are not republished. Reusable research, authoring, audit and measurement prompts are in `docs/international-seo-strategy-and-prompts.txt`. Export validation now checks unique titles/descriptions, international service areas and discovery links; GitHub runs it before deployment. Existing form endpoint, spam guards, analytics behavior, dependencies, styles and animations are unchanged. Root layout change is metadata only; hero image priority preserved.

**Risk/rollback:** Shared metadata/template changes affect exported pages; content changes may alter relevance after recrawl. No ranking, lead or search-volume guarantees. Revert the release commit and deploy the revert to restore the prior release. Typecheck and final production build passed; export validation passed for 170 HTML files / 107 sitemap URLs. Desktop/mobile preview and solution-to-contact navigation verified. Live release checks follow deployment; do not claim Google rankings from build checks.

---

## 2026-12-04 — UAE automation discovery, crawl signals and enquiry measurement

**Authorization:** User requested implementation after reviewing the SEO audit and asked to complete UAE automation positioning and Git work. Baseline `65a917524bafaf862dabb81afa87762a1cff77f2`. Eight-part plan presented before edits; no new packages.

**Evidence:** Search Console Web, 2 September–1 December 2026: domain property 23 clicks / 6.01K impressions; UAE 9 clicks / 3,032 impressions, average position 42.5. Domain figures include subdomains. UAE examples: freelance web developer Dubai 192 impressions / position 35.6; dashboard development UAE 80 / 22.1; PHP & Laravel development Dubai 66 / 16.7. These are site impressions, not market keyword volumes. Live baseline crawl: all 104 sitemap URLs 200, unique titles/canonicals. ProfilePage error on resume confirmed in GSC and code.

**Technical fixes:** Restricted hreflang to reciprocal English/Arabic homepages; child pages explicitly clear inherited alternates. ProfilePage helper now describes the existing Person as mainEntity. One generated robots policy replaces conflicting wildcard/specific groups and the duplicate public file; thank-you remains noindex but can be fetched. Image sitemap page URLs use canonical trailing slashes. Unsupported shared lastModified dates removed; dates recorded only for visibly revised pages.

**Content and conversion:** One substantive `/ai-automation-dubai/` service page covers CRM routing, approved WhatsApp workflows, document handling, reporting, industry examples, a pilot acceptance process and costs. Proposed examples are distinguished from delivered work; existing ERP/dashboard case studies provide related evidence. PwC UAE CEO survey is linked as adoption context, not search-volume evidence. Homepage/services discovery, related service links, early enquiry CTA and automation project-type option added. Dashboard page gains a concrete operations workflow. Existing templates/style reused with an optional CTA and dedicated automation headings. No mass industry/city pages.

**Measurement:** `generate_lead` fires only after successful contact/audit API acknowledgement; contact clicks use a separate `contact_click` event. Only fixed form/method labels are sent, no message, email, phone or query-bearing URLs. Analytics errors cannot interrupt contact actions. GA4 key-event designation and actual inbox receipt require account/server verification; neither is claimed by source tests.

**Risk/review:** Shared metadata/crawler changes affect all exported pages. URL slugs, existing redirect/noindex sets, contact endpoint, reCAPTCHA, honeypots, rate limits, CSP and dependencies preserved. No new animation loop or third-party script. New page adds one indexable route; no ranking or lead guarantees. Main push triggers production deployment. Rollback with `git revert <release-commit>` and deploy the revert; never reset unrelated changes.

**Validation:** Typecheck and production export passed (172 generated routes). Desktop and 375 CSS-pixel mobile automation preview inspected; final export/schema/link/analytics checks recorded in release evidence. Existing repeated site entities across separate JSON-LD blocks were observed; this release does not introduce a new global schema architecture.

---

## 2026-10-13 — AdSense content-quality remediation

**Authorization:** User approved the audit's eight-part plan, implementation, GitHub push and automatic production deployment. Work isolated from the original checkout and its pre-existing feed changes.

**Problem and change:** Repeated filler, overlapping geographic articles, unsupported numerical claims and sitewide ad loading weakened the publication. Removed the shared filler; rewrote 15 guides with concrete decision/test procedures and clearly labelled examples; consolidated 49 definitions (37 previously published and 12 future drafts) into relevant guides using permanent redirects. The blog now has 52 published articles. Removed obsolete expanded sections/FAQ claims from revised and retired guides. Publication dates remain original; revision dates reflect this work. Explicit Asia/Dubai display timezone prevents the UTC production runner from displaying the prior calendar day. Updated internal links, metadata and RSS; fixed RSS parsing of quoted property names.

**Trust and navigation:** Visible article bylines and sources; six homepage testimonials displayed once; homepage case-study links point to the matching case study where one exists; about-page keyword directory replaced with useful navigation. Services navigation excludes already deindexed/redirected landing pages. About ProfilePage mainEntity now explicitly describes a Person. Removed self-serving review-snippet markup from testimonials while retaining the authentic visible reviews, and fixed duplicate review anchors/React keys.

**Ads:** Verification uses the official google-adsense-account meta tag and existing authorized ads.txt. Removed the global ad loader, including error/noindex/utility pages. Postbuild now checks every HTML/Flight export for accidental loader reintroduction and ownership-marker presence. Ad placements remain disabled until approval and a deliberate placement/consent review; removing ads does not itself cure low-value content.

**Risk:** High — content consolidation changes URLs and search signals; root layout affects every page; Apache rewrites affect retired URLs. Existing contact backend/security rules remain intact. Google indexing/rankings and AdSense approval are not guaranteed. No fabricated traffic, client results or evidence added.

**Validation:** TypeScript and production export pass (171 generated routes; 167 HTML files; 52 blog posts). Export link/schema/sitemap checks and live deployment checks are recorded in the audit artifacts. Validate final build and redirects before re-review. No package/dependency changes.

**Rollback:** Baseline b4f062d555fcd77bab7afefb34f63508ebe72306. Revert the remediation commit on main and push; the existing deployment workflow rebuilds/restores the prior content. Do not reset or overwrite another contributor's changes.

---

## 2026-07-02

### SEO Audit Fixes — Hero CTA, Trust Row, Review Framing, Canonical Host, Neighborhood 301s, News Sitemap Removal
**Files changed:**
- `components/sections/Hero.tsx` — hero "Download CV" link replaced with "Get a Free Website Audit" → `/free-website-audit`; added trust row under H1 (100+ projects · 4.9★ · replies within 4 hours — all existing claims)
- `components/sections/Testimonials.tsx` — visible "via Fiverr" labels softened to "Verified client review(s)" (quotes untouched)
- `app/testimonials/page.tsx` — "Collected from Fiverr project deliveries" and per-card "via Fiverr" softened to verified-client wording (schema `platform` field untouched)
- `app/ar/page.tsx` — Arabic review card "· Fiverr" label → "· مراجعة موثّقة"
- `public/.htaccess` — 301 www.anastanveer.com → anastanveer.com; 301 seven thin Dubai neighborhood pages (al-furjan, jlt, marina, deira, business-bay, downtown-dubai, al-rashidiya) → /web-developer-dubai/
- `app/sitemap-news.xml/route.ts` — DELETED (news sitemap inappropriate for a portfolio blog)
- `app/robots.ts`, `app/layout.tsx`, `scripts/indexnow-submit.mjs` — removed sitemap-news.xml references

**Not changed (verified already correct):** meta author is "Anas Tanveer" on all pages; "Steve Barlow" appears only as a Review schema author (client reviewer — correct); homepage JSON-LD already contains Person + ProfessionalService + WebSite with correct attribution.
**Why:** Professional SEO audit implementation (conversion + canonicalization + structured-data verification).
**Risk level:** High (layout.tsx one-line link removal, .htaccess, sitemap route removal)
**Build result:** 156 pages ✅ TypeScript ✅ (was 157 — news sitemap route removed intentionally)
**Rollback:** `git checkout 29000d3 -- <file>` per file, or `git stash` (changes uncommitted)

---

## 2026-06-04

### Workspace Setup — AI Engineering Docs Created
**Files created:**
- `CLAUDE.md` — AI rules and constraints
- `PROJECT_RULES.md` — protected systems and schema rules
- `AI_WORKFLOW.md` — step-by-step engineering process
- `TASK_TEMPLATE.md` — task planning structure
- `TESTING_CHECKLIST.md` — post-task verification
- `ROLLBACK_PLAN.md` — how to undo any change
- `CHANGELOG_AI.md` — this file

**Why:** Establish a safe, repeatable AI-assisted engineering process for the portfolio site.
**App code changed:** None
**Build result:** Not required (docs only)

---

## 2026-06-03

### SEO Performance — Mobile CWV + Review Schema + Blog Content
**Files changed:**
- `components/animations/CursorGlow.tsx` — added `(pointer: coarse)` guard, skips RAF on touch devices
- `components/layout/Providers.tsx` — added `(pointer: coarse)` guard, disables Lenis on mobile
- `components/animations/Reveal.tsx` — removed `y: 28` shift, now opacity-only fade (CLS fix)
- `lib/seo.ts` — added `worstRating` to `reviewAggregateSchema` inner Rating; added `review[]` arrays and `reviewCount` to UK and Canada LocalBusiness entities
- `data/site.ts` — `updatedAt` for `wordpress-vs-custom-laravel` → `2026-06-03`; readingTime → `8 min read`
- `data/blogSeo.ts` — 4 new `expandedSections` added (performance, concurrency, ecommerce, advantages); 2 new FAQs added; targeting dropped GSC queries

**Why:** GSC showed 30 poor mobile Core Web Vitals pages, 10 invalid review snippets, blog post 99% impression drop
**Build result:** 145 pages ✅ TypeScript ✅

---

## 2026-05-20 (approximate)

### SEO Phase 7 — RSS Feed + News Sitemap + Robots Cleanup
**Files changed:**
- `app/sitemap-news.xml` — news sitemap
- `public/feed.xml` — RSS feed (29 posts)
- `app/robots.ts` — layout cleanup

**Build result:** 145 pages ✅

---

### Advanced SEO Phase 2 — Image Sitemap + Schema + Preconnect
**Files changed:**
- `lib/seo.ts` — ProfilePage schema, preconnect hints, Dublin Core, hreflang
- `app/layout.tsx` — og:locale:alternate, Twitter rich cards, rel=author/me

**Build result:** 145 pages ✅

---

### Review Schema Fix
**Files changed:**
- `lib/seo.ts` — `reviewedItem` → `itemReviewed`, dates added, `worstRating` added

**Build result:** 145 pages ✅

---

### Mobile CWV Fix — Phase 1
**Files changed:**
- `app/page.tsx` — hero image LCP optimization
- `app/globals.css` — mobile animation adjustments

**Build result:** 145 pages ✅

---

### Business-system pages: e-invoicing, Shopify apps, WhatsApp, real-estate CRM (2026-12-08)
**Authorisation:** owner asked for automation, CRM, ERP, invoicing and integration content to be added and to do it without further sign-off.
**Files changed:**
- `data/business-systems.ts` — new: four service entries, their depth sections and quick answers, plus depth for the CRM and ERP pages, written from projects that exist
- `data/seo-pages.ts`, `data/service-depth.ts`, `data/quick-answers.ts` — wire the new file in
- `app/{e-invoicing-software-uae,shopify-app-development,whatsapp-automation-dubai,real-estate-crm-dubai}/page.tsx` — new routes
- `app/services/page.tsx`, `app/page.tsx` — links to the new pages and to the ERP and CRM pages
- `lib/service-headings.ts` — section headings for the four pages

**Not claimed:** e-invoicing network submission (no provider connected yet) and a finished real-estate invoicing product; both are described as services to scope. No client names or results figures.
**Build result:** typecheck clean, 175 HTML pages, 112 sitemap URLs, `scripts/verify-seo-export.py` passed.
**Rollback:** `git revert` this commit.

## 2026-12-08 — Blog posts link to their own service page

- `app/blog/[slug]/page.tsx`: added `serviceBySlug`, checked before the tag map, so
  the e-invoicing, ERP/CRM audit, Shopify vs WooCommerce and dashboard posts link to
  `/e-invoicing-software-uae`, `/erp-development-uae`, `/shopify-app-development` and
  `/dashboard-development-dubai`. Search Console (7 Sep - 6 Dec 2026) showed the
  e-invoicing post was the only post earning clicks and did not link to the new page.
- Build: typecheck clean, 112 sitemap URLs, `verify-seo-export.py` passed.

## 2026-12-08 — Audit fixes and clearer business-system service targeting

- Page JSON-LD now references global entities emitted once by the layout. The blog index retains its single richer Blog definition.
- Resolve 23 indexable title-length exceptions with authored titles; four business-system H1s now start with their service and market intent. Existing URL paths are preserved.
- Replace the large left WhatsApp overlay with an accessible right-edge icon above the assistant so the Shopify enquiry CTA remains available.
- Canonicalise HTTP/www together in .htaccess. Hosting-level HTTPS redirects still require separate live verification.
- Extend export checks to enforce title/description limits and detect duplicate IDs across separate JSON-LD script blocks.
- Validation: typecheck and build passed; 176 HTML pages and 113 sitemap URLs passed export verification after integration with the concurrent PackSlip update. Local mobile/desktop render and CTA hit-test checks are recorded in the audit workspace.
- Risk: shared metadata/schema; no root-layout, routing, auth, contact backend, package or tracking changes.
- Keyword metrics: Ahrefs access returned Insufficient plan; candidates are based on service relevance and public intent, not invented CPC estimates.
- Rollback: git revert this commit and redeploy.

- Integration: retains e134e17 (published PackSlip Free Core / AI Pro copy and project assets) without conflict.

- Final full-crawl follow-up: derive the Arabic FAQ schema from the five visible FAQ entries; remove the unsupported sixth question and answer-copy drift.

### 2026-12-15 — Connect verified product and project evidence to buyer journeys
- **Type**: Content and portfolio navigation.
- **Scope**: Register the FreightMargin internal prototype, link 18 existing ARS project cases and live sites, connect relevant dashboard/automation pages, and align portfolio catalogue schema and dates. Preserve all existing entries and URLs.
- **Risk**: Content is reversible; no auth, contact delivery, tracking or payment changes. No new package.
- **Validation**: Production build, typecheck, SEO/analytics/design export checks and 177-page metadata/tracking preservation; mobile/desktop browser review recorded in the local audit.
- **Limits**: Public demo records are synthetic; no live AI-model calls or uploads. No new client results or ranking guarantees claimed.
