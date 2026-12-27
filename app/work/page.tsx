import Link from "next/link";
import { Invitation, PageHeading } from "@/components/ui";
import { examples } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/work", "Work & examples", "Explore illustrative LISAVON solution concepts for knowledge assistants, inventory and digital growth.");
export default function Work() {
  return <><PageHeading label="Work" title="Solutions in practice">Explore illustrative solution concepts and the approach behind them.</PageHeading>
    <div className="wrap page-body card-grid">{examples.map((item, i) => <article className="service-card" key={item.slug}>
      <div className="card-meta"><span>0{i + 1}</span><span>Concept example</span></div>
      <h3>{item.title}</h3><p>{item.summary}</p><Link className="text-link" href={"/work/" + item.slug}>View approach ↗</Link>
    </article>)}</div><Invitation /></>;
}
