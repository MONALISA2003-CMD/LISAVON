"use client";

import { useEffect, useState } from "react";
import { walkthroughs } from "@/lib/service-walkthroughs";

export function ServiceWalkthrough({ slug }: { slug: string }) {
  const examples = walkthroughs[slug];
  const [example, setExample] = useState(0);
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = examples?.[example]?.steps;

  useEffect(() => {
    if (!playing || !steps) return;
    const timer = window.setTimeout(() => {
      if (stage >= steps.length - 1) setPlaying(false);
      else setStage(stage + 1);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [playing, stage, steps]);

  if (!steps) return null;
  const current = steps[stage];
  function selectStage(index: number) { setPlaying(false); setStage(index); }

  return <section className="service-walk" aria-labelledby="walk-heading">
    <div className="walk-heading"><div><p className="eyebrow">Interactive example</p>
      <h2 id="walk-heading">See the work in action.</h2></div>
      <p>Explore an illustrative project, one step at a time.</p></div>
    <div className="walk-options" aria-label="Choose an example">
      {examples.map((item, index) => <button key={item.name} type="button" aria-pressed={example === index}
        onClick={() => { setExample(index); selectStage(0); }}>{item.name}</button>)}
    </div>
    <div className="walk-stage">
      <div className="walk-track" aria-label="Example steps">
        {steps.map((item, index) => <button key={item.label} type="button" aria-pressed={stage === index}
          onClick={() => selectStage(index)}><span>0{index + 1}</span>{item.label}</button>)}
      </div>
      <div className="walk-record" aria-live="polite" aria-atomic="true">
        <div className="walk-paper" key={example + ":" + stage}>
          <span className="walk-status">{current.status}</span>
          <h3>{current.title}</h3><p>{current.detail}</p>
        </div>
      </div>
      <div className="walk-controls">
        <button type="button" onClick={() => { setStage(0); setPlaying(false); }}>Restart</button>
        <button type="button" onClick={() => { if (!playing && stage === steps.length - 1) setStage(0); setPlaying(!playing); }}>
          {playing ? "Pause" : "Play example"}</button>
        <button type="button" disabled={stage === steps.length - 1} onClick={() => selectStage(stage + 1)}>Next step</button>
      </div>
    </div>
  </section>;
}
