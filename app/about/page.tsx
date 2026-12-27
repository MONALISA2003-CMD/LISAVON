import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeading, Invitation } from "@/components/ui";
export const metadata: Metadata = pageMetadata("/about", "About", "Meet LISAVON, an independent technology and digital growth company serving Uganda and clients worldwide.");
export default function About() {
  return <><PageHeading label="About LISAVON" title="Intelligence in motion">An independent technology and digital growth company serving Uganda and clients worldwide.</PageHeading>
    <section className="wrap page-body prose"><h2>What we do</h2>
      <p>We bring software engineering, AI automation and digital marketing together to help organizations build useful systems and reach their audiences.</p>
      <h2>How we work</h2><p>We start with the problem, define measurable outcomes and agree on a practical scope. We document what we build and plan for testing, handover and ongoing support.</p>
      <h2>Learning at LISAVON</h2><p>Our academy learning paths introduce practical skills in AI, software development and digital marketing.</p>
    </section><Invitation /></>;
}
