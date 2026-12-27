"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { services, tracks } from "@/lib/catalog";
import { measure } from "@/lib/measurement";
import { currentCampaign } from "@/lib/campaigns";

export function LeadForm({ mode, selected = "" }: { mode: "inquiry" | "academy"; selected?: string }) {
  const key = useRef<string | null>(null);
  const started = useRef(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
  const inquiry = mode === "inquiry";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const campaign = currentCampaign();
    if (campaign) data.campaign = campaign;
    const service = String(data.service || "unspecified");
    if (data.budget === "") delete data.budget;
    key.current ??= crypto.randomUUID();
    setBusy(true); setMessage(""); setErrors({}); setSuccess(false);
    try {
      const response = await fetch(inquiry ? "/api/inquiries" : "/api/academy-interest", {
        method: "POST", headers: { "Content-Type": "application/json", "Idempotency-Key": key.current },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) {
        setErrors(result.fields || {});
        setMessage(result.error || "Something went wrong. Please try again.");
        return;
      }
      setSuccess(true);
      measure(inquiry ? "inquiry_success" : "academy_interest_success", service);
      setMessage(inquiry ? "Your project inquiry has been saved. Thank you for contacting LISAVON." : "Your learning interest has been saved. Thank you.");
      form.reset(); key.current = null; started.current = false;
    } catch {
      setMessage("We could not confirm your request. Please try again.");
    } finally { setBusy(false); }
  }
  function errorFor(field: string) {
    return errors[field]?.length ? <p className="error" id={field + "-error"}>{errors[field]?.[0]}</p> : null;
  }
  function attrs(field: string) {
    return { "aria-invalid": !!errors[field]?.length, "aria-describedby": errors[field]?.length ? field + "-error" : undefined };
  }
  return <form className="form-card" onSubmit={submit} onChange={event => {
    if (!started.current && inquiry) {
      const value = new FormData(event.currentTarget).get("service");
      measure("inquiry_start", typeof value === "string" && value ? value : "unspecified");
      started.current = true;
    }
    key.current = null; setMessage(""); setSuccess(false);
  }}>
    {message && <div className={success ? "notice" : "error"} role={success ? "status" : "alert"}>{message}</div>}
    <fieldset disabled={busy}>
      <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required minLength={2} maxLength={120} {...attrs("name")} />{errorFor("name")}</div>
      <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} {...attrs("email")} />{errorFor("email")}</div>
      <div className="field"><label htmlFor="service">{inquiry ? "Service" : "Learning track"}</label>
        <select id="service" name="service" required defaultValue={selected} {...attrs("service")}>
          <option value="">Select an option</option>
          {(inquiry ? services : tracks).map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}
          {inquiry && <option value="other">Other / Not sure yet</option>}
        </select>{errorFor("service")}
      </div>
      {inquiry && <>
        <div className="field"><label htmlFor="company">Company <span className="hint">(optional)</span></label><input id="company" name="company" autoComplete="organization" maxLength={160} {...attrs("company")} />{errorFor("company")}</div>
        <div className="field"><label htmlFor="phone">Phone <span className="hint">(optional)</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={32} {...attrs("phone")} />{errorFor("phone")}</div>
        <div className="field"><label htmlFor="country">Country <span className="hint">(optional)</span></label><input id="country" name="country" autoComplete="country-name" maxLength={80} {...attrs("country")} />{errorFor("country")}</div>
        <div className="field"><label htmlFor="budget">Project budget in USD <span className="hint">(optional)</span></label>
          <select id="budget" name="budget" defaultValue="" {...attrs("budget")}>
            <option value="">Prefer not to say</option><option value="exploring">Still exploring</option>
            <option value="under-1000">Under $1,000</option><option value="1000-5000">$1,000 to $5,000</option>
            <option value="5000-15000">$5,000 to $15,000</option><option value="over-15000">Over $15,000</option>
          </select>{errorFor("budget")}
        </div>
        <div className="field"><label htmlFor="contactPreference">How should we reply?</label>
          <select id="contactPreference" name="contactPreference" defaultValue="email" {...attrs("contactPreference")}>
            <option value="email">Email</option><option value="whatsapp">WhatsApp</option>
          </select><p className="hint">For WhatsApp, include your country code in your phone number.</p>{errorFor("contactPreference")}
        </div>
        <div className="field"><label htmlFor="description">Tell us about your project</label><textarea id="description" name="description" required minLength={20} maxLength={5000} {...attrs("description")} />{errorFor("description")}</div>
      </>}
      <p className="hint">We use these details to respond to your request. Read our <Link className="text-link" href="/privacy">privacy information</Link>.</p>
      <button className="button button-dark" type="submit">{busy ? "Saving…" : inquiry ? "Send inquiry" : "Register interest"} <span aria-hidden="true">↗</span></button>
    </fieldset>
  </form>;
}
