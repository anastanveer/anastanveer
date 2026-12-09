import { ArtPresence } from "@/components/motion/ArtPresence";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextReveal, ParallaxMedia } from "@/components/motion";

export function CTASection({ title = "Have a web problem that needs a practical solution?", text = "Send the current issue, platform, goal, and timeline. I'll review the context and reply with a clear next step for Laravel, WordPress, Shopify, dashboards, APIs, SEO, speed, ecommerce, or custom web systems.", artwork = false }: { title?: string; text?: string; artwork?: boolean }) {
  return <section className={`contact-chapter${artwork ? " contact-chapter--material" : ""}`}><div className="site-container">{artwork && <div className="contact-material-art" aria-hidden="true"><ParallaxMedia amount={16} zoom={1}><ArtPresence variant="flight"><img src="/images/brand/next-step-700.webp" srcSet="/images/brand/next-step-400.webp 400w, /images/brand/next-step-700.webp 700w" sizes="(max-width: 767px) 85vw, 40vw" alt="" width={700} height={700} loading="lazy" decoding="async" /></ArtPresence></ParallaxMedia></div>}<p className="site-kicker">The next step</p><div className="contact-chapter-grid"><h2><TextReveal text={title} /></h2><div><p>{text}</p><div className="contact-actions"><Link className="site-button" href="/contact/">Discuss your project <ArrowUpRight size={18} /></Link><Link className="site-text-link" href="https://wa.me/971542435418">Start on WhatsApp <ArrowUpRight size={17} /></Link></div></div></div></div></section>;
}
