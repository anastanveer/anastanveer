import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { seoServicePages } from "@/data/seo-pages";
import { navItems, profile } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer-top"><p className="site-kicker">Have something in mind?</p><Link href="/contact/">Let’s make it work.<ArrowUpRight aria-hidden="true" /></Link></div>
        <div className="site-footer-grid">
          <div><Link href="/" className="site-footer-name" aria-label="Anas Tanveer home">Anas Tanveer<span>.</span></Link><p>Dubai-based full-stack web problem solver for Laravel platforms, WordPress business websites, Shopify stores, dashboards, ERP workflows, APIs, website speed, and SEO-ready digital systems.</p><a href={`mailto:${profile.email}`}>{profile.email}</a><a href="https://wa.me/971542435418">WhatsApp ↗</a><span>Dubai, UAE · Working remotely with UK & Canadian teams</span></div>
          <div><h2>Explore</h2>{navItems.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
          <div><h2>Development</h2>{seoServicePages.slice(0,8).map(item => <Link key={item.slug} href={`/${item.slug}/`}>{item.navLabel}</Link>)}</div>
          <div><h2>Background & details</h2><a href={profile.companyUrl} target="_blank" rel="noreferrer">ARS Developer Ltd ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn Profile ↗</a><a href={profile.portfolio}>anastanveer.com</a><Link href="/testimonials/">Client feedback</Link><Link href="/free-website-audit/">Free Website Audit</Link><Link href="/privacy-policy/">Privacy Policy</Link><Link href="/terms/">Terms of Use</Link><Link href="/disclaimer/">Disclaimer</Link></div>
        </div>
        <div className="site-footer-bottom"><span>© 2026 Anas Tanveer</span><span>Thoughtful development. Clear communication.</span><a href="#main-content">Back to content ↑</a></div>
      </div>
    </footer>
  );
}
