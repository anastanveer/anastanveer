import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/faqs";
import { allFaqs } from "@/data/faqs";

export function FAQ({ items = allFaqs }: { items?: FaqItem[] }) {
  return <div className="site-faq">{items.map(faq => <details key={faq.q}><summary><span>{faq.q}</span><Plus size={19} aria-hidden="true" /></summary><p>{faq.a}</p></details>)}</div>;
}
