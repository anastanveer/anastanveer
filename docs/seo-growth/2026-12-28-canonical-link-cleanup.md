# Canonical internal-link cleanup — 28 December 2026

The pricing estimator linked through the no-slash contact alias. Five existing related-page links used the retired UK landing-page URL and reached the existing UK planning guide through a redirect. Link directly to the same verified destinations.

Change only CostEstimator.tsx, the Laravel UK entry's related link in seo-pages.ts, and the four affected blogSeo.ts links. Preserve anchor text, visible content, metadata, structured data, URL policy, historical redirects, forms, consent and tracking. No sitemap freshness bump for this minor href cleanup.

Baseline and revised production exports were compared across 178 HTML pages: exactly six hrefs on six pages changed; all titles, meta tags, canonicals, H1 counts, JSON-LD, visible text and sitemap XML stayed identical. Production build, TypeScript and existing SEO, analytics/privacy, reCAPTCHA bootstrap and design checks were executed. The reCAPTCHA check uses mocks, with no real CAPTCHA submission.

Publication uses the existing Anas deployment workflow with IndexNow skipped. A separately verified private hosting export snapshot precedes publication; backend files are excluded from that archive and protected from deployment. Verify the six public links, their direct HTTP 200 destinations and mobile/desktop navigation after publication. Retain the source parent and private pre-release archive for recovery.
