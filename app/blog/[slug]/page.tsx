import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { ClientServiceLinks } from "@/components/seo/ClientServiceLinks";
import { BuyerResources } from "@/components/seo/BuyerResources";
import { ProjectGuide } from "@/components/seo/ProjectGuide";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogSeoContent } from "@/data/blogSeo";
import { projectGuides } from "@/data/project-guides";
import { howToBySlug } from "@/data/howTo";
import { blogs } from "@/data/site";
import { compareNewestFirst, isPublished, publishDate } from "@/lib/publishing";
import { pageMetadata, howToSchema } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const revalidate = 86400;

const serviceMap: Record<string, { href: string; label: string }> = {
  Laravel: { href: "/laravel-developer-dubai", label: "Laravel Developer Dubai" },
  WordPress: { href: "/wordpress-developer-dubai", label: "WordPress Developer Dubai" },
  Shopify: { href: "/shopify-developer-dubai", label: "Shopify Developer Dubai" },
  Performance: { href: "/website-speed-optimization-dubai", label: "Speed Optimization Services" },
  SEO: { href: "/seo-friendly-website-development", label: "SEO-Friendly Development" },
  "AI SEO": { href: "/seo-friendly-website-development", label: "SEO-Friendly Development" },
  "AI Automation": { href: "/laravel-developer-dubai", label: "Laravel Developer Dubai" },
  "AI Audit": { href: "/website-speed-optimization-dubai", label: "Speed & SEO Audit" },
  Strategy: { href: "/web-developer-uae", label: "Hire a Web Developer — UAE" },
  Hiring: { href: "/freelance-web-developer-dubai", label: "Freelance Web Developer Dubai" },
  API: { href: "/api-integration-services", label: "API Integration Services" },
  Ecommerce: { href: "/ecommerce-website-development-dubai", label: "Ecommerce Development Dubai" },
  "Next.js": { href: "/nextjs-developer-dubai", label: "Next.js Developer Dubai" },
  React: { href: "/react-developer-dubai", label: "React Developer Dubai" },
  "Web Development": { href: "/fullstack-developer-dubai", label: "Full Stack Developer Dubai" },
  Dashboard: { href: "/dashboard-development-dubai", label: "Dashboard Development Dubai" },
  CRM: { href: "/crm-development-dubai", label: "CRM Development Dubai" },
  SaaS: { href: "/saas-developer-dubai", label: "SaaS Developer Dubai" },
  TypeScript: { href: "/typescript-developer-dubai", label: "TypeScript Developer Dubai" },
  "Node.js": { href: "/nodejs-developer-dubai", label: "Node.js Developer Dubai" },
};

// Posts whose subject has its own service page link to that page rather than
// to the general page for their tag.
const serviceBySlug: Record<string, { href: string; label: string }> = {
  "erp-vs-spreadsheets-uae-business-custom-system": { href: "/erp-development-uae", label: "Discuss ERP development in the UAE" },
  "remote-full-stack-developer-vs-agency": { href: "/fullstack-developer-dubai", label: "Discuss a full-stack development project" },
  "website-cost-dubai-2026": { href: "/contact", label: "Request a scoped website development quote" },
  "uae-einvoicing-peppol-software-readiness-2026": { href: "/e-invoicing-software-uae", label: "E-Invoicing Software UAE" },
  "signs-business-needs-custom-erp-crm-uae": { href: "/erp-development-uae", label: "ERP Development UAE" },
  "shopify-vs-woocommerce-uae-2026": { href: "/shopify-app-development", label: "Shopify App Development" },
  "custom-business-dashboard-development-dubai": { href: "/dashboard-development-dubai", label: "Dashboard Development Dubai" },
};

function isPostPublished(post: { publishedAt: string }) {
  return isPublished(post.publishedAt);
}

