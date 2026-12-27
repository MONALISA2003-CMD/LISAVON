import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Service } from "@/lib/catalog";

export function Button({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link href={href} className={"button " + (secondary ? "button-outline" : "button-dark")}>
    {children}<span aria-hidden="true">↗</span>
  </Link>;
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}
export function PageHeading({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <div className="wrap page-heading"><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p className="lead">{children}</p></div>;
}
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return <article className="service-card">
    <div className="card-meta"><span>{String(index + 1).padStart(2, "0")}</span><span>{service.group}</span></div>
    <h3>{service.title}</h3><p>{service.summary}</p>
    <Link className="text-link" href={"/services/" + service.slug}>Explore service <span aria-hidden="true">↗</span></Link>
  </article>;
}
export function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <svg className="art-lines" viewBox="0 0 500 440" preserveAspectRatio="xMidYMid slice" fill="none">
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={"M " + (-170 + i * 15) + " 470 C " + (10 + i * 12) + " " + (80 - i * 8) + ", " + (320 + i * 14) + " " + (510 - i * 10) + ", 650 " + (50 + i * 14)} />)}
    </svg>
    <Image src="/brand/monogram-light.png" width={520} height={390} alt="" className="art-mark" priority />
    <div className="art-caption"><span>LISAVON</span><span>Intelligence in Motion</span></div>
  </div>;
}
export function Invitation() {
  return <section className="section"><div className="wrap"><div className="invitation">
    <div><Eyebrow>Start a conversation</Eyebrow><h2>Have a project in mind?</h2><p>Tell us about the challenge you want to solve.</p></div>
    <Button href="/contact" secondary>Start a Project</Button>
  </div></div></section>;
}
