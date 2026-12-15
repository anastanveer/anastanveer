import type { Metadata } from "next";
import { caseStudyDepth } from "@/data/case-study-depth";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ClipboardList, Layers3, Target, Lightbulb, Zap } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { CaseStudyCover } from "@/components/ui/CaseStudyCover";
import { JsonLd } from "@/components/seo/JsonLd";
import { caseStudies } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

const serviceLinks: Record<string, { href: string; label: string }[]> = {
  "freightmargin-freight-document-review-prototype": [
    { href: "/dashboard-development-dubai/", label: "Dashboard development UAE" },
    { href: "/ai-automation-dubai/", label: "Document and workflow automation" },
    { href: "/api-integration-services/", label: "API integration services" },
  ],
  "trading-platform-prop-firm-dubai": [
    { href: "/laravel-developer-dubai", label: "Laravel Developer Dubai" },
    { href: "/dashboard-development-dubai", label: "Dashboard Development" },
    { href: "/fullstack-developer-dubai", label: "Full Stack Developer Dubai" },
  ],
  "business-finance-dashboard-analytics": [
    { href: "/dashboard-development-dubai", label: "Dashboard Development Dubai" },
    { href: "/erp-development-uae", label: "ERP Development UAE" },
    { href: "/mysql-developer-dubai", label: "MySQL Developer Dubai" },
  ],
  "shopify-conversion-optimization-size-mapping": [
    { href: "/shopify-developer-dubai", label: "Shopify Developer Dubai" },
    { href: "/ecommerce-developer-dubai", label: "Ecommerce Developer Dubai" },
    { href: "/website-speed-optimization-dubai", label: "Speed Optimization Dubai" },
  ],
  "erp-operations-workflow-system-dubai": [
    { href: "/erp-development-uae", label: "ERP Development UAE" },
    { href: "/crm-development-dubai", label: "CRM Development Dubai" },
    { href: "/laravel-developer-dubai", label: "Laravel Developer Dubai" },
  ],
};

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

