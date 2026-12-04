import Link from "next/link";

export function AutomationOverview() {
  return (
    <section className="section-pad pt-0" aria-labelledby="automation-heading">
      <div className="mx-auto max-w-7xl px-5">
        <div className="rounded-2xl border border-cyan/20 bg-cyan/5 p-6 light:border-blue-200 light:bg-blue-50 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan light:text-blue-700">Practical development / UAE, UK & Canada</p>
          <h2 id="automation-heading" className="mt-3 font-display text-2xl font-semibold text-white light:text-slate-950">What needs to work better in your business?</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-silver/80 light:text-slate-700">An unfinished AI-built site, unanswered enquiries or disconnected business tools each need a different solution. Choose the problem, review the relevant work and start with a clear scope.</p>
          <Link href="/custom-software-development/" className="mt-5 inline-block text-base font-semibold text-cyan underline underline-offset-4 light:text-blue-700">Explore custom software development: ERP, CRM, portals and dashboards</Link>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { title: "Your AI-built site is not ready", text: "Review broken forms, mobile layouts, indexing and missing backend work before launch.", href: "/fix-ai-generated-website/", label: "Website repair and launch help" },
              { title: "Customers need useful answers", text: "Evaluate an assistant with approved sources, CRM handoff and a clear route to your team.", href: "/ai-chatbot-integration/", label: "AI assistant integration" },
              { title: "Your team repeats manual tasks", text: "Connect enquiries, follow-up tasks, documents and reporting through a scoped workflow.", href: "/ai-automation-dubai/", label: "Business automation" }
            ].map((item) => (
              <div key={item.href} className="rounded-xl border border-white/10 p-5 light:border-blue-200 light:bg-white">
                <h3 className="font-display text-lg font-semibold text-white light:text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-silver/80 light:text-slate-700">{item.text}</p>
                <Link href={item.href} className="mt-4 inline-block text-sm font-semibold text-cyan underline underline-offset-4 light:text-blue-700">{item.label}</Link>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-cyan light:text-blue-700" aria-label="Business markets">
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
