import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextReveal, SignatureFrame } from "@/components/motion";
import { cn } from "@/lib/utils";

export function PageHero({ eyebrow, title, description, image, imageAlt, label, points = [], visualClassName, primaryCta }: {
  eyebrow: string; title: string; description: string; image: string; imageAlt: string; label: string; points?: string[]; visualClassName?: string; primaryCta?: { href: string; label: string };
}) {
  const action = primaryCta ?? { href: "/contact/", label: "Discuss your project" };
  const portrait = /about-resume|anas-resume/.test(image);
  const realProject = image.startsWith("/images/Portfolio/") || image.startsWith("/images/packslip/");
  return (
    <div className={`editorial-page-hero ${portrait ? "editorial-page-hero--portrait" : ""} ${eyebrow === "Contact" ? "editorial-page-hero--contact" : ""}`}>
      <div className="page-hero-primary"><p className="site-kicker">{eyebrow}</p><h1><TextReveal text={title} /></h1><p className="editorial-intro">{description}</p>{eyebrow !== "Contact" && <Link className="site-button mt-7" href={action.href}>{action.label} <ArrowUpRight size={17} /></Link>}</div>
      <aside className={cn("editorial-brief", visualClassName)} aria-label={`${eyebrow} overview`}>
        {(portrait || realProject) ? <div className={portrait ? "page-portrait" : "page-project-image"}><Image src={portrait ? "/images/anas-resume.webp" : image} alt={portrait ? "Anas Tanveer, independent developer based in Dubai" : imageAlt} width={760} height={760} priority sizes="(max-width: 767px) 180px, 300px" /><SignatureFrame variant={portrait ? "portrait" : "wide"} /></div> : <div className="brief-signal" aria-hidden="true"><span>01 / Understand</span><i /><span>02 / Build</span><i /><span>03 / Deliver</span></div>}
        <p className="editorial-brief-label">{label}</p>
        {points.length > 0 && <ul>{points.map(point => <li key={point}><span aria-hidden="true">+</span><span>{point}</span></li>)}</ul>}
        <p className="editorial-brief-note">Clear scope. Useful milestones. A considered handover.</p>
      </aside>
    </div>
  );
}
