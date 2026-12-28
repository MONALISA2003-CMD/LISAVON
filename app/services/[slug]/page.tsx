import { notFound } from "next/navigation";
import Link from "next/link";
import { Button, Eyebrow, Invitation, ServiceCard } from "@/components/ui";
import { findService, services } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { experiences } from "@/lib/service-experiences";
import { ServiceIntroduction, ServicePreview } from "@/components/studio-visuals";
import { ServiceArtwork } from "@/components/service-artwork";
import { ServiceWalkthrough } from "@/components/service-walkthrough";
import { ShowroomJourney } from "@/components/showroom-journey";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  return service ? pageMetadata("/services/" + service.slug, service.title, service.summary) : {};
}
export default async function ServiceDetail({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const experience = experiences[service.slug];
  if (!experience) notFound();
  const related = services.filter(s => s.group === service.group && s.slug !== service.slug).slice(0, 2);
  return <>
    <div className="wrap service-opening">
      <Eyebrow>{service.group} / {service.title}</Eyebrow>
      <h1>{experience.headline}</h1>
      <p className="lead">{service.summary}</p>
      <div className="actions"><Button href={"/contact?service=" + service.slug}>Discuss this project</Button>
        <a className="button button-outline" href="#example">Explore example</a></div>
    </div>
    <div className="wrap page-body">
      <ShowroomJourney key={service.slug} slug={service.slug} />
      <ServiceArtwork study={service.slug} />
      {service.slug === "paid-search" && <ServiceArtwork study="campaign-measurement" />}
      <div id="example"><ServicePreview slug={service.slug} experience={experience} /></div>
      <ServiceWalkthrough key={service.slug} slug={service.slug} />
      <div className="two-col service-scope">
        <section className="prose"><Eyebrow>The challenge</Eyebrow><h2>What we solve.</h2><p>{service.challenge}</p><p>{service.outcome}</p>
        </section>
        <section className="detail-panel"><Eyebrow>Scope</Eyebrow><h2>What we can deliver</h2>
          <ul>{service.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
        </section>
      </div>
      <ServiceIntroduction slug={service.slug} />
      <section className="delivery-strip"><Eyebrow>Delivery</Eyebrow><h2>From first conversation to handover.</h2>
        <ol>{["Discover your needs", "Agree scope", "Build and review", "Launch and support"].map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ol>
      </section>
      <section className="section"><div className="section-heading"><div><Eyebrow>Related services</Eyebrow><h2>Explore further.</h2></div><Link className="text-link" href="/services">All services ↗</Link></div>
        <div className="card-grid">{related.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}</div>
      </section>
    </div>
    <Invitation />
  </>;
}
