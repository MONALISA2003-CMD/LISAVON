import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/lead-form";
import { PageHeading } from "@/components/ui";
import { tracks } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return tracks.map(t => ({ slug: t.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const track = tracks.find(t => t.slug === slug);
  return track ? pageMetadata("/academy/" + track.slug, track.title, track.summary) : { title: "Learning track" };
}
export default async function TrackPage({ params }: Props) {
  const { slug } = await params;
  const track = tracks.find(t => t.slug === slug);
  if (!track) notFound();
  return <><PageHeading label="Academy track" title={track.title}>{track.summary}</PageHeading>
    <div className="wrap page-body form-layout"><section className="detail-panel prose"><h2>Topics covered</h2><ul>{track.topics.map(t => <li key={t}>{t}</li>)}</ul>
      <Link className="text-link" href="/academy">All learning tracks</Link></section>
      <LeadForm mode="academy" selected={track.slug} />
    </div></>;
}
