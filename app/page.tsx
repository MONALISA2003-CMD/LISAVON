import Link from "next/link";
import { Button, Eyebrow, Invitation } from "@/components/ui";
import { CapabilityIndex, StudioHero } from "@/components/studio-visuals";
import { WorkStudy } from "@/components/work-study";
import { ServiceArtwork } from "@/components/service-artwork";
import { ServiceFinder } from "@/components/service-finder";
import { ShowroomTour } from "@/components/showroom-tour";
import { examples } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { insights } from "@/lib/insights";

export const metadata = pageMetadata("/", "AI & Digital Engineering", "LISAVON builds websites, apps and AI tools and helps businesses reach customers through search and social media.");

export default function Home() {
  return <>
    <section className="wrap hero studio-opening">
      <div><Eyebrow>AI &amp; Digital Engineering</Eyebrow>
        <h1>Intelligence engineered. Growth realized.</h1>
        <p className="lead">LISAVON builds intelligent software, connected workflows and digital campaigns that help businesses work better and reach their customers.</p>
        <div className="actions"><Button href="/contact">Start a Project</Button><Button href="/services" secondary>Explore Services</Button></div>
        <ShowroomTour />
      </div>
      <StudioHero />
    </section>
    <section className="section section-rule"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>What we do</Eyebrow><h2>Our services.</h2></div>
        <p className="section-intro">Choose an area to explore the services and see how they work.</p></div>
      <CapabilityIndex artworks={[
        <ServiceArtwork key="ai" study="ai-automation" />,
        <ServiceArtwork key="software" study="software" />,
        <ServiceArtwork key="digital" study="digital" />
      ]} />
    </div></section>
    <section className="section section-rule"><div className="wrap"><ServiceFinder /></div></section>
    <section className="section section-rule"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>Solutions in practice</Eyebrow><h2>Explore the possibilities.</h2></div><Button href="/work" secondary>View Work</Button></div>
      <div className="card-grid">{examples.map((item, i) => <article className="service-card work-card" key={item.slug}>
        <WorkStudy slug={item.slug} />
        <div className="card-meta"><span>0{i + 1}</span><span>Concept example</span></div>
        <h3>{item.title}</h3><p>{item.summary}</p><Link className="text-link" href={"/work/" + item.slug}>View approach ↗</Link>
      </article>)}</div>
    </div></section>
    <section className="section section-rule"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>How we work</Eyebrow><h2>From discovery to delivery.</h2></div></div>
      <div className="process">{[
        ["Discover", "Understand your challenge"], ["Plan", "Agree scope and outcomes"], ["Build", "Develop and test"], ["Launch", "Release with support"], ["Improve", "Review and refine"]
      ].map(([title, copy], i) => <div className="step" key={title}><strong>0{i + 1} / {title}</strong><span>{copy}</span></div>)}</div>
    </div></section>
    <section className="section section-rule"><div className="wrap section-heading">
      <div><Eyebrow>Learning</Eyebrow><h2>LISAVON Academy.</h2><p className="section-intro">Build practical skills in AI, software development and digital marketing.</p></div>
      <Button href="/academy" secondary>Explore Academy</Button>
    </div></section>
    <section className="section section-rule"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>From LISAVON</Eyebrow><h2>Practical guides.</h2></div>
        <Link className="text-link" href="/insights">All guides ↗</Link></div>
      <div className="insight-list">{insights.map(item => <article key={item.slug}>
        <p className="eyebrow">{item.category}</p><h3><Link href={"/insights/" + item.slug}>{item.title} ↗</Link></h3>
        <p>{item.summary}</p>
      </article>)}</div>
    </div></section>
    <Invitation />
  </>;
}
