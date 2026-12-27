"use client";

import { useState, type ReactNode } from "react";

export function ArtworkFrame({ children, caption, source }: { children: ReactNode; caption: string; source: string }) {
  const [paused, setPaused] = useState(false);
  return <figure className={"artwork-frame" + (paused ? " artwork-paused" : "")}>
    <div className="artwork-content">{children}</div>
    <figcaption><span>{caption} · Illustrative product study</span>
      <div className="artwork-actions"><a href={source} target="_blank" rel="noopener noreferrer">Open visual <span aria-hidden="true">↗</span></a>
      <button type="button" className="artwork-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Resume motion" : "Pause motion"}</button></div>
    </figcaption>
  </figure>;
}
