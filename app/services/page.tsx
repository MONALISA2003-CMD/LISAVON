import Link from "next/link";
import { Eyebrow, Invitation, PageHeading } from "@/components/ui";
import { groups, services } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/services", "Services", "Explore LISAVON services in AI automation, software engineering and digital marketing.");
export default function Services() {
  return <>
    <PageHeading label="Capabilities" title="Our services">Explore AI, software engineering and digital growth services built around your business needs.</PageHeading>
    <div className="wrap page-body">{groups.map((group, index) => <section className="service-chapter section section-rule" key={group} id={group.toLowerCase().split(" ")[0]}>
      <div className="chapter-title"><Eyebrow>Service area 0{index + 1}</Eyebrow><h2>{group}</h2></div>
      <div className="chapter-list">{services.filter(s => s.group === group).map((service, i) => <article key={service.slug}>
        <span className="capability-number">0{i + 1}</span>
        <div><h3><Link href={"/services/" + service.slug}>{service.title}</Link></h3><p>{service.summary}</p></div>
        <Link className="chapter-link" href={"/services/" + service.slug} aria-label={"Explore service: " + service.title}>Explore service <span aria-hidden="true">↗</span></Link>
      </article>)}</div>
    </section>)}</div>
    <Invitation />
  </>;
}
