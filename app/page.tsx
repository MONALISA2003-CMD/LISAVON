import Link from "next/link";
import { Button, Eyebrow, HeroArt, Invitation } from "@/components/ui";
import { examples, groups, services } from "@/lib/catalog";

export default function Home() {
  return <>
    <section className="wrap hero">
      <div><Eyebrow>AI &amp; Digital Engineering</Eyebrow>
        <h1>Intelligence built for business.</h1>
        <p className="lead">LISAVON builds AI solutions, web and mobile software, and digital growth strategies for businesses in Uganda and worldwide.</p>
        <div className="actions"><Button href="/contact">Start a Project</Button><Button href="/services" secondary>Explore Services</Button></div>
      </div>
      <HeroArt />
    </section>
    <section className="section section-rule"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>What we do</Eyebrow><h2>Our capabilities.</h2></div>
        <p className="section-intro">From intelligent workflows to digital campaigns, we bring engineering and strategy together.</p></div>
      <div className="card-grid">
        {groups.map((group, i) => <article className="service-card" key={group}>
          <div className="card-meta"><span>0{i + 1}</span><span>Capability</span></div>
          <h3>{group}</h3>
          <ul className="capability-list">{services.filter(s => s.group === group).map(s => <li key={s.slug}><Link href={"/services/" + s.slug}>{s.title}</Link></li>)}</ul>
          <Link className="text-link" href={"/services#" + group.toLowerCase().split(" ")[0]}>Explore services ↗</Link>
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
    <Invitation />
  </>;
}
