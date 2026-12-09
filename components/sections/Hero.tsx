import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { TextReveal, SignatureFrame, ParallaxMedia } from "@/components/motion";

export function Hero() {
  return (
    <section className="unified-hero" aria-labelledby="home-title">
      <div className="site-container">
        <div className="hero-topline"><span>Independent developer · Dubai, UAE</span><span>UAE / United Kingdom / Canada</span></div>
        <div className="hero-type-stage">
          <p className="site-kicker hero-kicker">Built around your business</p>
          <h1 id="home-title">
            <TextReveal text="Custom software." className="hero-line" />
            <TextReveal text="Practical AI." className="hero-line" delay={.1} />
            <TextReveal text="A clearer way to work." className="hero-line hero-line--serif" delay={.2} />
          </h1>
          <figure className="hero-identity">
            <div className="hero-identity-image">
              <ParallaxMedia amount={9} zoom={1.025}><Image src="/images/anas-resume.webp" alt="Anas Tanveer, independent software and web developer based in Dubai" width={700} height={700} priority fetchPriority="high" sizes="(max-width: 767px) 160px, 260px" /></ParallaxMedia>
              <SignatureFrame variant="portrait" />
              <span className="identity-coordinate" aria-hidden="true">AT—01 / DXB</span>
            </div>
            <figcaption><div><strong>Anas Tanveer</strong><span>One developer. Direct communication.</span></div><Link href="/about/" aria-label="Meet Anas and see his background"><ArrowUpRight size={22} /></Link></figcaption>
          </figure>
        </div>
        <div className="hero-context-grid">
          <p className="hero-stack">Laravel · Shopify · WordPress · Next.js</p>
          <div className="hero-context"><p>I’m Anas Tanveer. I build business websites, ecommerce stores and software that connect your tools, reduce manual work and help your team serve customers.</p><p className="hero-note">Starting fresh or fixing an unfinished AI-built website? Let’s work out what your business actually needs.</p></div>
          <div className="hero-actions"><Link href="/contact/" className="site-button">Discuss a Project <ArrowUpRight size={18} /></Link><Link href="#selected-work" className="site-text-link">Explore My Work <ArrowDown size={17} /></Link><p>Share your problem, existing website or project brief. We’ll discuss scope before work starts.</p></div>
        </div>
        <div className="hero-bottom"><span>Software that fits the workflow.</span><div><Link href="/custom-software-development/">Business systems ↗</Link><Link href="/shopify-app-development/">Shopify & ecommerce ↗</Link><Link href="/ai-automation-dubai/">AI & integrations ↗</Link></div></div>
      </div>
    </section>
  );
}
