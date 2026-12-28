"use client";

import { useEffect, useRef, useState } from "react";
import { sceneStories, type SceneStory } from "@/lib/showroom-scenes";

const departments = [
  ["Sales", "Order 1042", "12 office chairs"],
  ["Inventory", "Stock ledger", "12 chairs reserved"],
  ["Finance", "Invoice 1042", "UGX 3,600,000"],
  ["Purchases", "Purchase 208", "30 desks requested"],
  ["Human resources", "Staff schedule", "Receiving team assigned"],
  ["Management", "Operations overview", "Order and payment status"]
];
const destinations = ["Dubai", "Santorini", "Paris", "New York", "Zermatt"];
const cityNotes: Record<string, string> = {
  Dubai: "Explore the old town, waterfront and desert excursions.",
  Santorini: "Discover coastal villages and sunset walks.",
  Paris: "Explore neighborhood galleries and riverside landmarks.",
  "New York": "Discover museums, parks and city neighborhoods.",
  Zermatt: "Explore mountain walks and alpine village stays."
};

function FashionSurface({ stage, travel, destination, setDestination }: {
  stage: number; travel: boolean; destination: string; setDestination: (value: string) => void;
}) {
  const [size, setSize] = useState("M");
  return <div className={"gallery-window " + (travel ? "gallery-travel" : "gallery-fashion")}>
    <div className="gallery-nav"><strong>{travel ? "Atlas Escapes" : "Maison Edit"}</strong><span>{travel ? "Places · Journeys" : "Collection · Bag"}</span></div>
    {travel ? <>
      <div className="travel-landscape" aria-hidden="true"><svg viewBox="0 0 440 130" preserveAspectRatio="none">
        <path d="M0 104 70 55 112 81 190 20 253 74 317 37 440 104V130H0Z" fill="#8ca5b8" />
        <path d="M0 110 95 70 151 94 229 43 294 96 363 67 440 103V130H0Z" fill="#557b91" />
        <path d="M0 120 90 101 180 115 270 87 350 105 440 89V130H0Z" fill="#345f72" />
      </svg></div>
      <div className="gallery-copy"><small>City collection</small><b>{destination}</b>
        <span>{cityNotes[destination]}</span>
        <div className="destination-list">{destinations.map(city => <button type="button" key={city} aria-pressed={destination === city} onClick={() => setDestination(city)}>{city}</button>)}</div>
      </div>
    </> : <>
      <div className="gallery-photo" role="img" aria-label="Fashion editorial photograph" />
      <div className="gallery-copy"><small>Contemporary womenswear</small><b>{["The Everyday Collection", "Cotton day dress", "Your shopping bag"][stage]}</b>
        <span>{["Soft tailoring and everyday pieces.", "Size " + size + " · Cotton · UGX 185,000", "1 item · Size " + size + " · UGX 185,000"][stage]}</span>
        {stage === 1 && <div className="destination-list" aria-label="Choose a size">
          {["S", "M", "L", "XL"].map(item => <button type="button" key={item} aria-pressed={size === item} onClick={() => setSize(item)}>{item}</button>)}
        </div>}</div>
    </>}
  </div>;
}

function OperationsSurface({ stage }: { stage: number }) {
  const active = [0, 1, 2, 5][stage] ?? 0;
  return <div className="operations-grid">
    {departments.map(([name, title, detail], i) => <div key={name} className={"operation-tile " + (i === active ? "tile-active" : "")}>
      <small>{name}</small><strong>{title}</strong><span>{detail}</span>
      <i aria-hidden="true"><b /><b /><b /><b /></i>
    </div>)}
  </div>;
}

function ProcessSurface({ story, stage }: { story: SceneStory; stage: number }) {
  return <div className="process-surfaces">
    {story.frames.map((item, i) => <div key={item.label} className={"process-surface " + (i === stage ? "surface-active" : "")}>
      <small>0{i + 1} · {item.label}</small><strong>{item.title}</strong><span>{i === stage ? item.value : i < stage ? "Reviewed" : "Up next"}</span>
      <div className="surface-lines" aria-hidden="true"><i /><i /><i /></div>
    </div>)}
  </div>;
}

