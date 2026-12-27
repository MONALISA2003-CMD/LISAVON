import { notFound } from "next/navigation";
import { Button, Eyebrow, PageHeading } from "@/components/ui";
import { examples } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return examples.map(e => ({ slug: e.slug })); }
export async function generateMetadata({ params }: Props) {
  const slug = (await params).slug;
  const item = examples.find(e => e.slug === slug);
  return item ? pageMetadata("/work/" + item.slug, item.title, item.summary) : { title: "Example" };
}
export default async function WorkDetail({ params }: Props) {
  const slug = (await params).slug;
  const item = examples.find(e => e.slug === slug);
  if (!item) notFound();
  return <><PageHeading label="Concept example" title={item.title}>{item.summary}</PageHeading>
    <div className="wrap page-body two-col"><div className="prose"><Eyebrow>Project approach</Eyebrow><h2>How we would build it.</h2>
      <p>This illustrative concept shows a possible delivery approach. Scope and outcomes depend on the client’s requirements.</p>
      <Button href={"/contact?service=" + item.service}>Discuss a similar project</Button></div>
      <div className="detail-panel"><h3>Proposed steps</h3><ol className="list-decimal pl-5">{item.approach.map(step => <li key={step}>{step}</li>)}</ol></div>
    </div></>;
}
