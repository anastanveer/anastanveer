import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/motion";

export function CTASection({ title = "Have a web problem that needs a practical solution?", text = "Send the current issue, platform, goal, and timeline. I'll review the context and reply with a clear next step for Laravel, WordPress, Shopify, dashboards, APIs, SEO, speed, ecommerce, or custom web systems." }: { title?: string; text?: string }) {
  return <section className="contact-chapter"><div className="site-container"><p className="site-kicker">The next step</p><div className="contact-chapter-grid"><h2><TextReveal text={title} /></h2><div><p>{text}</p><div className="contact-actions"><Link className="site-button" href="/contact/">Discuss your project <ArrowUpRight size={18} /></Link><Link className="site-text-link" href="https://wa.me/971542435418">Start on WhatsApp <ArrowUpRight size={17} /></Link></div></div></div></div></section>;
}
