import Link from "next/link";
import { PageHeading, Invitation } from "@/components/ui";
import { insights } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/insights", "Insights", "Practical guides to business websites, automation and knowledge assistants from LISAVON.");
export default function Insights() {
  return <><PageHeading label="LISAVON insights" title="Guides for your next project">Practical notes for business owners and teams planning their next website or technology project.</PageHeading>
    <section className="wrap page-body insight-list">{insights.map(item => <article key={item.slug}>
      <p className="eyebrow">{item.category} · {item.reading}</p>
      <h2><Link href={"/insights/" + item.slug}>{item.title}</Link></h2><p>{item.summary}</p>
      <Link className="text-link" href={"/insights/" + item.slug}>Read the guide ↗</Link>
    </article>)}</section><Invitation /></>;
}
