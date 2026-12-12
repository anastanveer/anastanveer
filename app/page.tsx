import Link from "next/link";
import { MarketLinks } from "@/components/seo/MarketLinks";
import { ClientServiceLinks } from "@/components/seo/ClientServiceLinks";
import { ArtPresence } from "@/components/motion/ArtPresence";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { PackSlipFeature } from "@/components/sections/PackSlipFeature";
import { AutomationOverview } from "@/components/sections/AutomationOverview";
import { ProcessJourney } from "@/components/sections/Process";
import { ValueGrid } from "@/components/sections/ValueGrid";
import { GuaranteeBar } from "@/components/sections/GuaranteeBar";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { PricingCard } from "@/components/ui/PricingCard";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal, ParallaxMedia } from "@/components/motion";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogs, caseStudies, pricing, projects, services, portfolioProjects } from "@/data/site";
import { homeFaqItems } from "@/data/faqs";
import { compareNewestFirst, isPublished } from "@/lib/publishing";
import { jsonLdForPage, faqSchema } from "@/lib/seo";
const homeFaqs = homeFaqItems.map(({q,a}) => ({question:q,answer:a}));

const popularServiceLinks: Array<{ label: string; href: string }> = [
  { label: "Custom Software Development", href: "/custom-software-development/" },
  { label: "Fix an AI-Built Website", href: "/fix-ai-generated-website/" },
  { label: "AI Chatbot Integration", href: "/ai-chatbot-integration/" },
  { label: "AI & Business Automation Dubai", href: "/ai-automation-dubai" },
  { label: "ERP Development UAE", href: "/erp-development-uae" },
  { label: "CRM Development Dubai", href: "/crm-development-dubai" },
  { label: "E-Invoicing Software UAE", href: "/e-invoicing-software-uae" },
  { label: "WhatsApp Automation Dubai", href: "/whatsapp-automation-dubai" },
  { label: "Real Estate CRM Dubai", href: "/real-estate-crm-dubai" },
  { label: "Shopify App Development", href: "/shopify-app-development" },
  { label: "Laravel Developer Dubai", href: "/laravel-developer-dubai" },
  { label: "WordPress Developer Dubai", href: "/wordpress-developer-dubai" },
  { label: "Shopify Developer Dubai", href: "/shopify-developer-dubai" },
  { label: "React Developer Dubai", href: "/react-developer-dubai" },
  { label: "Full-Stack Developer Dubai", href: "/fullstack-developer-dubai" },
  { label: "Web Developer Dubai", href: "/web-developer-dubai" },
  { label: "Ecommerce Website Development Dubai", href: "/ecommerce-website-development-dubai" },
  { label: "Web Developer UAE", href: "/web-developer-uae" },
  { label: "Web Developer London", href: "/web-developer-london" },
  { label: "Laravel Developer UK", href: "/laravel-developer-uk" },
  { label: "Web Developer Canada", href: "/web-developer-canada" },
  { label: "Web Development Pakistan", href: "/web-developer-pakistan/" }
];

