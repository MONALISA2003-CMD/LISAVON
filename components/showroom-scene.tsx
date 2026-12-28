"use client";

const scenes = [
  { title: "Connected workflow", badge: "Approved", cards: [["Inbox", "Hotel inquiry"], ["Workspace", "Reply prepared"], ["Team review", "Ready to send"]] },
  { title: "Digital product studio", badge: "Connected", cards: [["Web", "Booking portal"], ["Mobile", "Guest app"], ["Operations", "Reservation 1042"]] },
  { title: "Customer journey", badge: "In review", cards: [["Search", "Safari tours"], ["Campaign", "Travel offer"], ["Inquiry", "Dates received"]] }
];

export function ShowroomScene({ area }: { area: number }) {
  const scene = scenes[area] || scenes[0];
  return <div className={"showroom-scene showroom-" + area} aria-label={scene.title}>
    <div className="showroom-floor" aria-hidden="true" />
    <div className="showroom-cards">
      {scene.cards.map(([label, detail], i) => <div className={"showroom-card card-depth-" + i} key={label}>
        <div className="showroom-card-top"><i /><i /><i /></div>
        <small>{label}</small><strong>{detail}</strong>
        <div className="showroom-meter" aria-hidden="true"><span /><span /><span /></div>
        <div className="showroom-badge">{i === 2 ? scene.badge : "Sample record"}</div>
      </div>)}
    </div>
    <p className="showroom-caption">{scene.title} <span>Concept scene</span></p>
  </div>;
}
