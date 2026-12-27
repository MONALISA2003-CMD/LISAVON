"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { pageSubject } from "@/lib/measurement";
import { captureCampaign, saveCampaignChoice } from "@/lib/campaigns";

const storageKey = "lisavon_measurement_v1";
let memoryChoice: "yes" | "no" | null = null;
function snapshot() {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === "yes" || saved === "no" ? saved : memoryChoice;
  } catch { return memoryChoice; }
}
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("lisavon:privacy", callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener("lisavon:privacy", callback); };
}
const serverSnapshot = () => null;
export function Measurement() {
  const path = usePathname();
  const choice = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const dialog = useRef<HTMLDialogElement>(null);
  const [campaignAllowed, setCampaignAllowed] = useState(false);
  const lastPage = useRef<string | null>(null);
  useEffect(() => {
    captureCampaign();
    if (choice !== "yes") { lastPage.current = null; return; }
    function send(name: string, subject: string) {
      try {
        void fetch("/api/measure", { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: crypto.randomUUID(), name, subject }), keepalive: true }).catch(() => {});
      } catch { /* Measurement must never interrupt navigation. */ }
    }
    const subject = pageSubject(path);
    if (subject && lastPage.current !== path) {
      if (subject.startsWith("/services/")) send("service_view", subject.split("/")[2]);
      else if (subject.startsWith("/work/")) send("work_view", subject.split("/")[2]);
      else if (subject.startsWith("/insights/")) send("insight_view", subject.split("/")[2]);
      else send("page_view", subject);
      lastPage.current = path;
    }
    function onMeasure(event: Event) {
      const detail = (event as CustomEvent<{ name: string; subject: string }>).detail;
      if (detail) send(detail.name, detail.subject);
    }
    window.addEventListener("lisavon:measure", onMeasure);
    return () => window.removeEventListener("lisavon:measure", onMeasure);
  }, [choice, path]);
  function save(value: "yes" | "no") {
    memoryChoice = value;
    try { localStorage.setItem(storageKey, value); } catch { /* Choice remains in this session. */ }
    saveCampaignChoice(value === "yes" && campaignAllowed);
    window.dispatchEvent(new Event("lisavon:privacy"));
    dialog.current?.close();
  }
  return <>
    <button className="footer-control" type="button" onClick={() => {
      try { setCampaignAllowed(localStorage.getItem("lisavon_campaign_v1") === "yes"); } catch { setCampaignAllowed(false); }
      dialog.current?.showModal();
    }}>Privacy choices</button>
    <dialog ref={dialog} className="privacy-dialog" aria-labelledby="measurement-title">
      <h2 id="measurement-title">Privacy choices</h2>
      <p>With your permission, we count page visits and form activity to improve this website. We do not include your form details in these counts.</p>
      <p>Optional measurement is {choice === "yes" ? "on" : "off"}.</p>
      <label className="campaign-choice"><input type="checkbox" checked={campaignAllowed} onChange={event => setCampaignAllowed(event.target.checked)} />
        <span>Also attach the campaign source to my inquiry or learning request if I arrive through a tagged link.</span>
      </label>
      <div className="actions">
        <button className="button button-dark" onClick={() => save("yes")}>Allow measurement</button>
        <button className="button" onClick={() => save("no")}>Keep it off</button>
        <button className="footer-control" onClick={() => dialog.current?.close()}>Close</button>
      </div>
    </dialog>
  </>;
}

export function EmailContact({ email }: { email: string }) {
  return <a className="text-link" href={"mailto:" + email} onClick={() =>
    window.dispatchEvent(new CustomEvent("lisavon:measure", { detail: { name: "contact_click", subject: "email" } }))
  }>{email}</a>;
}
