import Link from "next/link";
import { Invitation, PageHeading } from "@/components/ui";
import { examples } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { projectPreviews } from "@/lib/project-previews";
export const metadata = pageMetadata("/work", "Work & examples", "Explore illustrative LISAVON solution concepts for knowledge assistants, inventory and digital growth.");
export default function Work() {
  return <><PageHeading label="Work" title="Solutions in practice">Explore illustrative solution concepts and the approach behind them.</PageHeading>
    <div className="wrap page-body card-grid">{examples.map((item, i) => <article className="service-card" key={item.slug}>
      <div className="card-meta"><span>0{i + 1}</span><span>Concept example</span></div>
      <h3>{item.title}</h3><p>{item.summary}</p><Link className="text-link" href={"/work/" + item.slug}>View approach ↗</Link>
    </article>)}</div>
    <section className="wrap section" aria-labelledby="live-previews">
      <div className="section-heading"><div><p className="eyebrow">Project previews</p>
        <h2 id="live-previews">Explore live applications.</h2></div></div>
      <div className="card-grid">{projectPreviews.map((project, i) => <article className="service-card" key={project.name}>
        <div className="card-meta"><span>0{i + 1}</span><span>{project.category}</span></div>
        <h3>{project.name}</h3><p>{project.description}</p>
        <a className="text-link" href={project.url} rel="noopener noreferrer">Open Render preview <span aria-hidden="true">↗</span></a>
      </article>)}</div>
    </section><Invitation /></>;
}