const caseStudyMetaTitles: Record<string, string> = {
  "freightmargin-freight-document-review-prototype": "Freight Document Review Prototype | FreightMargin AI",
  "trading-platform-prop-firm-dubai": "Trading Platform & Calculator System | Case Study",
  "shopify-conversion-optimization-size-mapping": "Shopify Size Mapping & Product UX | Case Study",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug);
  if (!study) return pageMetadata({ title: "Case Study | Anas Tanveer", description: "", path: "/case-studies" });

  return pageMetadata({
    title: caseStudyMetaTitles[slug] ?? `${study.title} | Case Study`,
    description: slug === "freightmargin-freight-document-review-prototype" ? "Explore FreightMargin's Python and FastAPI freight-review prototype: connected source evidence, human review and a clearly labelled synthetic demo." : `${study.challenge.slice(0, 155)}`,
    path: `/case-studies/${slug}`,
    image: study.images[0],
  });
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug);
  if (!study) notFound();

  const depth = caseStudyDepth[study.slug] ?? [];
  const index = caseStudies.indexOf(study);
  const prev = index > 0 ? caseStudies[index - 1] : null;
  const next = index < caseStudies.length - 1 ? caseStudies[index + 1] : null;
  const links = serviceLinks[slug] ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Article", "TechArticle"],
    "@id": absoluteUrl(`/case-studies/${slug}#article`),
    headline: study.title,
    description: study.challenge,
    url: absoluteUrl(`/case-studies/${slug}`),
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(study.images[0]),
      width: slug === "freightmargin-freight-document-review-prototype" ? 900 : slug === "packslip-shopify-slips-fulfillment" ? 1319 : 1200,
      height: slug === "freightmargin-freight-document-review-prototype" ? 600 : slug === "packslip-shopify-slips-fulfillment" ? 655 : 630,
      caption: study.title
    },
    thumbnailUrl: absoluteUrl(study.images[0]),
    datePublished: slug === "freightmargin-freight-document-review-prototype" ? "2026-12-15" : slug === "packslip-shopify-slips-fulfillment" ? "2026-12-08" : "2024-09-01",
    dateModified: slug === "freightmargin-freight-document-review-prototype" ? "2026-12-15" : slug === "packslip-shopify-slips-fulfillment" ? "2026-12-08" : "2025-05-22",
    author: { "@id": absoluteUrl("/#person") },
    publisher: { "@id": "https://arsdeveloper.co.uk/#organization" },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/case-studies/${slug}`)
    },
    about: {
      "@type": "Service",
      name: study.title,
      provider: { "@id": absoluteUrl("/#person") },
      description: study.solution,
    },
    result: {
      "@type": "Thing",
      name: study.result
    },
    keywords: study.stack.join(", "),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", ".case-intro"],
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: absoluteUrl("/case-studies") },
      { "@type": "ListItem", position: 3, name: study.title, item: absoluteUrl(`/case-studies/${slug}`) },
    ],
  };


  return (
    <>
      <JsonLd data={jsonLd} id="case-study-json-ld" />
      <JsonLd data={breadcrumbJsonLd} id="case-study-breadcrumb-json-ld" />

      <section className="page-start section-pad unified-case-detail">
        <div className="mx-auto max-w-7xl px-5 unified-case-container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-silver/55 light:text-slate-400">
              <li><Link href="/" className="hover:text-cyan light:hover:text-blue-600">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/case-studies" className="hover:text-cyan light:hover:text-blue-600">Case Studies</Link></li>
              <li aria-hidden="true">/</li>
              <li className="line-clamp-1 text-silver/85 light:text-slate-600">{study.title}</li>
            </ol>
          </nav>

          <CaseStudyCover study={study} index={index} detail />

          {/* Business result */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald/25 bg-emerald/8 px-5 py-4 light:border-emerald-200 light:bg-emerald-50">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald light:text-emerald-600" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald light:text-emerald-700">Business Result</p>
              <p className="mt-1 text-sm font-medium leading-6 text-emerald/90 light:text-emerald-800">{study.result}</p>
            </div>
          </div>

          {/* The brief the work started from. This was already in the data and simply
              was not being rendered — it sets up the four blocks that follow, so it
              runs full width above them rather than becoming a fifth card. */}
          <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.03] p-6 light:border-slate-100 light:bg-slate-50">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400">
                <ClipboardList size={16} />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-silver/50 light:text-slate-500">The Requirement</p>
            </div>
            <p className="text-sm leading-7 text-silver/72 light:text-slate-600">{study.requirement}</p>
          </div>

          {/* 4-block grid */}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 light:border-slate-100 light:bg-slate-50">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-red-400/20 bg-red-400/10 text-red-400">
                  <Target size={16} />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-silver/50 light:text-slate-500">The Challenge</p>
              </div>
              <p className="text-sm leading-7 text-silver/72 light:text-slate-600">{study.challenge}</p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 light:border-slate-100 light:bg-slate-50">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-cyan/20 bg-cyan/10 text-cyan">
                  <Lightbulb size={16} />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-silver/50 light:text-slate-500">The Goal</p>
              </div>
              <p className="text-sm leading-7 text-silver/72 light:text-slate-600">{study.goal}</p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 light:border-slate-100 light:bg-slate-50">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-violet/20 bg-violet/10 text-violet">
                  <Layers3 size={16} />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-silver/50 light:text-slate-500">Strategy</p>
              </div>
              <p className="text-sm leading-7 text-silver/72 light:text-slate-600">{study.strategy}</p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 light:border-slate-100 light:bg-slate-50">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-emerald/20 bg-emerald/10 text-emerald">
                  <Zap size={16} />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-silver/50 light:text-slate-500">Solution</p>
              </div>
              <p className="text-sm leading-7 text-silver/72 light:text-slate-600">{study.solution}</p>
            </div>
          </div>

          {/* Features */}
          <div className="mt-5 rounded-2xl border border-white/8 bg-white/[0.03] p-6 light:border-slate-100 light:bg-slate-50">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-silver/50 light:text-slate-500">Features Delivered</p>
            <div className="flex flex-wrap gap-2">
              {study.features.map((f) => (
                <span key={f} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-silver/75 light:border-slate-200 light:bg-white light:text-slate-700">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* Impact */}
          <div className="mt-5 rounded-2xl border border-white/8 bg-white/[0.03] p-6 light:border-slate-100 light:bg-slate-50">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-silver/50 light:text-slate-500">Business Impact</p>
            <p className="text-sm leading-7 text-silver/72 light:text-slate-600">{study.impact}</p>
          </div>

          {/* How it was actually built. The client's side of the story is above; this is
              the engineering, which is the part a technical reader came for. */}
          {depth.length > 0 && (
            <div className="mt-5 rounded-2xl border border-white/8 bg-white/[0.03] p-6 light:border-slate-100 light:bg-slate-50">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-silver/50 light:text-slate-500">How it was built</p>
              <div className="grid gap-8">
                {depth.map((sec) => (
                  <div key={sec.heading}>
                    <h2 className="font-display text-base font-semibold text-white light:text-slate-950">{sec.heading}</h2>
                    {sec.body.map((para) => (
                      <p key={para} className="mt-3 text-sm leading-7 text-silver/72 light:text-slate-600">{para}</p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Screenshot gallery */}
          {study.images.length > 1 && (
            <div className={slug === "packslip-shopify-slips-fulfillment" || slug === "freightmargin-freight-document-review-prototype" ? "mt-5 grid gap-3" : "mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4"}>
              {study.images.slice(1, 5).map((img, i) => (
                <div key={img} className="overflow-hidden rounded-xl border border-white/8 light:border-slate-200">
                  <Image
                    src={img}
                    alt={`${study.title} ${slug === "freightmargin-freight-document-review-prototype" ? "synthetic demonstration" : "screenshot"} ${i + 2}`}
                    width={400}
                    height={250}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-105"
                    sizes={slug === "freightmargin-freight-document-review-prototype" ? "(max-width: 767px) 92vw, 1000px" : "(max-width: 640px) 50vw, 25vw"}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Related services */}
          {links.length > 0 && (
            <div className="mt-8 border-t border-white/8 pt-6 light:border-slate-100">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-silver/50 light:text-slate-500">Related Services</p>
              <div className="flex flex-wrap gap-2">
                {links.map((l) => (
                  <Link key={l.href} href={l.href}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-silver/72 transition hover:border-cyan/35 hover:text-cyan light:border-slate-200 light:bg-white light:text-slate-700">
                    {l.label}
                  </Link>
                ))}
                <Link href="/case-studies"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-silver/72 transition hover:border-cyan/35 hover:text-cyan light:border-slate-200 light:bg-white light:text-slate-700">
                  All Case Studies <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          )}

          {/* Prev / Next navigation */}
          <div className="mt-8 grid gap-3 border-t border-white/8 pt-6 light:border-slate-100 sm:grid-cols-2">
            {prev ? (
              <Link href={`/case-studies/${prev.slug}`}
                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan/30 light:border-slate-100 light:bg-white">
                <ArrowLeft size={16} className="shrink-0 text-silver/50 transition group-hover:text-cyan" />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-silver/40">Previous</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-silver/76 light:text-slate-700">{prev.title}</p>
                </div>
              </Link>
            ) : <div />}
            {next && (
              <Link href={`/case-studies/${next.slug}`}
                className="group flex min-w-0 items-center justify-end gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-right transition hover:border-cyan/30 light:border-slate-100 light:bg-white">
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-silver/40">Next</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-silver/76 light:text-slate-700">{next.title}</p>
                </div>
                <ArrowUpRight size={16} className="shrink-0 text-silver/50 transition group-hover:text-cyan" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {slug === "packslip-shopify-slips-fulfillment" && <section className="mx-auto max-w-7xl px-5 pb-12"><p className="mb-5 text-sm">Actual product screenshot with fictional sample orders. No merchant counts, revenue or performance results are claimed.</p><a href="https://apps.shopify.com/packslip-dev" className="site-button">View PackSlip on Shopify App Store ↗</a><Link href="/blog/how-to-print-packing-slips-shopify-free-app/" className="ml-5 inline-block py-3 underline">Read the packing-slip guide</Link></section>}
      {slug === "freightmargin-freight-document-review-prototype" && <section className="mx-auto max-w-7xl px-5 pb-12"><p className="mb-5 text-sm">The cover is an editorial illustration. The review and evidence images are genuine application screens using synthetic demonstration records. No customer data or business results are shown.</p><a href="https://freightmargin.arsdeveloper.com/demo" className="site-button">Explore the synthetic demo ↗</a><a href="https://arsdeveloper.co.uk/portfolio-details/freightmargin-ai-revenue-assurance-prototype" className="ml-5 inline-block py-3 underline">Read the ARS product case</a></section>}
      <CTASection
        title="Want a similar solution for your business?"
        text="Send the business problem, current platform, and goal. I will review it and respond with a practical approach."
      />
    </>
  );
}
