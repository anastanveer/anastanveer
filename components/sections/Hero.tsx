import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="editorial-home-hero">
      <div className="site-container">
        <div className="editorial-hero-topline"><span>Independent developer · Dubai, UAE</span><span>UAE / United Kingdom / Canada</span></div>
        <div className="editorial-home-grid">
          <div className="editorial-home-copy">
            <p className="site-kicker">Built around your business</p>
            <h1>Custom software.<br />Practical AI.<br /><span>A clearer way to work.</span></h1>
            <p className="editorial-intro">I’m Anas Tanveer. I build business websites, ecommerce stores and software that connect your tools, reduce manual work and help your team serve customers.</p>
            <p className="editorial-home-note">Starting fresh or fixing an unfinished AI-built website? Let’s work out what your business actually needs.</p>
            <div className="editorial-home-actions"><Link className="site-button" href="/contact/">Discuss your project <ArrowUpRight size={18} /></Link><Link className="site-text-link" href="/case-studies/">See the work <ArrowUpRight size={18} /></Link></div>
            <p className="editorial-home-small">Share your problem, existing website or project brief. We’ll discuss scope before work starts.</p>
          </div>
          <aside className="editorial-founder" aria-label="Meet your developer">
            <div className="editorial-founder-photo"><Image src="/images/anas-resume.webp" alt="Anas Tanveer, independent software and web developer based in Dubai" width={700} height={700} priority fetchPriority="high" sizes="(max-width: 760px) 90vw, 35vw" /><span>One developer.<br />Direct communication.</span></div>
            <div className="editorial-founder-caption"><div><strong>Anas Tanveer</strong><span>Laravel · Shopify · WordPress · Next.js</span></div><Link href="/about/" aria-label="Meet Anas and see his background"><ArrowUpRight size={22} /></Link></div>
          </aside>
        </div>
        <div className="editorial-hero-bottom"><span>Software that fits the workflow.</span><Link href="/custom-software-development/">Business systems ↗</Link><Link href="/shopify-app-development/">Shopify & ecommerce ↗</Link><Link href="/ai-automation-dubai/">AI & integrations ↗</Link></div>
      </div>
    </section>
  );
}
