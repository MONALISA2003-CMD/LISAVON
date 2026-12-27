import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LeadForm } from "@/components/lead-form";
import { PageHeading, Eyebrow } from "@/components/ui";
import { tracks } from "@/lib/catalog";
export const metadata: Metadata = pageMetadata("/academy", "Academy", "Explore practical learning paths in AI, software development and digital marketing at LISAVON Academy.");
export default function Academy() {
  return <><PageHeading label="LISAVON Academy" title="Build practical skills">Explore learning paths in AI, software development and digital marketing.</PageHeading>
    <section className="wrap"><div className="card-grid">{tracks.map((track, i) => <article className="service-card" key={track.slug}>
      <div className="card-meta">Track 0{i + 1}</div><h2>{track.title}</h2><p>{track.summary}</p>
      <Link className="text-link" href={"/academy/" + track.slug}>Explore track ↗</Link>
    </article>)}</div></section>
    <section className="section wrap form-layout"><div><Eyebrow>Learning interest</Eyebrow><h2>Stay in touch</h2><p className="section-intro">Register your interest in a track. We will contact you about suitable learning opportunities.</p></div><LeadForm mode="academy" /></section>
  </>;
}
