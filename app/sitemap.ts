import type { MetadataRoute } from "next";
import { blogs, caseStudies } from "@/data/site";
import { seoServicePages } from "@/data/seo-pages";
import { isPublished, publishDate } from "@/lib/publishing";
import { routes } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

// Dates only for pages whose visible content was revised in this release.
// Unknown modification dates are omitted rather than assigning false freshness.
const pageUpdates: Record<string, string> = {
  "/custom-software-development": "2026-12-04",
  "/laravel-developer-dubai": "2026-12-09",
  "/erp-development-uae": "2026-12-12",
  "/crm-development-dubai": "2026-12-04",
  "/fix-ai-generated-website": "2026-12-04",
  "/ai-chatbot-integration": "2026-12-04",
  "/web-developer-london": "2026-12-09",
  "/web-developer-canada": "2026-12-21",
  "/laravel-developer-uk": "2026-12-21",
  "/web-developer-uae": "2026-12-09",
  "/": "2026-12-15",
  "/services": "2026-12-12",
  "/ai-automation-dubai": "2026-12-15",
  "/dashboard-development-dubai": "2026-12-21",
  "/work": "2026-12-15",
  "/portfolio": "2026-12-15",
  "/case-studies": "2026-12-15",
  "/fullstack-developer-dubai": "2026-12-21",
  "/wordpress-developer-dubai": "2026-12-21",
  "/shopify-developer-dubai": "2026-12-09",
  "/hire-laravel-developer": "2026-12-09",
  "/web-developer-pakistan": "2026-12-09",
  "/freelance-web-developer-dubai": "2026-12-12",
  "/contact": "2026-12-20",
  "/resume": "2026-12-20",
};

function canonicalSitemapUrl(path: string) {
  if (path === "/" || path.includes(".")) return absoluteUrl(path);
  return `${absoluteUrl(path)}/`;
}

// Images per core page path
const corePageImages: Record<string, string[]> = {
  "/": ["/images/anas-premium-hero.webp", "/images/services-architecture-760.webp", "/images/projects-suite-760.webp"],
  "/about": ["/images/about-resume-brand.webp", "/images/anas-resume.webp"],
  "/services": ["/images/services-architecture-760.webp"],
  "/portfolio": ["/images/projects-suite-760.webp"],
  "/work": ["/images/projects-suite-760.webp"],
  "/contact": ["/images/contact-pricing.webp"],
  "/pricing": ["/images/contact-pricing.webp"],
  "/resume": ["/images/anas-resume.webp"]
};

// Build service page image lookup (slug → image) to avoid duplicates in routes.map
const serviceImageByPath: Record<string, string> = Object.fromEntries(
  seoServicePages.map((p) => [`/${p.slug}`, p.image])
);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Core routes + all service/location pages (via lib/seo routes array)
    ...routes.map((route) => {
      const imgs = corePageImages[route.path]
        ? corePageImages[route.path].map(absoluteUrl)
        : serviceImageByPath[route.path]
        ? [absoluteUrl(serviceImageByPath[route.path])]
        : undefined;
      return {
        url: canonicalSitemapUrl(route.path),
        ...(pageUpdates[route.path] ? { lastModified: publishDate(pageUpdates[route.path]) } : {}),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        ...(imgs ? { images: imgs } : {})
      };
    }),

    // Individual case study pages
    ...caseStudies.map((study) => ({
      url: canonicalSitemapUrl(`/case-studies/${study.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),

    // Blog posts (published only — use actual post dates + featured image)
    ...blogs
      .filter((post) => isPublished(post.publishedAt))
      .map((post) => ({
        url: canonicalSitemapUrl(`/blog/${post.slug}`),
        lastModified: publishDate(post.updatedAt),
        changeFrequency: "monthly" as const,
        priority: 0.72,
        images: [absoluteUrl(post.image)]
      }))
  ];
}
