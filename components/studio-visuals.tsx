"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import type { Experience } from "@/lib/service-experiences";
import { experiences } from "@/lib/service-experiences";
import { groups, services } from "@/lib/catalog";
import { serviceGuides } from "@/lib/service-guide";
import { ProcessLab } from "./process-lab";
import { ShowroomScene } from "./showroom-scene";

const studioViews = [
  { word: "AI", title: "AI & Automation", copy: "Give your team time back with connected workflows and useful assistants.", anchor: "ai" },
  { word: "Web", title: "Software Engineering", copy: "Build websites, apps and systems around the way your business works.", anchor: "software" },
  { word: "Reach", title: "Digital Growth", copy: "Help the right customers discover you through search and social campaigns.", anchor: "digital" }
];

export function StudioHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacted, setInteracted] = useState(false);
  useEffect(() => {
    if (paused || interacted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive(value => (value + 1) % studioViews.length), 9000);
    return () => window.clearInterval(timer);
  }, [paused, interacted]);
  const view = studioViews[active];
  return <div className={"studio-hero scene-" + active + (paused ? " motion-paused" : "")}>
    <div className="scene-top"><span>Studio studies</span><span>0{active + 1} / 03</span></div>
    <div className="scene-art brand-scene">
      <svg viewBox="0 0 480 340" className="scene-curves" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M ${-95 + i * 7} 355 C ${30 + i * 6} ${-90 + i * 9}, ${245 + i * 7} ${450 - i * 8}, 535 ${-40 + i * 10}`} />)}
      </svg>
      <div className="hero-brand-lockup">
        <Image src="/brand/monogram-ink.png" width={520} height={390} alt="" className="hero-monogram" priority />
        <Image src="/brand/wordmark-ink.png" width={995} height={158} alt="LISAVON" className="hero-wordmark" priority />
      </div>
    </div>
    <ShowroomScene area={active} />
    <div className="hero-product-preview" key={view.anchor}>
      <div className="hero-product-header"><span>Studio workspace</span><span>0{active + 1}</span></div>
      <strong>{["Customer inquiry", "Product workspace", "Campaign overview"][active]}</strong>
      <div className="hero-product-rows">
        {[
          [["Received", "Hotel booking website"], ["Review", "Team approval"], ["Complete", "Reply sent"]],
          [["Web", "Booking website"], ["Mobile", "Ride booking app"], ["System", "Orders and stock"]],
          [["Search", "Service page"], ["Social", "Menu campaign"], ["Inquiry", "Contact received"]]
        ][active].map(([label, detail], i) => <div key={label}><i className={"preview-dot dot-" + i} /><span><small>{label}</small>{detail}</span></div>)}
      </div>
    </div>
    <div className="scene-bottom">
      <div className="scene-tabs" aria-label="Explore studio capabilities">
        {studioViews.map((item, i) => <button type="button" key={item.title} aria-pressed={active === i} onClick={() => { setInteracted(true); setActive(i); }}>0{i + 1} <span>{item.title}</span></button>)}
      </div>
      <button className="motion-control" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Resume motion" : "Pause motion"}</button>
    </div>
    <div className="scene-description"><span>{view.copy}</span><a href={"#explore-" + view.anchor} onClick={() => window.dispatchEvent(new CustomEvent("lisavon:area", { detail: active }))}>Explore <span aria-hidden="true">↗</span></a></div>
  </div>;
}

function CapabilityArt({ area }: { area: number }) {
  return <div className={"cap-art cap-art-" + area} aria-hidden="true">
    {area === 0 ? <>
      <div className="art-node">Request</div><span className="art-connector" /><div className="art-node art-primary">AI review</div><span className="art-connector" /><div className="art-node">Action</div>
    </> : area === 1 ? <>
      <div className="art-browser"><i /><b /><b /></div>
      <div className="art-phone"><i /><b /><b /></div>
      <div className="art-dashboard"><i /><b /><b /><b /></div>
      <span className="art-label">Web · Mobile · Systems</span>
    </> : <>
      <div className="art-search">Search <i /></div>
      <div className="art-social"><i /><b /><b /></div>
      <div className="art-growth"><svg viewBox="0 0 100 50" fill="none"><path d="M2 44 C20 43 23 27 42 31 S70 15 98 5" stroke="currentColor" strokeWidth="3" /></svg></div>
      <span className="art-label">Search · Social · Ads</span>
    </>}
  </div>;
}

function PreviewSurface({ kind, value, label, scenario, step }: { kind: string; value: string; label: string; scenario: string; step: number }) {
  const mobile = kind === "mobile-apps";
  const document = kind === "rag-assistants";
  const conversation = kind === "ai-assistants";
  const marketing = ["seo", "social-media", "paid-search"].includes(kind);
  const system = ["business-systems", "api-development", "web-development"].includes(kind);
  const variant = mobile ? "phone" : document ? "document" : conversation ? "conversation" : marketing ? "campaign" : system ? "workspace" : "flow";
  return <div className={"preview-surface preview-" + variant} aria-hidden="true">
    <div className="preview-bar"><span>LISAVON / {mobile ? "Mobile" : document ? "Knowledge" : conversation ? "Conversation" : marketing ? "Campaign" : system ? "Workspace" : "Workflow"}</span><span>Sample</span></div>
    <div className="preview-body">
      <span className="preview-label">{label}</span>
      <strong>{value}</strong>
      {document ? <div className="source-sheet"><small>Approved knowledge</small><div className="preview-lines"><i /><i /><i /></div><div className="preview-highlight">{step ? "Referenced passage" : "Search documents"}</div></div>
        : conversation ? <div className="conversation-sheet"><div>{step === 0 ? "Customer question" : "Assistant response"}</div><div className="preview-highlight">{step === 2 ? "Connect with a person" : "Approved information"}</div></div>
        : marketing ? <><div className="chart-caption">{scenario} overview</div><div className="preview-bars">{[34, 58, 45, 78, 64, 92, 72].map((n, i) => <i key={i} style={{ height: Math.min(100, n + step * 3) + "%" }} />)}</div><div className="preview-highlight">Illustrative campaign data</div></>
        : system || mobile ? <div className="workspace-sheet"><div className="workspace-row"><span>Workspace</span><b>{scenario}</b></div><div className="workspace-row"><span>Status</span><b>{value}</b></div><div className="workspace-row"><span>Stage</span><b>0{step + 1} of 03</b></div></div>
        : <div className="flow-sheet">{["Receive", "Process", "Review"].map((item, i) => <div key={item} className={i === step ? "flow-active" : ""}><span>0{i + 1}</span>{item}</div>)}</div>}
    </div>
  </div>;
}

export function ServicePreview({ slug, experience }: { slug: string; experience: Experience }) {
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const current = experience.scenarios[scenario].steps[step];
  return <section className="service-preview" aria-labelledby="preview-heading">
    <div className="preview-copy">
      <p className="eyebrow">Interactive example</p>
      <h2 id="preview-heading">See the approach.</h2>
      <p>Explore an illustrative scenario. Select a step to see what happens.</p>
      <div className="scenario-select" aria-label="Example scenarios">
        {experience.scenarios.map((item, i) => <button key={item.name} type="button" aria-pressed={scenario === i} onClick={() => { setScenario(i); setStep(0); }}>{item.name}</button>)}
      </div>
      <div className="preview-steps" aria-label="Example steps">
        {experience.scenarios[scenario].steps.map((item, i) => <button type="button" key={item.label} aria-pressed={step === i} onClick={() => setStep(i)}><span>0{i + 1}</span>{item.label}</button>)}
      </div>
      <p className="step-detail" aria-live="polite">{current.detail}</p>
    </div>
    <div className="preview-stage"><PreviewSurface kind={slug} value={current.value} label={current.label} scenario={experience.scenarios[scenario].name} step={step} /></div>
  </section>;
}

export function CapabilityIndex({ artworks }: { artworks: ReactNode[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const syncHash = () => {
      const index = studioViews.findIndex(view => "#explore-" + view.anchor === window.location.hash);
      if (index >= 0) setActive(index);
    };
    const select = (event: Event) => setActive((event as CustomEvent<number>).detail);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("lisavon:area", select);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("lisavon:area", select);
    };
  }, []);
  const view = studioViews[active];
  return <div className="capability-explorer" id="service-explorer">
    {studioViews.map(item => <span className="explorer-anchor" id={"explore-" + item.anchor} key={item.anchor} />)}
    <div className="explorer-tabs" aria-label="Service areas">
      {groups.map((group, i) => <button key={group} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
        <span>0{i + 1}</span>{group}
      </button>)}
    </div>
    <div className="explorer-intro">
      <div><p className="eyebrow">Service area 0{active + 1}</p><h3>{view.title}</h3><p>{view.copy}</p></div>
    </div>
    {artworks[active]}
    <ProcessLab key={active} area={active} />
    <div className="explorer-services">
      {services.filter(s => s.group === view.title).map((service, i) => {
        const guide = serviceGuides[service.slug];
        return <article className="explorer-service" key={service.slug}>
          <span className="capability-number">0{i + 1}</span>
          <div><h4><Link href={"/services/" + service.slug}>{service.title}</Link></h4><p>{service.summary}</p>
            <div className="micro-tags">{guide.microservices.slice(0, 3).map(item => <span key={item.name}>{item.name}</span>)}</div>
            <details className="micro-details"><summary>Explore capabilities <span>({guide.microservices.length})</span></summary>
              <ul>{guide.microservices.map(item => <li key={item.name}><strong>{item.name}</strong><span>{item.description}</span></li>)}</ul>
              <div className="micro-context"><h5>Why it matters</h5><p>{guide.why}</p><h5>When to consider it</h5><p>{guide.when}</p>
                <h5>How we approach it</h5><ol>{guide.how.map(item => <li key={item}>{item}</li>)}</ol>
                <h5>Why work with LISAVON</h5><p>{guide.trust}</p><h5>What to bring</h5><p>{guide.client}</p></div>
            </details>
          </div>
          <Link className="explorer-link" href={"/services/" + service.slug}>View service <span aria-hidden="true">↗</span></Link>
        </article>;
      })}
    </div>
  </div>;
}

export function ServiceIntroduction({ slug }: { slug: string }) {
  const experience = experiences[slug];
  const guide = serviceGuides[slug];
  if (!experience || !guide) return null;
  return <div className="experience-content">
    <section className="guide-overview"><p className="eyebrow">The essentials</p><h2>What it is and when to use it.</h2>
      <p>{guide.definition}</p><h3>Why it matters</h3><p>{guide.why}</p><h3>When to consider it</h3><p>{guide.when}</p>
    </section>
    <section className="guide-overview"><p className="eyebrow">Delivery</p><h2>How we approach it.</h2>
      <ol className="guide-steps">{guide.how.map(item => <li key={item}>{item}</li>)}</ol>
      <h3>What to bring</h3><p>{guide.client}</p><h3>Why work with LISAVON</h3><p>{guide.trust}</p>
    </section>
    <section className="guide-micros"><p className="eyebrow">Capabilities</p><h2>What we can deliver.</h2>
      <div className="micro-grid">{guide.microservices.map(item => <article key={item.name}><h3>{item.name}</h3><p>{item.description}</p></article>)}</div>
    </section>
    <section><p className="eyebrow">Applications</p><h2>Where it fits.</h2>
      <ul className="application-list">{experience.applications.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ul>
    </section>
    <section><p className="eyebrow">Common question</p><h2>{experience.question}</h2><p>{experience.answer}</p></section>
  </div>;
}
