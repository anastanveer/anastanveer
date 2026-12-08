import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function CTASection({ title = "Have a web problem that needs a practical solution?", text = "Send the current issue, platform, goal, and timeline. I'll review the context and reply with a clear next step for Laravel, WordPress, Shopify, dashboards, APIs, SEO, speed, ecommerce, or custom web systems." }: { title?: string; text?: string }) {
  return <section className="editorial-cta section-pad"><div className="site-container editorial-cta-inner"><div><p className="site-kicker">The next step</p><h2>{title}</h2><p>{text}</p></div><div className="editorial-cta-actions"><Link className="site-button" href="/contact/">Discuss your project <ArrowUpRight size={17} /></Link><a className="site-text-link" href="https://wa.me/971542435418">Start on WhatsApp <ArrowUpRight size={16} /></a></div></div></section>;
}
