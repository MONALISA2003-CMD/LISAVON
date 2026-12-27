export function WorkStudy({ slug }: { slug: string }) {
  return <div className={"work-study study-" + slug} aria-hidden="true">
    {slug === "knowledge-assistant" ? <div className="study-docs">
      <div><i /><i /><i /></div><div><i /><i /><i /></div><div><i /><i /><i /></div>
    </div> : slug === "inventory-workspace" ? <div className="study-inventory">
      <div className="study-sidebar"><i /><i /><i /></div>
      <div className="study-table"><i /><i /><i /><i /></div>
    </div> : <div className="study-chart">
      <svg viewBox="0 0 240 110" fill="none" preserveAspectRatio="none">
        <path d="M0 90 H240 M0 60 H240 M0 30 H240" stroke="currentColor" opacity=".25" />
        <path d="M0 94 C28 95 38 65 65 72 S100 44 125 51 S166 25 190 32 S220 15 240 9" stroke="currentColor" strokeWidth="3" />
      </svg>
    </div>}
  </div>;
}
