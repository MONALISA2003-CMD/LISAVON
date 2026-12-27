import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Eyebrow, PageHeading } from "@/components/ui";
import { findInsight, insights } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return insights.map(item => ({ slug: item.slug })); }
export async function generateMetadata({ params }: Props) {
  const item = findInsight((await params).slug);
  return item ? pageMetadata("/insights/" + item.slug, item.title, item.summary) : {};
}
export default async function Insight({ params }: Props) {
  const item = findInsight((await params).slug);
  if (!item) notFound();
  return <><PageHeading label={item.category} title={item.title}>{item.summary}</PageHeading>
    <div className="wrap page-body"><article className="prose insight-body">
      <p className="hint">{item.reading}</p>
      {item.sections.map(section => <section key={section.title}>
        <h2>{section.title}</h2>{section.paragraphs.map(text => <p key={text}>{text}</p>)}
        {section.points.length > 0 && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
      </section>)}
      <div className="insight-next"><Eyebrow>Discuss your project</Eyebrow>
        <Button href={"/contact?service=" + item.service}>Talk to LISAVON</Button>
        <p><Link className="text-link" href={"/services/" + item.service}>Explore the service</Link></p>
        <Link className="text-link" href="/insights">All guides</Link>
      </div>
    </article></div></>;
}
