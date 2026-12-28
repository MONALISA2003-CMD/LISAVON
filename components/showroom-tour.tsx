"use client";

import { useEffect, useState } from "react";

const stops = ["explore-ai", "explore-software", "explore-digital"];

export function ShowroomTour() {
  const [running, setRunning] = useState(false);
  const [stop, setStop] = useState(0);
  useEffect(() => {
    if (!running) return;
    const reveal = (index: number) => {
      window.dispatchEvent(new CustomEvent("lisavon:area", { detail: index }));
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(stops[index])?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
      setStop(index);
    };
    reveal(0);
    let index = 0;
    const timer = window.setInterval(() => {
      if (index === stops.length - 1) { setRunning(false); return; }
      reveal(++index);
    }, 6500);
    const cancel = () => setRunning(false);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, [running]);
  return <div className="tour-controls">
    <button type="button" aria-pressed={running} onClick={() => setRunning(!running)}>{running ? "Stop showroom tour" : "Start showroom tour"}</button>
    <span role="status">{running ? "Stop " + (stop + 1) + " of 3" : "Explore at your pace"}</span>
  </div>;
}
