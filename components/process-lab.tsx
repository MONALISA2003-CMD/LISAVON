"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const labs = [
  {
    title: "From inquiry to a reviewed reply",
    intro: "Follow a hotel website inquiry as it moves through a workflow with a human review.",
    service: "ai-automation",
    steps: [
      ["Receive", "New inquiry", "Grace needs a booking website for her hotel.", "Contact form"],
      ["Prepare", "Project brief", "The request is grouped by service and a reply is prepared.", "Draft ready"],
      ["Review", "Team approval", "A team member checks the details and approves the reply.", "Approved"],
      ["Deliver", "Reply recorded", "The approved response is sent and the inquiry is updated.", "Complete"]
    ]
  },
  {
    title: "From booking to an updated record",
    intro: "See how a web booking, mobile view and operations system share the same information.",
    service: "business-systems",
    steps: [
      ["Book", "Room selected", "A guest chooses a room and enters their dates.", "Booking form"],
      ["Validate", "Availability checked", "The system checks the room and dates before accepting.", "Available"],
      ["Save", "Booking record", "The reservation is saved for the hotel team.", "Record saved"],
      ["Confirm", "Guest confirmation", "The guest sees the booking details on their phone.", "Confirmed"]
    ]
  },
  {
    title: "From search to a useful inquiry",
    intro: "Follow a prospective customer from a search to a travel inquiry and a campaign review.",
    service: "paid-search",
    steps: [
      ["Discover", "Search results", "A traveler searches for Uganda safari tours.", "Search"],
      ["Explore", "Travel page", "The traveler reads the itinerary and checks travel dates.", "Website"],
      ["Inquire", "Trip request", "The traveler sends their dates and group size.", "Inquiry received"],
      ["Review", "Campaign review", "The team checks the inquiry source and follow up needs.", "Ready to review"]
    ]
  }
];

export function ProcessLab({ area }: { area: number }) {
  const lab = labs[area] || labs[0];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => { setStep(0); setPlaying(false); }, [area]);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (step >= lab.steps.length - 1) setPlaying(false);
      else setStep(step + 1);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [playing, step, lab]);
  const current = lab.steps[step];
  return <section className="process-lab" aria-label="Interactive process example">
    <div className="lab-intro"><p className="eyebrow">Interactive walkthrough</p>
      <h4>{lab.title}</h4><p>{lab.intro}</p>
    </div>
    <div className="lab-console">
      <div className="lab-track" aria-label="Walkthrough steps">
        {lab.steps.map(([label], i) => <button key={label} type="button" aria-pressed={step === i}
          onClick={() => { setPlaying(false); setStep(i); }}><span>0{i + 1}</span>{label}</button>)}
      </div>
      <div className="lab-record" aria-live="polite">
        <div><small>Sample record</small><strong>{current[1]}</strong><p>{current[2]}</p></div>
        <span className="lab-status">{current[3]}</span>
      </div>
      <div className="lab-controls">
        <button type="button" onClick={() => { if (!playing && step === lab.steps.length - 1) setStep(0); setPlaying(!playing); }}>{playing ? "Pause walkthrough" : "Play walkthrough"}</button>
        <button type="button" disabled={step === lab.steps.length - 1} onClick={() => { setPlaying(false); setStep(step + 1); }}>Next step</button>
      </div>
    </div>
    <Link className="text-link" href={"/services/" + lab.service}>Explore this service ↗</Link>
    <p className="lab-disclaimer">Illustrative workflow with sample records.</p>
  </section>;
}
