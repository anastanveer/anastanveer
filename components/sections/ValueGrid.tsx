import { Reveal } from "@/components/animations/Reveal";
import { industries, valueBlocks } from "@/data/site";

export function ValueGrid() {
  return <div className="value-list">{valueBlocks.map((block,index) => <Reveal key={block.title} delay={index * .06}><article><span className="site-kicker">0{index + 1}</span><h3>{block.title}</h3><p>{block.text}</p></article></Reveal>)}<div className="industries-line"><h3>Industries I Work With</h3><div>{industries.map(industry => <span key={industry}>{industry}</span>)}</div></div></div>;
}
