import { ArrowUpRight } from "lucide-react";
import { testimonials } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ReviewRail } from "@/components/ui/ReviewRail";
import { Reveal } from "@/components/animations/Reveal";

export function Testimonials({ compact = false }: { compact?: boolean }) {
  const reviews = testimonials.map((review,index) => <Reveal key={`${review.name}-${index}`} delay={(index % 2) * .08}><figure><div className="review-top"><span>0{index + 1} / {review.service}</span><span>{review.rating.toFixed(1)} / 5</span></div><blockquote>“{review.text}”</blockquote><figcaption><div><strong>{review.name}</strong><span>{review.flag} {review.location}{review.isRepeat ? " · Repeat" : ""}</span></div><a href="https://www.fiverr.com/anasjutt244" aria-label={`Review source for ${review.name}`}><ArrowUpRight size={19} /></a></figcaption><p className="review-source">Verified client review</p></figure></Reveal>);
  return <section className="section-pad reviews-chapter"><div className="site-container"><SectionHeader eyebrow="Client Reviews" title="What clients say" /><div className="review-context"><p><strong>4.9 / 5</strong><span>average of 6 selected reviews</span></p><p>Read all current feedback on <a href="https://www.fiverr.com/anasjutt244">Anas Tanveer’s Fiverr profile</a>.</p></div>{compact ? <ReviewRail count={testimonials.length}>{reviews}</ReviewRail> : <div className="review-grid">{reviews}</div>}</div></section>;
}