export function generateStaticParams() {
  return blogs.filter(isPostPublished).map((post) => ({ slug: post.slug }));
}

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogs.find((item) => item.slug === slug);

  if (!post || !isPostPublished(post)) {
    return pageMetadata({
      title: "Blog | Anas Tanveer",
      description: "Web development notes by Anas Tanveer.",
      path: "/blog"
    });
  }

  return pageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    image: post.image,
    extraKeywords: post.editoriallyRevised ? [] : blogSeoContent[post.slug]?.focusKeywords ?? [],
    type: "article",
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [absoluteUrl("/about")]
    }
  });
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = blogs.find((item) => item.slug === slug);

  if (!post || !isPostPublished(post)) {
    notFound();
  }

  const seoContent = post.editoriallyRevised && post.slug !== "how-to-print-packing-slips-shopify-free-app" ? undefined : blogSeoContent[post.slug];
  const allSections = [...post.sections, ...(seoContent?.expandedSections ?? [])];
  const serviceLink = serviceBySlug[post.slug] ?? serviceMap[post.tag] ?? null;

  // Related posts rotate rather than always showing a tag's three newest. Taking
  // the newest three meant every post in a tag linked to the same three, so the rest
  // of the archive received no internal links at all — measured on the live site,
  // fifty pages had a single inbound link while /about had 166. Starting the window
  // at this post's own position spreads those links across the whole tag.
  const published = blogs
    .filter((b) => isPublished(b.publishedAt))
    .sort((a, b) => compareNewestFirst(a.publishedAt, b.publishedAt));
  const globalIndex = Math.max(0, published.findIndex((b) => b.slug === post.slug));

  const rotate = <T,>(pool: T[], offset: number, take: number): T[] =>
    pool.length ? Array.from({ length: Math.min(take, pool.length) }, (_, i) => pool[(offset + i) % pool.length]) : [];

  const tagSiblings = published.filter((b) => b.tag === post.tag && b.slug !== post.slug);
  const related = rotate(tagSiblings, globalIndex, 3);

  // Nine posts sit alone in their tag (Dashboard, ERP, Next.js and so on) and so
  // have no sibling to link them. Topping up from the full archive on the same
  // rotation means those posts still get picked up as someone else's related read.
  if (related.length < 3) {
    const chosen = new Set([post.slug, ...related.map((b) => b.slug)]);
    for (const b of rotate(published.filter((x) => !chosen.has(x.slug)), globalIndex, published.length)) {
      if (related.length >= 3) break;
      related.push(b);
      chosen.add(b.slug);
    }
  }
  const relatedPosts = related;

  const projectGuide = projectGuides[post.slug];
  const articleText = [
    post.title,
    post.excerpt,
    ...(seoContent?.intro ?? []),
    ...allSections.reduce<string[]>((items, section) => {
      items.push(section.heading, ...section.body);
      return items;
    }, []),
    ...(seoContent?.checklist ?? []),
    ...(projectGuide ? [projectGuide.title, projectGuide.introduction,
      ...projectGuide.checks.flatMap((item) => [item.title, item.detail]),
      projectGuide.example.label, projectGuide.example.text, ...projectGuide.brief] : []),
    ...(seoContent?.faqs.reduce<string[]>((items, item) => {
      items.push(item.question, item.answer);
      return items;
    }, []) ?? [])
  ].join(" ");
  const wordCount = articleText.trim().split(/\s+/).length;
  const readingMinutes = Math.max(4, Math.ceil(wordCount / 175));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": absoluteUrl(`/blog/${post.slug}#article`),
    headline: post.title,
    description: post.excerpt,
    url: absoluteUrl(`/blog/${post.slug}`),
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(post.image),
      width: 1200,
      height: 630,
      caption: post.title
    },
    thumbnailUrl: absoluteUrl(post.image),
    keywords: seoContent?.focusKeywords ?? [],
    articleSection: [post.tag, "Web Development", "SEO", "Business Systems"],
    inLanguage: "en",
    isAccessibleForFree: "True",
    wordCount,
    timeRequired: `PT${readingMinutes}M`,
    copyrightYear: publishDate(post.publishedAt).getFullYear(),
    copyrightHolder: { "@id": absoluteUrl("/#person") },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@id": absoluteUrl("/#person"),
      "@type": "Person",
      name: "Anas Tanveer",
      url: absoluteUrl("/about"),
      image: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/anas-resume.webp"),
        width: 400,
        height: 400
      }
    },
    publisher: { "@id": "https://arsdeveloper.co.uk/#organization" },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.slug}`)
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", ".blog-intro", ".service-intro"]
    }
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
      { "@type": "ListItem", position: 3, name: post.title, item: absoluteUrl(`/blog/${post.slug}`) }
    ]
  };

  const faqJsonLd =
    seoContent && seoContent.faqs.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seoContent.faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer
            }
          }))
        }
      : null;

  const howToData = post.editoriallyRevised ? undefined : howToBySlug[post.slug];
  const howToJsonLd = howToData
    ? howToSchema({
        name: howToData.name,
        description: howToData.description,
        url: absoluteUrl(`/blog/${post.slug}`),
        steps: howToData.steps,
        image: post.image
      })
    : seoContent && seoContent.checklist.length >= 5
    ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "@id": absoluteUrl(`/blog/${post.slug}#howto`),
        name: post.title,
        description: post.excerpt,
        image: { "@type": "ImageObject", url: absoluteUrl(post.image) },
        author: { "@id": absoluteUrl("/#person") },
        totalTime: `PT${readingMinutes}M`,
        step: seoContent.checklist.map((item, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: item.split(".")[0].trim(),
          text: item
        }))
      }
    : null;

  return (
    <>
      <JsonLd data={jsonLd} id={`${post.slug}-blog-json-ld`} />
      <JsonLd data={breadcrumbJsonLd} id={`${post.slug}-breadcrumb-json-ld`} />
      {faqJsonLd ? <JsonLd data={faqJsonLd} id={`${post.slug}-faq-json-ld`} /> : null}
      {howToJsonLd ? <JsonLd data={howToJsonLd} id={`${post.slug}-howto-json-ld`} /> : null}
      <section className="section-pad page-start">
        <div className="mx-auto max-w-4xl px-5">
          <nav aria-label="breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-silver/55 light:text-slate-400">
              <li><Link href="/" className="hover:text-cyan light:hover:text-blue-600">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/blog" className="hover:text-cyan light:hover:text-blue-600">Blog</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-silver/85 light:text-slate-600 line-clamp-1">{post.tag}</li>
            </ol>
          </nav>
          <div className="mt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan">{post.tag}</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-white light:text-slate-950 md:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-silver/76 light:text-slate-600">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-silver/60 light:text-slate-500">
              <Link href="/about/" className="font-semibold text-cyan light:text-blue-700">By Anas Tanveer</Link>
              <span>{readingMinutes} min read</span>
              <span>{wordCount.toLocaleString("en-AE")} words</span>
              <span>Published <time dateTime={post.publishedAt}>{publishDate(post.publishedAt).toLocaleDateString("en-AE", { year: "numeric", month: "short", day: "numeric", timeZone: "Asia/Dubai" })}</time></span>
              <span>Updated <time dateTime={post.updatedAt}>{publishDate(post.updatedAt).toLocaleDateString("en-AE", { year: "numeric", month: "short", day: "numeric", timeZone: "Asia/Dubai" })}</time></span>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-6xl px-5">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src={post.image}
              alt={`${post.title} article visual`}
              width={1440}
              height={806}
              priority
              className="aspect-[16/9] w-full object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/46 via-transparent to-transparent" />
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.72fr_0.28fr]">
          <article className="glass rounded-2xl p-6 md:p-9">
            {seoContent?.intro?.length ? (
              <div className="mb-10 rounded-2xl border border-cyan/20 bg-cyan/10 p-5 light:border-blue-500/20 light:bg-blue-50">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan light:text-blue-700">Practical overview</p>
                <div className="mt-4 space-y-4">
                  {seoContent.intro.map((paragraph) => (
                    <p className="text-base leading-8 text-silver/78 light:text-slate-700" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ) : null}

            {post.revisionNote ? (
              <p className="mb-8 border-l-2 border-cyan pl-4 text-sm leading-7 text-silver/75 light:text-slate-600">{post.revisionNote}</p>
            ) : null}

            <ProjectGuide slug={post.slug} />
            {post.slug === "website-cost-dubai-2026" && <ClientServiceLinks includeQuoteGuide={false} />}
            {post.slug === "erp-vs-spreadsheets-uae-business-custom-system" && <BuyerResources topic="erp" context="guide" />}
            {post.slug === "remote-full-stack-developer-vs-agency" && <BuyerResources topic="delivery" context="guide" />}

            {allSections.map((section) => (
              <section className="mb-10 last:mb-0" key={section.heading}>
                <h2 className="font-display text-2xl font-semibold text-white light:text-slate-950 md:text-3xl">{section.heading}</h2>
                <div className="mt-5 space-y-4">
                  {section.body.map((paragraph) => (
                    <p className="text-base leading-8 text-silver/74 light:text-slate-600" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                </div>
                {(() => {
                  const img = (section as { image?: { src: string; alt: string } }).image;
                  return img ? (
                    <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 light:border-slate-200">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={900}
                        height={506}
                        className="aspect-[16/9] w-full object-cover"
                        sizes="(max-width: 768px) 100vw, 800px"
                      />
                    </div>
                  ) : null;
                })()}
              </section>
            ))}

            {post.sources?.length ? (
              <section className="my-10 border-t border-white/10 pt-6 light:border-slate-200" aria-label="Sources and further reading">
                <h2 className="font-display text-2xl font-semibold text-white light:text-slate-950">Sources and further reading</h2>
                <ul className="mt-4 space-y-3">
                  {post.sources.map((source) => (
                    <li key={source.url}><a href={source.url} className="text-cyan underline underline-offset-4 light:text-blue-700">{source.label}</a></li>
                  ))}
                </ul>
              </section>
            ) : null}

            {seoContent?.checklist?.length ? (
              <section className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-5 light:border-slate-200 light:bg-white">
                <h2 className="font-display text-2xl font-semibold text-white light:text-slate-950 md:text-3xl">Practical checklist</h2>
                <div className="mt-5 grid gap-3">
                  {seoContent.checklist.map((item) => (
                    <p className="flex gap-3 text-base leading-7 text-silver/78 light:text-slate-700" key={item}>
                      <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald" />
                      {item}
                    </p>
                  ))}
                </div>
              </section>
            ) : null}

            {seoContent?.faqs?.length ? (
              <section className="mt-10">
                <h2 className="font-display text-2xl font-semibold text-white light:text-slate-950 md:text-3xl">FAQs</h2>
                <div className="mt-5 grid gap-4">
                  {seoContent.faqs.map((item) => (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 light:border-slate-200 light:bg-white" key={item.question}>
                      <h3 className="text-lg font-semibold text-white light:text-slate-950">{item.question}</h3>
                      <p className="mt-3 text-base leading-7 text-silver/74 light:text-slate-600">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {seoContent ? (
              <section className="mt-10 rounded-2xl border border-[#25D366]/25 bg-[#25D366]/8 p-6 light:border-emerald-300 light:bg-emerald-50">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald light:text-emerald-700">Ready to discuss this?</p>
                <p className="mt-2 text-sm leading-6 text-silver/74 light:text-slate-600">
                  Send your website URL, platform, issue and goal — I'll reply with a practical direction within 4 hours. Free 20-min discovery call available.
                </p>
                <a
                  href={`https://wa.me/971542435418?text=Hi%20Anas%2C%20I%20read%20your%20blog%20post%20on%20${encodeURIComponent(post.title)}%20and%20have%20a%20project%20to%20discuss.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_2px_14px_rgba(37,211,102,0.35)] transition hover:shadow-[0_4px_22px_rgba(37,211,102,0.55)]"
                >
                  <MessageCircle size={15} />
                  Message on WhatsApp — Free 20-min call
                </a>
              </section>
            ) : null}

            {serviceLink ? (
              <section className="mt-10 rounded-2xl border border-cyan/20 bg-cyan/10 p-6 light:border-blue-500/20 light:bg-blue-50">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan light:text-blue-700">Related service</p>
                <p className="mt-2 text-sm text-silver/65 light:text-slate-600">Looking for hands-on help with this?</p>
                <Link
                  href={serviceLink.href}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/10 px-5 py-2.5 text-sm font-semibold text-cyan transition hover:bg-cyan/20 light:border-blue-500/30 light:bg-blue-100 light:text-blue-700 light:hover:bg-blue-200"
                >
                  {serviceLink.label} <ArrowUpRight size={14} />
                </Link>
              </section>
            ) : null}

            <div className="mt-10 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 light:border-slate-200 light:bg-white" itemScope itemType="https://schema.org/Person">
              <Image
                src="/images/anas-resume.webp"
                alt="Anas Tanveer Full-Stack Developer Dubai"
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-full object-cover"
                itemProp="image"
              />
              <div>
                <p className="font-display text-base font-semibold text-white light:text-slate-950" itemProp="name">Anas Tanveer</p>
                <p className="mt-1 text-sm leading-6 text-silver/68 light:text-slate-600" itemProp="description">
                  Full-Stack Developer in Dubai with 7+ years in Laravel, WordPress, Shopify, business dashboards, APIs, and SEO-ready web systems.
                </p>
                <Link href="/about" className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan hover:text-emerald light:text-blue-700 light:hover:text-blue-900" itemProp="url">
                  View profile <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>
          </article>

          <aside className="h-max space-y-5 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-cyan/20 bg-cyan/10 p-5 light:border-blue-500/20 light:bg-blue-50">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan light:text-blue-700">Key takeaways</p>
              <div className="mt-5 grid gap-4">
                {post.takeaways.map((item) => (
                  <p className="flex gap-3 text-sm leading-6 text-silver/78 light:text-slate-700" key={item}>
                    <CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
            {seoContent?.focusKeywords?.length ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 light:border-slate-200 light:bg-white">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan light:text-blue-700">Topics covered</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {seoContent.focusKeywords.map((keyword) => (
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-silver/72 light:border-slate-200 light:bg-slate-50 light:text-slate-600" key={keyword}>
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
            {seoContent?.relatedLinks?.length ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 light:border-slate-200 light:bg-white">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan light:text-blue-700">Related pages</p>
                <div className="mt-4 grid gap-3">
                  {seoContent.relatedLinks.map((link) => (
                    <Link className="text-sm font-semibold text-white transition hover:text-cyan light:text-slate-800 light:hover:text-blue-700" href={link.href} key={link.href}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {relatedPosts.length > 0 ? (
        <section className="mx-auto max-w-6xl px-5 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan">More on {post.tag}</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-white light:text-slate-950">Related Articles</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="glass group flex flex-col overflow-hidden rounded-2xl transition hover:border-cyan/30"
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={related.image}
                    alt={related.title}
                    width={640}
                    height={360}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full border border-cyan/25 bg-cyan/10 px-2.5 py-0.5 text-xs font-semibold text-cyan backdrop-blur-md">
                    {related.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-semibold leading-snug text-white light:text-slate-950">{related.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-silver/65 light:text-slate-600 line-clamp-2">{related.excerpt}</p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan">
                    Read article <ArrowUpRight size={14} />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <CTASection
        title="Need help applying this to your website?"
        text="Send your current website, platform, issue and goal. I'll help you identify the practical fix for speed, SEO, Shopify, WordPress, Laravel, dashboards, APIs or ecommerce workflows."
      />
    </>
  );
}