function KnowledgeSurface({ stage }: { stage: number }) {
  return <div className="knowledge-scene">
    <div className="knowledge-doc"><small>Approved documents</small><strong>Company Leave Policy</strong>
      <i /><i /><i className={stage > 0 ? "passage-highlight" : ""} /><i /></div>
    <div className="knowledge-doc knowledge-passage"><small>Section 3</small><strong>Leave requests</strong>
      <p>Submit a leave request to your supervisor for approval.</p></div>
    <div className={"knowledge-doc knowledge-answer " + (stage === 2 ? "tile-active" : "")}><small>Answer workspace</small>
      <strong>Supervisor approval</strong><p>Company Leave Policy · Section 3</p></div>
  </div>;
}

function RideSurface({ stage }: { stage: number }) {
  return <div className="ride-scene">
    <div className="ride-map">
      <svg viewBox="0 0 360 170" role="img" aria-label="Illustrative route map with a vehicle">
        <rect width="360" height="170" fill="#c5e0d0" />
        <path d="M0 40 360 115M45 0 115 170M170 0 212 170M280 0 325 170M0 135 360 30" stroke="#f9f5e9" strokeWidth="14" fill="none" />
        <path d="M32 128 96 102 171 79 245 67 307 44" stroke="#3568c7" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="32" cy="128" r="6" fill="#254bb8" /><circle cx="307" cy="44" r="7" fill="#267b65" />
        <g transform={`translate(${[48, 159, 265][stage]} ${[111, 73, 40][stage]})`}>
          <path d="M0 10 8 2 24 0 34 7 34 15 8 19 0 15Z" fill="#254bb8" />
          <path d="M8 3 22 2 28 8 11 11Z" fill="#b9d5ff" />
          <circle cx="8" cy="16" r="3" fill="#17243b" /><circle cx="27" cy="13" r="3" fill="#17243b" />
        </g>
      </svg>
    </div>
    <div className="ride-phone"><small>Ride workspace</small><strong>{["Where to?", "Review ride", "Driver on the way"][stage]}</strong>
      <span>Kampala Road</span><span>Acacia Mall</span><b>{["Choose destination", "UGX 12,000", "Arrival in 4 min"][stage]}</b></div>
  </div>;
}

