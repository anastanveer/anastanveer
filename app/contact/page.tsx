import type { Metadata } from "next";
import { ArrowUpRight, Clock, Linkedin, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { FAQ } from "@/components/sections/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/ui/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contactFaqItems } from "@/data/faqs";
import { profile } from "@/data/site";
import { jsonLdForPage, faqSchema, pageMetadata, pageTypeSchema } from "@/lib/seo";

const contactFaqs = contactFaqItems.map(({ q, a }) => ({ question: q, answer: a }));

export const metadata: Metadata = pageMetadata({
  title: "Contact Anas Tanveer | Web Developer Dubai, UK & Canada",
  description: "Get in touch with Anas Tanveer to hire a web developer in Dubai, UK or Canada for Laravel, WordPress, Shopify, React, Next.js, dashboards, ERP, CRM, SaaS, APIs and website speed fixes.",
  path: "/contact",
  extraKeywords: ["Hire Web Developer Dubai", "Contact Laravel Developer Dubai", "Hire Full Stack Developer UAE", "Web Developer for Hire Dubai", "Freelance Developer Dubai Contact", "Hire Web Developer London", "Hire Web Developer UK", "Hire Web Developer Canada", "Contact Laravel Developer UK", "Hire Shopify Developer Canada"]
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={jsonLdForPage("/contact")} id="contact-json-ld" />
      <JsonLd data={faqSchema(contactFaqs)} id="contact-faq-json-ld" />
      <JsonLd
        data={pageTypeSchema("ContactPage", "/contact", {
          name: "Contact Anas Tanveer — Hire a Web Developer in Dubai",
          description: "Contact Anas Tanveer to hire a web developer in Dubai for Laravel, WordPress, Shopify, ecommerce, dashboards, ERP, CRM, SaaS, APIs and website speed fixes."
        })}
        id="contact-page-type-json-ld"
      />
      <section className="section-pad page-start">
        <div className="mx-auto max-w-7xl px-5">
          <PageHero
            eyebrow="Contact"
            title="Tell Me the Web Problem You Need Solved."
            description="Send a project brief, role inquiry, agency collaboration request or direct client message with the current issue, goal, platform, timeline and required outcome."
            image="/images/contact-pricing.webp"
            imageAlt="Premium contact consultation visual"
            label="Available for Laravel, WordPress, Shopify, dashboards, ecommerce, API, ERP, SEO and speed problem solving."
            visualClassName="hidden md:block"
          />
          <div className="contact-availability">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-70 light:bg-emerald-500" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald light:bg-emerald-500" />
            </span>
            <p className="text-sm font-semibold text-emerald light:text-emerald-700">Currently available for new projects</p>
            <span className="hidden text-silver/30 light:text-slate-300 sm:block">|</span>
            <span className="flex items-center gap-2 text-sm text-silver/62 light:text-slate-500">
              <Clock size={14} /> Scope agreed before work starts
            </span>
          </div>
          <section aria-labelledby="project-next-steps-title" className="mt-6 rounded-2xl border border-white/15 p-5 text-white light:border-slate-200 light:text-slate-950 md:p-6">
            <h2 id="project-next-steps-title" className="font-display text-xl font-semibold">A clear first step for your project</h2>
            <ol className="mt-4 grid list-decimal gap-5 pl-5 text-base leading-relaxed lg:grid-cols-3 lg:gap-8">
              <li><strong>Send one problem.</strong> Describe the current platform, what is manual or broken, and the outcome you need. An approximate budget and target date help establish fit.</li>
              <li><strong>Confirm the first milestone.</strong> We discuss scope, access, deliverables, exclusions and the checks that show the work is ready.</li>
              <li><strong>Review the written proposal.</strong> Confirm pricing, dependencies, source ownership and support before development starts. Third-party costs are identified separately.</li>
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-silver/75 light:text-slate-600">For the first message, use an anonymised description. Keep passwords, customer records and confidential documents out of the enquiry form.</p>
            <a href="#project-enquiry" className="site-text-link mt-3 inline-flex min-h-11 items-center">Send a project enquiry <ArrowUpRight size={15} aria-hidden="true" /></a>
          </section>
          <section id="hiring-enquiries" aria-labelledby="hiring-enquiries-title" className="premium-card glass mt-6 rounded-2xl p-5 text-white light:text-slate-950">
            <h2 id="hiring-enquiries-title" className="font-display text-xl font-semibold">Hiring for your team?</h2>
            <p className="mt-2 text-base leading-relaxed">Review my CV and project experience, then email the role, employment type, location or remote arrangement, and your interview process. Client projects can use the project enquiry form below.</p>
            <div className="mt-4 flex flex-wrap gap-4">
              <a className="site-text-link" href="/resume/">Review experience and CV</a>
              <a className="site-text-link" href={`mailto:${profile.email}?subject=Software%20development%20role%20enquiry`}>Discuss a role by email</a>
              <a className="site-text-link" href="#project-enquiry">Discuss a client project</a>
            </div>
          </section>
          <div id="project-enquiry" className="mt-6 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <ContactForm />
            <aside className="editorial-contact-details mobile-rail grid gap-4 lg:block lg:space-y-4">
              <a className="premium-card glass group flex items-center gap-4 rounded-2xl p-4 md:gap-5 md:p-5" href="https://wa.me/971542435418">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-emerald/20 bg-emerald/10 text-emerald transition group-hover:scale-105 md:h-14 md:w-14"><MessageCircle /></span>
                <span><strong className="block text-base text-white light:text-slate-950 md:text-lg">WhatsApp</strong><span className="text-sm text-silver/70 light:text-slate-600">{profile.whatsapp}</span></span>
              </a>
              <a className="premium-card glass group flex items-center gap-4 rounded-2xl p-4 md:gap-5 md:p-5" href={`mailto:${profile.email}`}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan transition group-hover:scale-105 md:h-14 md:w-14"><Mail /></span>
                <span><strong className="block text-base text-white light:text-slate-950 md:text-lg">Email</strong><span className="text-sm text-silver/70 light:text-slate-600">{profile.email}</span></span>
              </a>
              <a className="premium-card glass group flex items-center gap-4 rounded-2xl p-4 md:gap-5 md:p-5" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-violet/20 bg-violet/10 text-violet transition group-hover:scale-105 md:h-14 md:w-14"><Linkedin /></span>
                <span><strong className="block text-base text-white light:text-slate-950 md:text-lg">LinkedIn</strong><span className="text-sm text-silver/70 light:text-slate-600">Connect with Anas</span></span>
              </a>
              <div className="premium-card glass flex items-center gap-4 rounded-2xl p-4 md:gap-5 md:p-5">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan md:h-14 md:w-14"><MapPin /></span>
                <span><strong className="block text-base text-white light:text-slate-950 md:text-lg">Dubai, UAE</strong><span className="text-sm text-emerald">Available for projects</span></span>
              </div>
            </aside>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#25D366]/22 bg-[#25D366]/8 light:border-emerald-300 light:bg-emerald-50">
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#25D366]/30 bg-[#25D366]/15 text-emerald light:text-emerald-600">
                  <PhoneCall size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white light:text-slate-950">Not ready to fill a form? Start with a free 20-min discovery call.</p>
                  <p className="text-xs text-silver/60 light:text-slate-500">Share a short brief and we’ll arrange a suitable time.</p>
                </div>
              </div>
              <a
                href="https://wa.me/971542435418?text=Hi%20Anas%2C%20I%27d%20like%20to%20book%20a%20free%2020-min%20discovery%20call%20to%20discuss%20my%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="site-button site-whatsapp-button"
              >
                <MessageCircle size={15} /> Book Free Call <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad pt-0">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeader eyebrow="FAQs" title="What clients ask before sending the first message." />
          <FAQ items={contactFaqItems} />
        </div>
      </section>
      <CTASection title="Ready to fix the problem properly?" text="Send the project details, desired outcome, timeline, platform, and current blockers. I’ll respond with practical direction, not generic promises." />
    </>
  );
}
