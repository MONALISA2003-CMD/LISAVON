import Link from "next/link";
import { Button, Eyebrow, HeroArt, Invitation } from "@/components/ui";
import { examples, groups, services } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { insights } from "@/lib/insights";

export const metadata = pageMetadata("/", "AI & Digital Engineering", "LISAVON builds websites, apps and AI tools and helps businesses reach customers through search and social media.");

export default function Home() {
  return <>
    <section className="wrap hero">
      <div><Eyebrow>AI &amp; Digital Engineering</Eyebrow>
        <h1>Build the tools your business needs.</h1>
        <p className="lead">We build websites, apps and AI tools for teams in Uganda and beyond. We also help businesses reach customers through search and social media.</p>
        <div className="actions"><Button href="/contact">Start a Project</Button><Button href="/services" secondary>Explore Services</Button></div>
      </div>
      <HeroArt />
    </section>
    <section className="section section-rule"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>What we do</Eyebrow><h2>Our services.</h2></div>
        <p className="section-intro">Explore the tools and campaigns we can build for your business.</p></div>
      <div className="service-index">
        {groups.map((group, i) => <article className="service-card" key={group}>
          <span className="index-number">0{i + 1}</span>
          <h3>{group}</h3>
          <ul className="capability-list">{services.filter(s => s.group === group).map(s => <li key={s.slug}><Link href={"/services/" + s.slug}>{s.title}</Link></li>)}</ul>
        </article>)}
      </div>
    </div></section>
    <section className="section section-rule"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>Solutions in practice</Eyebrow><h2>Explore the possibilities.</h2></div><Button href="/work" secondary>View Work</Button></div>
      <div className="card-grid">{examples.map((item, i) => <article className="service-card" key={item.slug}>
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
