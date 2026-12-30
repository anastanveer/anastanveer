import { preload } from "react-dom";
import { ArtPresence } from "@/components/motion/ArtPresence";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { TextReveal, SignatureFrame, ParallaxMedia } from "@/components/motion";

export function Hero() {
  preload("/images/brand/connected-clarity-800.avif", {
    as: "image",
    type: "image/avif",
    imageSrcSet: "/images/brand/connected-clarity-480.avif 480w, /images/brand/connected-clarity-800.avif 800w, /images/brand/connected-clarity-1200.avif 1200w",
    imageSizes: "(max-width: 767px) 90vw, (max-width: 900px) 580px, 44vw",
    fetchPriority: "high",
  });
  return (
    <section className="unified-hero visual-hero" aria-labelledby="home-title">
      <div className="site-container">
        <div className="hero-topline"><span>Independent developer · Dubai, UAE</span><span>UAE / United Kingdom / Canada</span></div>
        <div className="visual-hero-layout">
          <div className="visual-hero-copy">
            <p className="site-kicker">Built around your business</p>
            <h1 id="home-title"><TextReveal text="Custom software." className="visual-hero-line" /><TextReveal text="Practical AI." className="visual-hero-line" delay={.1} /><TextReveal text="A clearer way to work." className="visual-hero-line visual-hero-line--serif" delay={.2} /></h1>
            <p className="visual-hero-intro">I’m Anas Tanveer. I build business websites, ecommerce stores and software that connect your tools, reduce manual work and help your team serve customers.</p>
            <div className="visual-hero-actions"><Link href="/contact/#project-enquiry" className="site-button">Discuss a Project <ArrowUpRight size={18} /></Link><Link href="#selected-work" className="site-text-link">Explore My Work <ArrowDown size={17} /></Link></div>
            <p className="visual-hero-note">Share your problem, existing website or project brief. We’ll discuss scope before work starts.</p>
          </div>
          <figure className="hero-product-scene hero-art-scene" aria-label="Connected by design, custom concept artwork">
            <div className="hero-scene-heading"><span className="site-kicker">Ideas, made useful.</span><span>Connected by design</span></div>
            <ParallaxMedia className="hero-art-stage" amount={16} zoom={1}>
              <ArtPresence><picture className="hero-brand-picture"><source type="image/avif" srcSet="/images/brand/connected-clarity-480.avif 480w, /images/brand/connected-clarity-800.avif 800w, /images/brand/connected-clarity-1200.avif 1200w" sizes="(max-width: 767px) 90vw, (max-width: 900px) 580px, 44vw" /><img className="hero-brand-art" src="/images/brand/connected-clarity-800.webp" srcSet="/images/brand/connected-clarity-480.webp 480w, /images/brand/connected-clarity-800.webp 800w, /images/brand/connected-clarity-1200.webp 1200w" sizes="(max-width: 767px) 90vw, (max-width: 900px) 580px, 44vw" alt="A flowing sapphire glass ribbon connects a sculpted silver arc around a chrome sphere" width={1200} height={1200} fetchPriority="high" decoding="async" /></picture></ArtPresence>
            </ParallaxMedia>
            <figcaption className="hero-art-credit">Custom concept artwork · Connected systems, made clear.</figcaption>
            <div className="hero-project-proof">
              <p>Real project screens. PackSlip uses fictional sample orders.</p>
              <nav aria-label="Explore the real projects">
                <Link prefetch={false} href="/case-studies/packslip-shopify-slips-fulfillment/" aria-label="PackSlip: published Shopify app case study">PackSlip <ArrowUpRight size={12} /></Link>
                <Link prefetch={false} href="/case-studies/erp-operations-workflow-system-dubai/" aria-label="Business platform: ERP operations workflow case study">Business platform <ArrowUpRight size={12} /></Link>
                <Link prefetch={false} href="/case-studies/business-finance-dashboard-analytics/" aria-label="Dashboard: business finance case study">Dashboard <ArrowUpRight size={12} /></Link>
              </nav>
            </div>
          </figure>
          <div className="visual-hero-footnote">
            <figure className="hero-owner"><div className="hero-owner-image"><Image src="/images/anas-identity-128.webp" alt="Anas Tanveer, independent software and web developer based in Dubai" width={128} height={128} fetchPriority="low" sizes="64px" /><SignatureFrame variant="portrait" /></div><figcaption><strong>Anas Tanveer</strong><span>One developer. Direct communication.</span><Link href="/about/" aria-label="Meet Anas and see his background">Meet Anas <ArrowUpRight size={13} /></Link></figcaption></figure>
            <div><p className="visual-hero-stack">Laravel · Shopify · WordPress · Next.js</p><p className="visual-hero-secondary">Starting fresh or fixing an unfinished AI-built website? Let’s work out what your business actually needs.</p></div>
          </div>
        </div>
        <div className="hero-bottom"><span>Software that fits the workflow.</span><div><Link href="/custom-software-development/">Business systems ↗</Link><Link href="/shopify-app-development/">Shopify &amp; ecommerce ↗</Link><Link href="/ai-automation-dubai/">AI &amp; integrations ↗</Link></div></div>
      </div>
    </section>
  );
}