export default function HomePage() {
  const selectedProjects = ["Fuel Distribution ERP System for Business Operations", "Business Finance Dashboard & Analytics System", "Trading Platform & Calculator System for Prop Firm"].flatMap(title => {
    const project = projects.find(item => item.title === title);
    return project ? [project] : [];
  });
  const crmProject = portfolioProjects.find(project => project.title === "Continent Dispo CRM Map Dashboard");
  const articles = [...blogs].filter(post => isPublished(post.publishedAt)).sort((a,b) => Number(Boolean(b.editoriallyRevised)) - Number(Boolean(a.editoriallyRevised)) || compareNewestFirst(a.updatedAt,b.updatedAt)).slice(0,3);
  return <>
    <JsonLd data={jsonLdForPage("/")} id="home-json-ld" />
    <JsonLd data={faqSchema(homeFaqs)} id="faq-json-ld" />
    <Hero />
    <TrustBar />
    <div className="home-depth-story" data-section-design="material-2026-12-09">
    <section className="section-pad editorial-work work-chapter" id="selected-work">
      <div className="site-container">
        <div className="editorial-section-top"><SectionHeader eyebrow="01 / Selected work" title="A closer look at the work." description="Project interfaces, business requirements and the decisions behind the build." /><Link className="site-text-link" href="/work/">View all work <ArrowUpRight size={17} /></Link></div>
        <PackSlipFeature embedded />
        <div className="editorial-work-grid featured-work-grid">{selectedProjects.map((project,index) => <ProjectCard key={project.title} project={project} compact index={index + 1} />)}{crmProject && <ProjectCard project={crmProject} compact index={4} />}</div>
        <details className="home-secondary-disclosure"><summary>Project notes <Plus size={18} /></summary><div className="editorial-case-notes">{caseStudies.slice(0,4).map(study => <details key={study.slug}><summary><span>{study.title}</span><Plus size={18} /></summary><div><p>{study.impact}</p><p>{study.result}</p><Link className="site-text-link" href={`/case-studies/${study.slug}/`}>Read the case study <ArrowUpRight size={15} /></Link></div></details>)}</div></details>
      </div>
    </section>
    <section className="section-pad editorial-services services-chapter" id="services"><div className="site-container"><div className="editorial-section-top"><SectionHeader eyebrow="02 / What I do" title="Good development starts with the problem." description="I help companies replace slow pages, weak conversion flows, plugin limits, manual admin work, disconnected tools, and poor SEO foundations." /><Link className="site-text-link" href="/services/">All services <ArrowUpRight size={17} /></Link></div><div className="services-material-layout"><div className="services-material-art" aria-hidden="true"><ParallaxMedia amount={12} zoom={1}><ArtPresence variant="architecture"><img src="/images/brand/connected-architecture-700.webp" srcSet="/images/brand/connected-architecture-400.webp 400w, /images/brand/connected-architecture-700.webp 700w" sizes="(max-width: 767px) 80vw, 38vw" alt="" width={700} height={700} loading="lazy" decoding="async" /></ArtPresence></ParallaxMedia></div><div className="editorial-services-grid">{services.slice(0,8).map((service,index) => <ServiceCard key={service.title} service={service} index={index} />)}</div></div><ClientServiceLinks /><MarketLinks /></div></section>
    <div className="site-container"><details className="home-secondary-disclosure home-automation"><summary>More ways I can help <Plus size={18} /></summary><AutomationOverview /></details></div>
    <section className="section-pad about-chapter"><div className="site-container about-composition"><figure className="about-specimen"><div><Image src="/images/anas-resume.webp" alt="Anas Tanveer" width={700} height={700} sizes="(max-width: 767px) 180px, 350px" /></div><figcaption>Anas Tanveer / Dubai, UAE</figcaption></figure><div><SectionHeader eyebrow="03 / The approach" title="Practical solutions. Direct communication." description="A developer profile for teams that need execution, clarity, and practical solutions." /><details className="home-secondary-disclosure"><summary>Approach &amp; background <Plus size={18} /></summary><ValueGrid /></details><Link href="/about/" className="site-text-link">More about my approach <ArrowUpRight size={16} /></Link></div></div></section>
    <section className="section-pad process-chapter"><div className="site-container"><ProcessJourney heading={<SectionHeader eyebrow="04 / Working together" title="A clear process, from first conversation to handover." description="Understand the problem, plan the work, build, test, optimize and support." />} /></div></section>
    <section className="section-pad preparation-chapter"><div className="site-container"><p className="site-kicker">Before we begin</p><div className="chapter-disclosures">
      <details><summary><span>Scope, delivery &amp; support</span><Plus size={23} /></summary><div><GuaranteeBar /><ComparisonSection /></div></details>
      <details><summary><span>The right level of support for your project.</span><Plus size={23} /></summary><div className="scope-content"><p className="site-kicker">05 / Project scope</p><p>Choose the level of support based on the problem you need solved.</p><div className="pricing-grid">{pricing.slice(1,4).map((plan,index) => <PricingCard key={plan.title} plan={plan} index={index} />)}</div><p className="editorial-caption mt-5">Final pricing depends on scope, features, integrations, timeline, and platform.</p></div></details>
    </div></div></section>
    <Testimonials compact />
    <section className="section-pad journal-chapter"><div className="site-container"><div className="editorial-section-top"><SectionHeader eyebrow="06 / Field notes" title="Useful thinking before you build." description="Decision-focused notes for Laravel, WordPress, Shopify, SEO and performance." /><Link className="site-text-link" href="/blog/">All articles <ArrowUpRight size={17} /></Link></div><div className="editorial-articles">{articles.map((post,index) => <Reveal key={post.slug} delay={index * .08}><article><Link href={`/blog/${post.slug}/`} className="journal-image" aria-label={post.title}><Image src={post.image} alt={`${post.title} editorial illustration`} width={760} height={428} sizes="(max-width: 767px) 92vw, 33vw" /></Link><span className="site-kicker">{post.tag}</span><h3><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h3><details className="article-summary"><summary>Article summary <Plus size={14} /></summary><p>{post.excerpt}</p></details><Link href={`/blog/${post.slug}/`} className="site-text-link">{post.readingTime} · Read article <ArrowUpRight size={16} /></Link></article></Reveal>)}</div></div></section>
    <section className="section-pad editorial-faq"><div className="site-container editorial-faq-grid"><SectionHeader eyebrow="07 / Questions" title="Clear answers before you commit." description="Straight answers before trusting me with a project." /><FAQ items={homeFaqItems} /></div></section>
    <section className="section-pad directory-chapter"><div className="site-container"><details className="home-secondary-disclosure"><summary>Services &amp; locations <Plus size={20} /></summary><SectionHeader eyebrow="Explore" title="Specialist services, wherever your team works." description="Specialist development pages by stack and city — Laravel, WordPress, Shopify, React and full-stack work across the UAE, UK and Canada." /><nav aria-label="Popular services and locations"><ul className="editorial-service-links">{popularServiceLinks.map(link => <li key={link.href}><Link href={link.href}>{link.label}<ArrowUpRight size={15} /></Link></li>)}</ul></nav></details></div></section>
    <CTASection artwork title="Have a website, dashboard, store, or workflow problem?" text="Send the details. I'll review the goal, platform, timeline, and technical risk, then reply with a practical direction for Laravel, WordPress, Shopify, dashboards, ecommerce, SEO, or custom web systems." />
    </div>
  </>;
}
