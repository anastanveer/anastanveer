import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHero({ eyebrow, title, description, image, imageAlt, label, points = [], visualClassName, primaryCta }: {
  eyebrow: string; title: string; description: string; image: string; imageAlt: string; label: string; points?: string[]; visualClassName?: string; primaryCta?: { href: string; label: string };
}) {
  const action = primaryCta ?? { href: "/contact/", label: "Discuss your project" };
  const projectImage = image.startsWith("/images/Portfolio/") || image.startsWith("/images/packslip/") || image === "/images/anas-resume.webp";
  return (
    <div className="editorial-page-hero">
      <div><p className="site-kicker">{eyebrow}</p><h1>{title}</h1><p className="editorial-intro">{description}</p>{eyebrow !== "Contact" && <Link className="site-button mt-7" href={action.href}>{action.label} <ArrowUpRight size={17} /></Link>}</div>
      <aside className={cn("editorial-brief", visualClassName)} aria-label={`${eyebrow} overview`}>
        {projectImage && <Image src={image} alt={imageAlt} width={760} height={428} priority sizes="(max-width: 900px) 100vw, 35vw" className="editorial-brief-image" />}
        <p className="site-kicker">{projectImage ? "A closer look" : "Your project, clearly defined"}</p>
        <p className="editorial-brief-label">{label}</p>
        {points.length > 0 && <ul>{points.map(point => <li key={point}><Check size={16} aria-hidden="true" /><span>{point}</span></li>)}</ul>}
        <p className="editorial-brief-note">Clear scope. Useful milestones. A considered handover.</p>
      </aside>
    </div>
  );
}
