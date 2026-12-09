import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowUpRight } from "lucide-react";

export function AutomationOverview() {
  return (
    <section className="section-pad automation-chapter" aria-labelledby="automation-heading">
      <div className="site-container">
        <div id="automation-heading">
          <SectionHeader eyebrow="Practical development / UAE, UK & Canada" title="What needs to work better in your business?" description="An unfinished AI-built site, unanswered enquiries or disconnected business tools each need a different solution. Choose the problem, review the relevant work and start with a clear scope." />
          <Link href="/custom-software-development/" className="site-text-link automation-intro-link">Explore custom software development: ERP, CRM, portals and dashboards</Link>
          <div className="automation-paths">
            {[
              { title: "Your AI-built site is not ready", text: "Review broken forms, mobile layouts, indexing and missing backend work before launch.", href: "/fix-ai-generated-website/", label: "Website repair and launch help" },
              { title: "Customers need useful answers", text: "Evaluate an assistant with approved sources, CRM handoff and a clear route to your team.", href: "/ai-chatbot-integration/", label: "AI assistant integration" },
              { title: "Your team repeats manual tasks", text: "Connect enquiries, follow-up tasks, documents and reporting through a scoped workflow.", href: "/ai-automation-dubai/", label: "Business automation" }
            ].map((item, index) => (
              <article key={item.href}>
                <span className="site-kicker">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link href={item.href} className="site-text-link">{item.label}<ArrowUpRight size={16} /></Link>
              </article>
            ))}
          </div>
          <div className="automation-markets" aria-label="Business markets">
            <Link href="/web-developer-uae/" className="underline underline-offset-4">UAE businesses</Link>
            <Link href="/web-developer-london/" className="underline underline-offset-4">UK businesses</Link>
            <Link href="/web-developer-canada/" className="underline underline-offset-4">Canadian businesses</Link>
            <Link href="/contact/" className="underline underline-offset-4">Send your project brief</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
