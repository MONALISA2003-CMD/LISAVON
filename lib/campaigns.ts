import { z } from "zod";

export const campaignIds = ["uganda-web", "uganda-automation", "global-rag", "academy-learning", "partner-referral"] as const;
export const campaignSchema = z.enum(campaignIds);
export type Campaign = z.infer<typeof campaignSchema>;
export const campaigns: Record<Campaign, { label: string; path: string }> = {
  "uganda-web": { label: "Uganda web services", path: "/insights/website-inquiries" },
  "uganda-automation": { label: "Uganda workflow automation", path: "/insights/automation-readiness" },
  "global-rag": { label: "Knowledge assistants", path: "/insights/knowledge-assistants" },
  "academy-learning": { label: "Academy learning", path: "/academy" },
  "partner-referral": { label: "Partner referrals", path: "/services" }
};

const consentKey = "lisavon_measurement_v1";
const attributionKey = "lisavon_campaign_v1";
const sessionKey = "lisavon_campaign_source_v1";
export function captureCampaign() {
  try {
    if (localStorage.getItem(consentKey) !== "yes" || localStorage.getItem(attributionKey) !== "yes") {
      sessionStorage.removeItem(sessionKey);
      return;
    }
    const parsed = campaignSchema.safeParse(new URLSearchParams(location.search).get("campaign"));
    if (parsed.success && !sessionStorage.getItem(sessionKey)) sessionStorage.setItem(sessionKey, parsed.data);
  } catch { /* Attribution is optional. */ }
}
export function currentCampaign(): Campaign | undefined {
  try {
    if (localStorage.getItem(consentKey) !== "yes" || localStorage.getItem(attributionKey) !== "yes") return;
    const parsed = campaignSchema.safeParse(sessionStorage.getItem(sessionKey));
    return parsed.success ? parsed.data : undefined;
  } catch { return; }
}
export function saveCampaignChoice(allowed: boolean) {
  try {
    localStorage.setItem(attributionKey, allowed ? "yes" : "no");
    if (!allowed) sessionStorage.removeItem(sessionKey);
    captureCampaign();
  } catch { /* Attribution is optional. */ }
}
