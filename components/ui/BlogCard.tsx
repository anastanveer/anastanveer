import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/data/site";
import { publishDate } from "@/lib/publishing";

export function BlogCard({ post }: { post: BlogPost; index?: number }) {
  const showProduct = post.image.startsWith("/images/packslip/") || post.image.startsWith("/images/Portfolio/");
  return <article className="editorial-blog-card">{showProduct && <Link href={`/blog/${post.slug}/`} aria-label={post.title}><Image src={post.image} alt={`${post.title} blog visual`} width={640} height={370} sizes="(max-width: 760px) 100vw, 33vw" /></Link>}<div><p className="site-kicker">{post.tag}</p><h3><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h3><p>{post.excerpt}</p><div className="editorial-blog-meta"><span>{post.readingTime}</span><time dateTime={post.publishedAt}>{publishDate(post.publishedAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Dubai"})}</time></div><Link href={`/blog/${post.slug}/`} className="site-text-link">Read solution <ArrowUpRight size={16} /></Link></div></article>;
}
