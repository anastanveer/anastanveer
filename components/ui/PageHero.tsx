import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextReveal, SignatureFrame, ParallaxMedia } from "@/components/motion";
import { cn } from "@/lib/utils";

function portfolioEvidence(title: string, image: string, imageAlt: string) {
  if (/shopify/i.test(title)) return {
    image: "/images/packslip/dispatch-sample.webp", width: 1319, height: 655,
    alt: "Actual PackSlip Dispatch Desk interface showing fictional sample orders in a test store",
    title: "PackSlip / Dispatch Desk", source: "Actual product interface · Fictional sample orders",
    href: "/case-studies/packslip-shopify-slips-fulfillment/", action: "View case study", tone: "blue"
  };
  if (/wordpress/i.test(title)) return {
    image: "/images/Portfolio/WordPress/1.avif", width: 1000, height: 563,
    alt: "Website interface from Anas Tanveer’s WordPress portfolio",
    title: "WordPress / Website portfolio", source: "Actual portfolio screenshot",
    href: "/work/", action: "Explore the work", tone: "sage"
  };
  if (image.startsWith("/images/Portfolio/") || image.startsWith("/images/packslip/")) return {
    image, width: image.includes("packslip/") ? 1319 : 1000, height: image.includes("packslip/") ? 655 : 563,
    alt: imageAlt, title: "From the portfolio", source: image.includes("packslip/") ? "Actual product interface · Fictional sample orders" : "Actual portfolio screenshot",
    href: image.includes("/ERP/") ? "/case-studies/erp-operations-workflow-system-dubai/" : "/work/", action: "Explore the work", tone: "sand"
  };
  return {
    image: "/images/Portfolio/ERP/1.avif", width: 1000, height: 563,
    alt: "Existing business platform interface from Anas Tanveer’s portfolio",
    title: /laravel|erp|crm|software|web.?development|full.?stack|backend|dashboard/i.test(title) ? "Business platform / Portfolio" : "From the portfolio",
    source: "Actual portfolio screenshot", href: "/case-studies/erp-operations-workflow-system-dubai/", action: "View case study", tone: "sand"
  };
}

export function PageHero({ eyebrow, title, description, image, imageAlt, label, points = [], visualClassName, primaryCta }: {
  eyebrow: string; title: string; description: string; image: string; imageAlt: string; label: string; points?: string[]; visualClassName?: string; primaryCta?: { href: string; label: string };
}) {
  const action = primaryCta ?? { href: "/contact/", label: "Discuss your project" };
  // Client CTAs land at the project form; the separate employer journey stays above it.
  const actionHref = action.href === "/contact/" || action.href === "/contact"
    ? "/contact/#project-enquiry"
    : action.href;
  const portrait = /about-resume|anas-resume/.test(image);
  const realProject = image.startsWith("/images/Portfolio/") || image.startsWith("/images/packslip/");
  const evidence = portrait || eyebrow === "Contact" ? null : portfolioEvidence(title, image, imageAlt);
  const scope = <><p className="editorial-brief-label">{label}</p>
    {points.length > 0 && <ul>{points.map(point => <li key={point}><span aria-hidden="true">+</span><span>{point}</span></li>)}</ul>}
    <p className="editorial-brief-note">Clear scope. Useful milestones. A considered handover.</p></>;
  return (
    <div className={`editorial-page-hero ${portrait ? "editorial-page-hero--portrait" : ""} ${eyebrow === "Contact" ? "editorial-page-hero--contact" : ""} ${evidence ? "editorial-page-hero--evidence" : ""}`}>
      <div className="page-hero-primary"><p className="site-kicker">{eyebrow}</p><h1><TextReveal text={title} /></h1><p className="editorial-intro">{description}</p>{eyebrow !== "Contact" && <Link className="site-button mt-7" href={actionHref}>{action.label} <ArrowUpRight size={17} /></Link>}</div>
      <aside className={cn("editorial-brief", evidence && "page-hero-evidence", visualClassName)} aria-label={`${eyebrow} overview`}>
        {evidence ? <>
          <figure className={`hero-evidence-figure hero-evidence-figure--${evidence.tone}`}>
            <div className="hero-evidence-caption"><span>{evidence.title}</span><span aria-hidden="true">↗</span></div>
            <Link prefetch={false} href={evidence.href} className="hero-evidence-canvas" aria-label={`${evidence.action}: ${evidence.title}`}>
              <ParallaxMedia amount={10} zoom={1.015}><Image src={evidence.image} alt={evidence.alt} width={evidence.width} height={evidence.height} priority sizes="(max-width: 767px) 92vw, (max-width: 1199px) 45vw, 600px" /></ParallaxMedia>
              <SignatureFrame variant="wide" />
            </Link>
            <figcaption><p>{evidence.source}</p><Link prefetch={false} href={evidence.href}>{evidence.action}<ArrowUpRight size={15} aria-hidden="true" /></Link></figcaption>
          </figure>
          <details className="hero-evidence-scope"><summary><span>Scope &amp; overview</span><span aria-hidden="true">+</span></summary><div>{scope}</div></details>
        </> : <>
        {(portrait || realProject) ? <div className={portrait ? "page-portrait" : "page-project-image"}><Image src={portrait ? "/images/anas-resume.webp" : image} alt={portrait ? "Anas Tanveer, independent developer based in Dubai" : imageAlt} width={760} height={760} priority sizes="(max-width: 767px) 180px, 300px" /><SignatureFrame variant={portrait ? "portrait" : "wide"} /></div> : <div className="brief-signal" aria-hidden="true"><span>01 / Understand</span><i /><span>02 / Build</span><i /><span>03 / Deliver</span></div>}
        {scope}
        </>}
      </aside>
    </div>
  );
}
