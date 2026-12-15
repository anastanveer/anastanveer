import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/motion";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

type CaseStudySummary = {
  title: string;
  slug: string;
  stack: string[];
  images: string[];
};

const tones = ["sage", "blue", "sand", "ink"] as const;

/** The title and technology stay outside the actual software interface. */
export function CaseStudyCover({ study, index, detail = false }: { study: CaseStudySummary; index: number; detail?: boolean }) {
  const freightPrototype = study.slug === "freightmargin-freight-document-review-prototype";
  const screens = study.images.slice(0, 5).map((src, imageIndex) => ({
    src,
    alt: freightPrototype ? (imageIndex === 0 ? "FreightMargin editorial illustration of linked freight documents" : `FreightMargin synthetic demonstration ${imageIndex === 1 ? "review" : "evidence"} screen`) : `${study.title} — project screenshot ${imageIndex + 1}`,
    label: freightPrototype ? ["Editorial cover", "Review screen", "Evidence screen"][imageIndex] : imageIndex === 0 ? "Overview" : `Screen ${String(imageIndex + 1).padStart(2, "0")}`
  }));
  const title = <TextReveal text={study.title} className="case-cover-title-text" />;

  return (
    <div className="unified-case-cover">
      <div className="case-cover-heading">
        <div className="case-cover-number"><p className="site-kicker">Case Study {String(index + 1).padStart(2, "0")}</p></div>
        <div className="case-cover-title">
          {detail ? <h1 className="case-intro">{title}</h1> : <h2><Link href={`/case-studies/${study.slug}/`}>{title}</Link></h2>}
          <ul className="case-cover-stack" aria-label="Project technologies">{study.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
        </div>
      </div>
      <ProjectPreview title={study.title} tone={tones[index % tones.length]} screens={screens} priority={detail || index === 0} />
      <div className="case-cover-caption">
        <span>{freightPrototype ? "Editorial cover · Synthetic demo screens" : `Portfolio interface · ${study.slug === "packslip-shopify-slips-fulfillment" ? "Fictional sample orders" : "Project screenshots"}`}</span>
        <a href={study.images[0]} target="_blank" rel="noreferrer">{freightPrototype ? "View full image" : "View full screenshot"} <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </div>
  );
}
