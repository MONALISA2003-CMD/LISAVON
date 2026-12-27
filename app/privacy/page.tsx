import type { Metadata } from "next";
import { PageHeading } from "@/components/ui";
export const metadata: Metadata = { title: "Privacy" };
export default function Privacy() {
  return <><PageHeading label="Information" title="Privacy information">How information submitted through this website is used.</PageHeading>
    <section className="wrap page-body prose">
      <h2>Information we collect</h2><p>When you submit an inquiry or register learning interest, we collect your name, email, selected service or track, and any project details, company or phone number you provide.</p>
      <h2>How we use it</h2><p>We use this information to respond, evaluate your request and manage follow-up. Our hosting, database and email providers may process the information to operate the service. We do not ask for passwords or sensitive documents.</p>
      <h2>Storage and choices</h2><p>Submissions are stored in our database for follow-up. To request access, correction or deletion, contact LISAVON through the contact details on the contact page.</p>
      <h2>Security</h2><p>We use access controls and technical safeguards appropriate to the service. No internet transmission or storage method can be guaranteed completely secure.</p>
    </section></>;
}
