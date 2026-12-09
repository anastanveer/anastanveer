import type { ReactNode } from "react";
import { ProcessJourneyFrame } from "@/components/motion/ProcessJourneyFrame";

const process = [
  {
    title: "Discovery",
    text: "Goals, users, risks, scope and business outcome.",
  },
  {
    title: "UI Planning",
    text: "Premium structure, conversion flow and responsive UX.",
  },
  {
    title: "Development",
    text: "Clean Laravel, WordPress, Shopify, React and APIs.",
  },
  {
    title: "Testing",
    text: "Forms, permissions, mobile states and launch blockers.",
  },
  {
    title: "SEO / Speed",
    text: "Metadata, schema, Core Web Vitals and speed.",
  },
  {
    title: "Launch",
    text: "Deployment, domain, analytics, backups and handover.",
  },
  {
    title: "Support",
    text: "Improvements, fixes, consulting and new features.",
  }
];

/** Keep authored copy in server output; the client observes only its position. */
export function ProcessJourney({ heading, id = "delivery-process" }: { heading?: ReactNode; id?: string }) {
  return <div className="process-journey">
    {heading && <div className="process-journey-heading">{heading}</div>}
    <ProcessJourneyFrame id={id} labels={process.map(step => step.title)}>
      <ol className="process-journey-steps" aria-label="Project delivery steps">
        {process.map((step, index) => <li key={step.title} id={`${id}-step-${index + 1}`} data-process-step={index} className="process-journey-step" tabIndex={-1}>
          <span className="process-journey-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div><h3>{step.title}</h3><p>{step.text}</p></div>
          <span className="process-journey-step-marker" aria-hidden="true">↗</span>
        </li>)}
      </ol>
    </ProcessJourneyFrame>
  </div>;
}

export function Process() { return <ProcessJourney />; }
