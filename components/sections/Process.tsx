import { Reveal } from "@/components/animations/Reveal";
import {
  BadgeCheck,
  Compass,
  Gauge,
  Layers3,
  LifeBuoy,
  Rocket,
  ShieldCheck
} from "lucide-react";

const process = [
  {
    title: "Discovery",
    text: "Goals, users, risks, scope and business outcome.",
    icon: Compass
  },
  {
    title: "UI Planning",
    text: "Premium structure, conversion flow and responsive UX.",
    icon: Layers3
  },
  {
    title: "Development",
    text: "Clean Laravel, WordPress, Shopify, React and APIs.",
    icon: ShieldCheck
  },
  {
    title: "Testing",
    text: "Forms, permissions, mobile states and launch blockers.",
    icon: BadgeCheck
  },
  {
    title: "SEO / Speed",
    text: "Metadata, schema, Core Web Vitals and speed.",
    icon: Gauge
  },
  {
    title: "Launch",
    text: "Deployment, domain, analytics, backups and handover.",
    icon: Rocket
  },
  {
    title: "Support",
    text: "Improvements, fixes, consulting and new features.",
    icon: LifeBuoy
  }
];

export function Process() {
  return <ol className="editorial-process">{process.map((step,index) => <li key={step.title}><Reveal className="process-step" delay={.04}><span className="process-index">{String(index + 1).padStart(2,"0")}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><step.icon size={22} strokeWidth={1.4} aria-hidden="true" /></Reveal></li>)}</ol>;
}
