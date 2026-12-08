import { cn } from "@/lib/utils";
export function SectionHeader({ eyebrow, title, description, align = "left" }: { eyebrow: string; title: string; description?: string; align?: "left" | "center" }) {
  return <div className={cn("editorial-section-heading", align === "center" && "editorial-section-heading-center")}><p className="site-kicker">{eyebrow}</p><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
