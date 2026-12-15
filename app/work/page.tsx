import { PackSlipFeature } from "@/components/sections/PackSlipFeature";
import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { jsonLdForPage, pageMetadata, pageTypeSchema } from "@/lib/seo";
import { portfolioProjects } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Web Development Portfolio Dubai | Laravel & Shopify",
  description: "Portfolio of web development projects by Anas Tanveer — Laravel platforms, WordPress sites, Shopify stores, business dashboards, ERP systems, API integrations, and performance fixes for Dubai and global clients.",
  path: "/work",
  extraKeywords: ["Web Developer Portfolio Dubai", "Laravel Projects Dubai", "WordPress Portfolio UAE", "Shopify Developer Portfolio", "Full Stack Portfolio Dubai"]
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={jsonLdForPage("/work")} id="work-json-ld" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", "@id": absoluteUrl("/work/#project-list"), name: "Anas Tanveer portfolio", numberOfItems: portfolioProjects.length, itemListElement: portfolioProjects.map((project, index) => ({ "@type": "ListItem", position: index + 1, url: absoluteUrl(`/work/#${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`), name: project.title })) }} id="work-project-list-json-ld" />
      <JsonLd
        data={pageTypeSchema("CollectionPage", "/work", {
          name: "Work — Web Development Projects by Anas Tanveer Dubai",
          description: "Selected web development projects by Anas Tanveer including Laravel applications, WordPress business sites, Shopify stores, dashboards, ERP and API integrations for Dubai and global clients."
        })}
        id="work-collection-json-ld"
      />
      <section className="section-pad page-start">
        <div className="mx-auto max-w-7xl px-5">
          <PageHero
            eyebrow="Work / Portfolio"
            title="Portfolio Work Built Around Real Problems."
            description="Examples of Laravel platforms, WordPress websites, Shopify systems, dashboards, ecommerce, ERP and SEO-focused work where the goal was business clarity, speed, control and conversion."
            image="/images/projects-suite-760.webp"
            imageAlt="Premium portfolio project suite visual"
            label="Trading tools, dashboards, Shopify features, ERP systems, CMS builds and agency websites."
            points={["Business pain points", "Custom web systems", "Conversion fixes", "SEO-ready delivery"]}
          />
          <nav className="market-links" aria-label="Recent products and delivery portfolio"><span>Explore the work</span><div><a href="/case-studies/freightmargin-freight-document-review-prototype/">FreightMargin: internal prototype</a><a href="/case-studies/packslip-shopify-slips-fulfillment/">PackSlip: published Shopify app</a><a href="https://www.fiverr.com/users/anasjutt244/portfolio/">Freelance delivery portfolio ↗</a></div></nav>
          <div className="mt-12">
            <WorkGrid />
          </div>
        </div>
      </section>
      <PackSlipFeature />
      <CTASection
        title="See a similar problem in your business?"
        text="Send the platform, pain point, and expected outcome. I’ll help you understand the practical path for a Laravel platform, WordPress rebuild, Shopify improvement, dashboard, ERP module, or SEO-ready website."
      />
    </>
  );
}
