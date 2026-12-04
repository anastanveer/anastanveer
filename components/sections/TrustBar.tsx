import Link from "next/link";
import { ArrowUpRight, FileText, MessageSquare, UserRound } from "lucide-react";

const sources = [
  { icon: UserRound, title: "Know who you’re hiring", detail: "Background, experience & contact details", href: "/about/" },
  { icon: FileText, title: "Look through the work", detail: "Project screenshots & technical decisions", href: "/case-studies/" },
  { icon: MessageSquare, title: "Read client feedback", detail: "Selected reviews with the source linked", href: "/testimonials/" }
];

export function TrustBar() {
  return (
    <section className="border-b border-white/10 light:border-slate-200" aria-label="Check the work and background">
      <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 md:grid-cols-3 md:divide-x md:divide-y-0 light:divide-slate-200">
        {sources.map(({ icon: Icon, title, detail, href }) => <Link key={href} href={href} className="group flex min-w-0 items-center gap-3 py-5 md:px-5 md:first:pl-0 md:last:pr-0"><Icon size={20} className="shrink-0 text-cyan light:text-blue-700" /><span className="min-w-0"><span className="block text-sm font-semibold text-white group-hover:text-cyan light:text-slate-950 light:group-hover:text-blue-700">{title}</span><span className="mt-1 block text-xs leading-5 text-silver/65 light:text-slate-600">{detail}</span></span><ArrowUpRight size={15} className="ml-auto shrink-0 text-silver/50 light:text-slate-500" /></Link>)}
      </div>
    </section>
  );
}
