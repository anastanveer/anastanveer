import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { TextReveal, SignatureFrame, ParallaxMedia } from "@/components/motion";

export function Hero() {
  return (
    <section className="unified-hero visual-hero" aria-labelledby="home-title">
      <div className="site-container">
        <div className="hero-topline"><span>Independent developer · Dubai, UAE</span><span>UAE / United Kingdom / Canada</span></div>
        <div className="visual-hero-layout">
          <div className="visual-hero-copy">
            <p className="site-kicker">Built around your business</p>
            <h1 id="home-title"><TextReveal text="Custom software." className="visual-hero-line" /><TextReveal text="Practical AI." className="visual-hero-line" delay={.1} /><TextReveal text="A clearer way to work." className="visual-hero-line visual-hero-line--serif" delay={.2} /></h1>
            <p className="visual-hero-intro">I’m Anas Tanveer. I build business websites, ecommerce stores and software that connect your tools, reduce manual work and help your team serve customers.</p>
            <div className="visual-hero-actions"><Link href="/contact/" className="site-button">Discuss a Project <ArrowUpRight size={18} /></Link><Link href="#selected-work" className="site-text-link">Explore My Work <ArrowDown size={17} /></Link></div>
            <p className="visual-hero-note">Share your problem, existing website or project brief. We’ll discuss scope before work starts.</p>
          </div>
          <figure className="hero-product-scene" aria-label="Real software built by Anas Tanveer">
            <div className="hero-scene-heading"><span className="site-kicker">Ideas, made useful.</span><span>01—03 / Selected interfaces</span></div>
            <div className="hero-product-deck">
              <div className="hero-deck-grid" aria-hidden="true" />
              <Link prefetch={false} className="hero-product-layer hero-product-layer--erp" href="/case-studies/erp-operations-workflow-system-dubai/" aria-label="Explore the ERP operations workflow case study"><span>Business platform / Portfolio <ArrowUpRight size={13} /></span><Image src="/images/Portfolio/ERP/1.avif" alt="Existing business platform interface from Anas Tanveer’s portfolio" width={1100} height={619} fetchPriority="low" sizes="(max-width: 767px) 75vw, 450px" /></Link>
              <Link prefetch={false} className="hero-product-layer hero-product-layer--crm" href="/case-studies/business-finance-dashboard-analytics/" aria-label="Explore the business dashboard case study"><span>Dashboard / Connected workflows <ArrowUpRight size={13} /></span><Image src="/images/Portfolio/Crm/continentdispo/crm-main.avif" alt="Existing dashboard interface from Anas Tanveer’s portfolio" width={1100} height={619} fetchPriority="low" sizes="(max-width: 767px) 75vw, 450px" /></Link>
              <Link prefetch={false} className="hero-product-layer hero-product-layer--packslip" href="/case-studies/packslip-shopify-slips-fulfillment/" aria-label="Explore the published PackSlip Shopify app"><span>PackSlip / Published Shopify app <ArrowUpRight size={13} /></span><ParallaxMedia amount={18} zoom={1.015}><img src="/images/packslip/dispatch-hero-640.webp" srcSet="/images/packslip/dispatch-hero-640.webp 640w, /images/packslip/dispatch-hero-1000.webp 1000w, /images/packslip/dispatch-sample.webp 1319w" sizes="(max-width: 767px) 90vw, (max-width: 1199px) 42vw, 44vw" alt="Actual PackSlip Dispatch Desk with fictional sample orders from the existing test store" width={1319} height={655} fetchPriority="high" decoding="sync" /></ParallaxMedia></Link>
            </div>
            <figcaption>Real project screens. PackSlip uses fictional sample orders.</figcaption>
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
