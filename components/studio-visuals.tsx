"use client";

import Link from "next/link";
import { useState } from "react";
import type { Experience } from "@/lib/service-experiences";
import { experiences } from "@/lib/service-experiences";
import { groups, services } from "@/lib/catalog";

const studioViews = [
  { word: "AI", title: "AI & Automation", copy: "Give your team time back with connected workflows and useful assistants.", anchor: "ai" },
  { word: "Web", title: "Software Engineering", copy: "Build websites, apps and systems around the way your business works.", anchor: "software" },
  { word: "Reach", title: "Digital Growth", copy: "Help the right customers discover you through search and social campaigns.", anchor: "digital" }
];

export function StudioHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const view = studioViews[active];
  return <div className={"studio-hero scene-" + active + (paused ? " motion-paused" : "")}>
    <div className="scene-top"><span>Studio studies</span><span>0{active + 1} / 03</span></div>
    <div className="scene-art" aria-hidden="true">
      <svg viewBox="0 0 480 340" className="scene-curves" fill="none" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M ${-95 + i * 7} 355 C ${30 + i * 6} ${-90 + i * 9}, ${245 + i * 7} ${450 - i * 8}, 535 ${-40 + i * 10}`} />)}
      </svg>
      <div className="scene-word" data-word={view.word} key={view.word}>{view.word}</div>
    </div>
    <div className="scene-bottom">
      <div className="scene-tabs" aria-label="Explore studio capabilities">
        {studioViews.map((item, i) => <button type="button" key={item.title} aria-pressed={active === i} onClick={() => setActive(i)}>0{i + 1} <span>{item.title}</span></button>)}
      </div>
      <button className="motion-control" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Resume motion" : "Pause motion"}</button>
    </div>
    <div className="scene-description"><span>{view.copy}</span><Link href={"/services#" + view.anchor}>Explore <span aria-hidden="true">↗</span></Link></div>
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

export function CapabilityIndex() {
  return <div className="capability-rows">
    {groups.map((group, i) => <article className="capability-row" key={group} id={studioViews[i].anchor}>
      <div className="capability-number">0{i + 1}</div>
      <div><h3>{group}</h3><p>{studioViews[i].copy}</p></div>
      <div className="capability-links">{services.filter(s => s.group === group).map(s => <Link key={s.slug} href={"/services/" + s.slug}>{s.title}<span aria-hidden="true">↗</span></Link>)}</div>
    </article>)}
  </div>;
}

export function ServiceIntroduction({ slug }: { slug: string }) {
  const experience = experiences[slug];
  if (!experience) return null;
  return <div className="experience-content">
    <section><p className="eyebrow">Applications</p><h2>Where it fits.</h2>
      <ul className="application-list">{experience.applications.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ul>
    </section>
    <section><p className="eyebrow">Common question</p><h2>{experience.question}</h2><p>{experience.answer}</p></section>
  </div>;
}
