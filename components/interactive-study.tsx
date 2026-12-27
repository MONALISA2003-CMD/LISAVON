"use client";

import { useState } from "react";

type Study = "software" | "web-development" | "mobile-apps" | "social-media";
const websites = [
  { name: "Savanna Trails", label: "Tours and travel", headline: "Discover Uganda beyond the ordinary.", detail: "Explore safari destinations and plan your journey.", image: "landscape", action: "Plan a trip" },
  { name: "Maison Edit", label: "Fashion commerce", headline: "Contemporary pieces for everyday wear.", detail: "Explore the everyday collection.", image: "fashion", action: "View collection" },
  { name: "Meridian Advisory", label: "Business services", headline: "Clarity for your next business decision.", detail: "Explore advisory services and arrange a consultation.", image: "", action: "Book a consultation" }
];
const platforms = [
  { name: "Instagram", copy: "A first look at our new lunch menu. Save this for your next visit.", timing: "Tuesday · 12:00", format: "Square post" },
  { name: "Facebook", copy: "Our seasonal menu is here. See the dishes and tell us who you would bring for lunch.", timing: "Wednesday · 11:30", format: "Community post" },
  { name: "LinkedIn", copy: "Our kitchen team has introduced a seasonal menu, with options for business lunches and team events.", timing: "Thursday · 09:00", format: "Company update" },
  { name: "TikTok", copy: "From the kitchen to the table: a closer look at our new lunch special.", timing: "Friday · 16:00", format: "Vertical video concept" }
];

function Choices({ labels, selected, onSelect }: { labels: string[]; selected: number; onSelect: (n: number) => void }) {
  return <div className="study-choices" aria-label="Choose a preview">
    {labels.map((label, i) => <button type="button" key={label} aria-pressed={selected === i} onClick={() => onSelect(i)}>{label}</button>)}
  </div>;
}

function WebPreview({ index, compact = false }: { index: number; compact?: boolean }) {
  const site = websites[index];
  return <div className={"web-preview web-variant-" + index + (compact ? " compact" : "")}>
    <div className="web-nav"><strong>{site.name}</strong><span>{index === 0 ? "Journeys  /  Places" : index === 1 ? "Collection  /  Bag" : "Services  /  About"}</span></div>
    <div className="web-body">
      {site.image && <div className={"web-photo photo-" + site.image} />}
      {!site.image && <div className="meridian-lines" aria-hidden="true" />}
      <div className="web-copy"><small>{site.label}</small><b>{site.headline}</b><span>{site.detail}</span><i>{site.action}</i></div>
    </div>
  </div>;
}

function RouteMap({ step }: { step: number }) {
  return <svg className="route-map" viewBox="0 0 250 150" role="img" aria-label="Illustrative route from Kampala Road to Acacia Mall">
    <rect width="250" height="150" fill="#DDE5D8" />
    <path d="M0 0H75L54 32 0 22Z M180 0H250V28L215 33Z M0 119L45 132 59 150H0Z" fill="#AEC9AE" />
    <path d="M82 0L124 0 133 37 91 46Z M155 85L199 75 213 113 170 126Z M92 106L132 98 143 143 108 150Z" fill="#C9D1C5" />
    <path d="M0 42L250 86M0 112L250 40M40 0L88 150M143 0L170 150M217 0L230 150" stroke="#F8F5ED" strokeWidth="9" fill="none" />
    <path d="M31 121L70 85 130 96 195 36" stroke="#526D91" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" className={step ? "route-draw" : ""} />
    <circle cx="31" cy="121" r="6" fill="#526D91" /><circle cx="195" cy="36" r="7" fill="#698C7D" stroke="#F5F2EA" strokeWidth="2" />
  </svg>;
}

export function InteractiveStudy({ study }: { study: Study }) {
  const [selected, setSelected] = useState(0);
  if (study === "software") return <div className="interactive-study">
    <Choices labels={["Web", "Mobile", "Business systems"]} selected={selected} onSelect={setSelected} />
    <div className="product-stage" data-focus={selected}>
      <div className="product-surface product-web"><WebPreview index={0} /></div>
      <div className="product-surface product-phone"><div className="mini-phone"><small>Ride booking</small><RouteMap step={1} /><strong>Acacia Mall</strong><span>Choose a ride</span></div></div>
      <div className="product-surface product-system"><small>Operations</small><strong>Orders and stock</strong><p>Order 1042</p><span>Ready to fulfill</span><p>Meeting tables · 11 available</p></div>
    </div>
    <p className="study-note">Select a product to bring it forward. All screens are illustrative concepts.</p>
  </div>;
  if (study === "web-development") return <div className="interactive-study">
    <Choices labels={websites.map(x => x.label)} selected={selected} onSelect={setSelected} />
    <div className="web-stage" key={selected}><WebPreview index={selected} /><div className="web-mobile"><WebPreview index={selected} compact /></div></div>
    <div className="concept-details"><strong>Included in this concept</strong><span>{[
      "Destination listings · Tour packages · Travel dates · Booking inquiry",
      "Product collection · Product details · Shopping bag · Checkout preview",
      "Service descriptions · Company information · Appointments · Customer resources"
    ][selected]}</span></div>
    <p className="study-note">Concept design · Desktop and mobile layouts for {websites[selected].name}. {selected === 0 ? <a href="https://commons.wikimedia.org/wiki/File:Winding_Path_to_Kyobe_Safari_Lodge,_Murchison_Falls_National_Park_01.jpg">Landscape by BMKME, CC0</a> : selected === 1 ? <a href="https://commons.wikimedia.org/wiki/File:Fashion_Photo.jpg">Fashion photograph by Dinamarciano, CC0</a> : "Original interface concept"}</p>
  </div>;
  if (study === "mobile-apps") return <div className="interactive-study">
    <Choices labels={["Choose destination", "Select ride", "Track trip"]} selected={selected} onSelect={setSelected} />
    <div className="ride-stage">
      <div className="mini-phone"><small>Ride booking</small><strong>{["Where to?", "Choose a ride", "Trip confirmed"][selected]}</strong>
        <RouteMap step={selected} /><span>{["Pickup · Kampala Road", "Standard · UGX 12,000", "Daniel K. · Arriving in 4 min"][selected]}</span>
        <p>{["Destination · Acacia Mall", "Comfort · UGX 18,000", "Destination · Acacia Mall"][selected]}</p>
      </div>
      <div className="mini-phone secondary-phone"><small>Trip status</small><RouteMap step={1} /><strong>{selected === 2 ? "Driver on the way" : "Acacia Mall"}</strong><span>{selected === 2 ? "Daniel K. · 4 min" : "Route preview"}</span></div>
    </div>
    <p className="study-note">Fictional trip. Fares and arrival times are sample values.</p>
  </div>;
  const platform = platforms[selected];
  return <div className="interactive-study">
    <Choices labels={platforms.map(x => x.name)} selected={selected} onSelect={setSelected} />
    <div className="social-stage" key={selected}>
      <div className={"social-preview social-" + selected}><small>{platform.name} · {platform.format}</small>
        <div className="food-photo" /><strong>Seasonal lunch menu</strong><p>{platform.copy}</p>
      </div>
      <div className="social-review"><small>Campaign desk</small><strong>Restaurant menu launch</strong><p>Publish · {platform.timing}</p><p>Review comments and table inquiries after publishing.</p></div>
    </div>
    <p className="study-note">Illustrative campaign. <a href="https://commons.wikimedia.org/wiki/File:Food-plate-toast-restaurant_(24031208550).jpg">Food photograph by www.Pixel.la Free Stock Photos, CC0</a></p>
  </div>;
}