function GrowthSurface({ story, stage, slug }: { story: SceneStory; stage: number; slug: string }) {
  const [channel, setChannel] = useState("Instagram");
  const [spend, setSpend] = useState("300000");
  const [inquiries, setInquiries] = useState("12");
  const labels = slug === "seo" ? ["Search result", "Hotel page", "Search report"] : slug === "social-media" ? ["Audience", channel, "Response"] : ["Target", "Sponsored", "Conversion"];
  const posts: Record<string, string> = {
    Instagram: "A first look at the new lunch menu.",
    Facebook: "Our seasonal menu is ready. Book a table for lunch.",
    TikTok: "From the kitchen to the table in 20 seconds.",
    LinkedIn: "Our team now offers business lunch bookings."
  };
  return <div className="growth-scene">
    {labels.map((label, i) => <div key={label} className={"growth-surface " + (stage === i ? "tile-active" : "")}>
      <small>{label}</small><strong>{story.frames[i].title}</strong>
      <p>{slug === "seo" ? ["Hotel near Kampala city centre", "Rooms, location and booking details", "Review relevant searches and inquiries"][i]
        : slug === "social-media" ? ["Restaurant launch", posts[channel], "Review table inquiries"][i]
        : ["People searching for Uganda safaris", "Sponsored tour listing", "Qualified trip inquiries"][i]}</p>
      <div className="growth-bars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    </div>)}
    {slug === "social-media" && <div className="growth-extra" aria-label="Choose a channel">
      {Object.keys(posts).map(name => <button type="button" key={name} aria-pressed={channel === name} onClick={() => setChannel(name)}>{name}</button>)}
    </div>}
    {slug === "paid-search" && <div className="growth-extra campaign-calculator">
      <label>Sample spend (UGX)<input type="number" min="0" value={spend} onChange={e => setSpend(e.target.value)} /></label>
      <label>Inquiries<input type="number" min="0" step="1" value={inquiries} onChange={e => setInquiries(e.target.value)} /></label>
      <span>Cost per inquiry <strong>{Number(inquiries) > 0 && Number(spend) >= 0 && spend !== "" ? "UGX " + Math.round(Number(spend) / Number(inquiries)).toLocaleString("en-UG") : "Unavailable"}</strong></span>
    </div>}
  </div>;
}

export function ShowroomJourney({ slug }: { slug: string }) {
  const stories = sceneStories[slug];
  const [storyIndex, setStoryIndex] = useState(0);
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [destination, setDestination] = useState("Zermatt");
  const root = useRef<HTMLElement>(null);
  const story = stories?.[storyIndex];

  useEffect(() => {
    if (!playing || !story) return;
    const timer = window.setTimeout(() => {
      if (stage >= story.frames.length - 1) setPlaying(false);
      else setStage(stage + 1);
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [playing, stage, story]);
  useEffect(() => {
    if (!playing || !root.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) setPlaying(false); });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [playing]);

  if (!story) return null;
  const current = story.frames[stage];
  const selectStage = (index: number) => { setPlaying(false); setStage(index); };
  return <section ref={root} className="showcase-journey" aria-labelledby="showcase-title">
    <div className="showcase-heading"><div><p className="eyebrow">LISAVON product showroom</p>
      <h2 id="showcase-title">Explore the experience.</h2></div>
      <p>Follow a sample business journey through the workspace.</p></div>
    {stories.length > 1 && <div className="showcase-options" aria-label="Choose a story">
      {stories.map((item, i) => <button key={item.name} type="button" aria-pressed={storyIndex === i}
        onClick={() => { setStoryIndex(i); selectStage(0); }}>{item.name}</button>)}
    </div>}
    <p className="showcase-context">{story.context}</p>
    <div className="showcase-stage">
      <div className="showcase-floor" aria-hidden="true" />
      <div className="showcase-spatial">
        {slug === "web-development" ? <FashionSurface stage={stage} travel={storyIndex === 1} destination={destination} setDestination={setDestination} />
          : slug === "business-systems" && storyIndex === 0 ? <OperationsSurface stage={stage} />
          : slug === "rag-assistants" ? <KnowledgeSurface stage={stage} />
          : slug === "mobile-apps" ? <RideSurface stage={stage} />
          : ["seo", "social-media", "paid-search"].includes(slug) ? <GrowthSurface story={story} stage={stage} slug={slug} />
          : <ProcessSurface story={story} stage={stage} />}
      </div>
      {slug === "ai-automation" && <div className="flow-progress" aria-hidden="true">
        <i style={{ width: (stage / (story.frames.length - 1) * 100) + "%" }} />
      </div>}
      <div className="showcase-record" aria-live="polite"><small>{current.value}</small>
        <strong>{slug === "web-development" && storyIndex === 1 && stage === 1 ? "A stay in " + destination : current.title}</strong>
        <p>{slug === "web-development" && storyIndex === 1 && stage === 1 ? cityNotes[destination] : current.detail}</p></div>
    </div>
    <div className="showcase-steps" aria-label="Journey steps">
      {story.frames.map((item, i) => <button key={item.label} type="button" aria-pressed={stage === i} onClick={() => selectStage(i)}><span>0{i + 1}</span> {item.label}</button>)}
    </div>
    <div className="showcase-controls">
      <button type="button" onClick={() => selectStage(0)}>Restart</button>
      <button type="button" onClick={() => { if (!playing && stage === story.frames.length - 1) setStage(0); setPlaying(!playing); }}>{playing ? "Pause journey" : "Play journey"}</button>
      <button type="button" disabled={stage === story.frames.length - 1} onClick={() => selectStage(stage + 1)}>Next step</button>
    </div>
    <p className="showcase-note">Illustrative workspace and sample data. {slug === "web-development" && storyIndex === 0 && <a href="https://commons.wikimedia.org/wiki/File:Fashion_Photo.jpg">Fashion photograph by Dinamarciano, CC0</a>}</p>
  </section>;
}
