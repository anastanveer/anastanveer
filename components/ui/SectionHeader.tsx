import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/motion";
import { Reveal } from "@/components/animations/Reveal";

export function SectionHeader({ eyebrow, title, description, align = "left" }: { eyebrow: string; title: string; description?: string; align?: "left" | "center" }) {
  return <div className={cn("editorial-section-heading", align === "center" && "editorial-section-heading-center")}><p className="site-kicker">{eyebrow}</p><div><h2><TextReveal text={title} /></h2>{description && <Reveal><p>{description}</p></Reveal>}</div></div>;
}
