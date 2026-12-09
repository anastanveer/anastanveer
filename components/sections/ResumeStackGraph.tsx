import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";

type StackItem = { name: string; label: string; proof: string };

const stack: StackItem[] = [
  { name: "HTML5 / CSS3", label: "Responsive UI, landing pages, clean layouts", proof: "Frontend delivery" },
  { name: "JavaScript ES6+", label: "Interactive flows, validation, app behavior", proof: "Client-side logic" },
  { name: "PHP", label: "Secure business logic and backend workflows", proof: "Server-side development" },
  { name: "Laravel", label: "Custom platforms, APIs, dashboards, portals", proof: "Primary backend stack" },
  { name: "MySQL / SQL", label: "Database design, reports, query optimization", proof: "Data-driven systems" },
  { name: "REST APIs", label: "Payments, trading data, CRMs and integrations", proof: "Automation-ready" },
  { name: "React.js", label: "Modern dashboards and dynamic interfaces", proof: "Frontend apps" },
  { name: "WordPress", label: "SEO-ready business websites and custom themes", proof: "CMS specialist" },
  { name: "Shopify", label: "Ecommerce UX, product logic, conversion fixes", proof: "Online stores" },
  { name: "SEO / Core Web Vitals", label: "Speed, structure, technical SEO foundations", proof: "Performance focus" },
  { name: "Git / GitHub", label: "Clean commits, collaboration and release control", proof: "Team workflow" },
  { name: "Hosting / cPanel", label: "Deployment, SSL, email, backups and stability", proof: "Launch support" }
];

const disciplines = [
  "Frontend delivery", "Laravel / PHP backend", "WordPress / Shopify", "APIs / business automation", "Speed / SEO readiness"
];

/** Practical tool descriptions replace the old arbitrary confidence scores. */
export function ResumeStackGraph() {
  return (
    <section className="section-pad unified-resume-stack">
      <div className="site-container">
        <SectionHeader eyebrow="Technical stack" title="Skills graph for Laravel, WordPress, Shopify and modern web development." description="A quick view of the tools I use to build fast websites, custom platforms, ecommerce stores, dashboards, APIs and SEO-ready web systems." />
        <div className="resume-stack-layout">
          <aside className="resume-stack-overview">
            <p className="site-kicker">Stack overview</p>
            <ul aria-label="Delivery disciplines">{disciplines.map(name => <li key={name}>{name}</li>)}</ul>
            <p className="resume-stack-focus">Main focus: clean UI, Laravel/PHP backend systems, WordPress and Shopify builds, API integrations, dashboards, database work, speed optimization and launch support.</p>
          </aside>
          <dl className="resume-stack-list">
            {stack.map((item, index) => (
              <Reveal key={item.name} delay={Math.min(index * .025, .2)} className="resume-stack-row">
                <dt><span className="resume-stack-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item.name}</dt>
                <dd><p>{item.label}</p><span>{item.proof}</span></dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
