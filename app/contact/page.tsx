import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LeadForm } from "@/components/lead-form";
import { EmailContact } from "@/components/measurement";
import { PageHeading } from "@/components/ui";
import { findService } from "@/lib/catalog";
export const metadata: Metadata = pageMetadata("/contact", "Start a Project", "Tell LISAVON about your software, AI or digital marketing project and discuss the next steps.");
export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const selected = service && findService(service) ? service : "";
  return <><PageHeading label="Contact" title="Tell us about your project">Share your goals, challenges and the kind of support you need.</PageHeading>
    <div className="wrap page-body form-layout"><LeadForm mode="inquiry" selected={selected} />
      <aside className="detail-panel prose"><h2>What happens next</h2><p>We review your request and use your email to discuss scope, priorities and next steps.</p>
        <ul><li>Describe the problem and your desired outcome.</li><li>Include any important timelines or constraints.</li><li>Leave out passwords and sensitive documents.</li></ul>
        {process.env.CONTACT_EMAIL && <p>Email <EmailContact email={process.env.CONTACT_EMAIL} /></p>}
      </aside>
    </div></>;
}
