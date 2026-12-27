import { Eyebrow, Invitation, PageHeading, ServiceCard } from "@/components/ui";
import { groups, services } from "@/lib/catalog";
export const metadata = { title: "Services" };
export default function Services() {
  return <>
    <PageHeading label="Capabilities" title="Our services">Explore AI, software engineering and digital growth services built around your business needs.</PageHeading>
    <div className="wrap page-body">{groups.map(group => <section className="section section-rule" key={group} id={group.toLowerCase().split(" ")[0]}>
      <Eyebrow>Service area</Eyebrow><h2>{group}</h2>
      <div className="card-grid">{services.filter(s => s.group === group).map((service, i) => <ServiceCard key={service.slug} service={service} index={i} />)}</div>
    </section>)}</div>
    <Invitation />
  </>;
}
