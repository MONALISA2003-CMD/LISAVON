import { notFound } from "next/navigation";
import Link from "next/link";
import { Button, Eyebrow, Invitation, PageHeading, ServiceCard } from "@/components/ui";
import { findService, services } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  return service ? pageMetadata("/services/" + service.slug, service.title, service.summary) : {};
}
export default async function ServiceDetail({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const related = services.filter(s => s.group === service.group && s.slug !== service.slug).slice(0, 2);
  return <>
    <PageHeading label={service.group} title={service.title}>{service.summary}</PageHeading>
    <div className="wrap page-body">
      <div className="two-col">
        <section className="prose"><Eyebrow>The challenge</Eyebrow><h2>Built around your needs.</h2><p>{service.challenge}</p><p>{service.outcome}</p>
          <Button href={"/contact?service=" + service.slug}>Discuss this service</Button>
        </section>
        <section className="detail-panel"><Eyebrow>Scope</Eyebrow><h2>What we can deliver</h2>
          <ul>{service.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
        </section>
      </div>
      <section className="section"><div className="section-heading"><div><Eyebrow>Related services</Eyebrow><h2>Explore further.</h2></div><Link className="text-link" href="/services">All services ↗</Link></div>
        <div className="card-grid">{related.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}</div>
      </section>
    </div>
    <Invitation />
  </>;
}
