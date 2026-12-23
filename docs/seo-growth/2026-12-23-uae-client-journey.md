# UAE client journey — reviewed release

## Understanding and authorization
Owner asked to implement the researched UAE client strategy and clarify the UK company/UAE contact arrangement, with standing permission to publish tested releases. This change sharpens existing destinations and project scoping; it creates no new keyword pages or traffic/ranking promises.

## Risk analysis
Content and internal-link changes are reversible. Main risk is mobile layout or ambiguous scope language. The old UK Call.com number has an expiry notice dated 19 November 2026; current account status is not established, so it must not be reinstated as a working call/SMS/WhatsApp contact by this release.

## Impact
Homepage and contact copy, their actual sitemap modification dates, and the two ARS entity contact fields described below. Existing titles, descriptions, schema identifiers and all other schema fields, URLs, form handling, consent, analytics, packages, images, hero preload and global layouts are preserved. No new JavaScript or package, user-input processing, third-party service or live outbound communication.

## Files
- app/page.tsx: three business-problem entry cards using existing service/demo destinations.
- app/contact/page.tsx: enquiry-to-proposal steps and replace the unverified four-hour response promise with scope clarity. Hiring/CV and project enquiry paths remain separate.
- app/sitemap.ts: update only the homepage and contact dates for this real revision.
- lib/seo.ts: align only the ARS entity telephone/email with the owner-confirmed primary contact; full shared-schema validation is required.
- This note: record release scope and limits.

## Implementation
Use static HTML and existing Tailwind/link patterns. Each offer explains the first milestone. Keep existing prices and identify third-party costs separately; no invented low-price or delivery promise. Keep passwords and customer records out of initial enquiries.

## Validation
Run production build, TypeScript and existing SEO/analytics/design/reCAPTCHA checks. Test dark/light mobile and desktop, keyboard service links, existing project fields and hiring journey, no horizontal overflow and no-JavaScript content. Compare live title/description/canonical/robots/schema/security baselines after deployment. Report exact executed results separately in the workspace release record.

## Rollback
Private hosting backup before publication; revert this commit and rebuild/redeploy if needed. Preserve server-only backend and certificate directories. Do not run indexing notifications as part of this release.

## Senior review / measurement
The changes are a conversion hypothesis: specific entry points and scoping expectations may improve relevant project enquiries. Judge received qualified needs, scoped calls, proposals and paid work separately from clicks. No testimonial, revenue or ranking gain is inferred. Relevant partner outreach and published walkthroughs require separately reviewed assets and recipients; this commit does not publish those communications.

## Shared contact follow-up
Final independent verification found the old UK number in the ARS entity emitted by lib/seo.ts on Anas pages. Update only that entity's telephone to the owner-confirmed primary UAE number and its email to info@arsdeveloper.co.uk. Preserve entity identifiers, other schema values, visible personal contact details and metadata. This affects shared JSON-LD, so rebuild and validate the complete export; compare baseline graphs allowing precisely these two ARS contact-field corrections.
