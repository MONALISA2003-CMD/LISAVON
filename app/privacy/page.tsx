import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeading } from "@/components/ui";
export const metadata: Metadata = pageMetadata("/privacy", "Privacy", "Read how LISAVON handles project inquiries, learning interest and optional website measurement.");
export default function Privacy() {
  return <><PageHeading label="Information" title="Privacy information">How information submitted through this website is used.</PageHeading>
    <section className="wrap page-body prose">
      <h2>Information we collect</h2><p>When you submit an inquiry or register learning interest, we collect your name, email and selected service or track. You may also share project details, company, country, budget, phone number and a preferred way to hear from us.</p>
      <h2>How we use it</h2><p>We use this information to respond, evaluate your request and stay in touch about it. Our hosting, database and email providers may process the information to operate the service. We do not ask for passwords or sensitive documents.</p>
      <h2>Optional measurement</h2><p>If you allow it through Privacy choices in the footer, we count page visits and form activity. These counts do not include your name, email or form contents. We keep measurement events for up to 30 days during routine cleanup. You can change your choice at any time.</p>
      <p>You can separately allow us to attach a recognized campaign source to your request. This helps us understand which outreach leads to useful conversations. The source is stored with your request and follows the same retention process.</p>
      <h2>Storage and choices</h2><p>We store submissions so we can respond to your request. To request access, correction or deletion, contact LISAVON through the contact page.</p>
      <h2>Security</h2><p>We use access controls and technical safeguards appropriate to the service. No internet transmission or storage method can be guaranteed completely secure.</p>
    </section></>;
}
