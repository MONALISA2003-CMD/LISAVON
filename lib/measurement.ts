import { z } from "zod";
import { services, tracks, examples } from "./catalog";
import { insights } from "./insights";

const pages = ["/", "/services", "/work", "/academy", "/about", "/contact", "/insights"];
export function pageSubject(path: string) {
  if (pages.includes(path)) return path;
  const match = /^\/(services|work)\/([^/]+)$/.exec(path);
  if (match && (match[1] === "services" ? services : examples).some(item => item.slug === match[2])) return path;
  if (insights.some(item => path === "/insights/" + item.slug)) return path;
  return null;
}
export const metricSchema = z.object({
  id: z.string().uuid(),
  name: z.enum(["page_view", "service_view", "work_view", "insight_view", "inquiry_start", "inquiry_success", "academy_interest_success", "contact_click"]),
  subject: z.string()
}).strict().superRefine((event, ctx) => {
  const valid = event.name === "page_view" ? !!pageSubject(event.subject) :
    event.name === "service_view" || event.name === "inquiry_success" ? services.some(s => s.slug === event.subject) || (event.name === "inquiry_success" && event.subject === "other") :
    event.name === "work_view" ? examples.some(s => s.slug === event.subject) :
    event.name === "insight_view" ? insights.some(s => s.slug === event.subject) :
    event.name === "inquiry_start" ? services.some(s => s.slug === event.subject) || ["other", "unspecified"].includes(event.subject) :
    event.name === "academy_interest_success" ? tracks.some(s => s.slug === event.subject) :
    event.subject === "email";
  if (!valid) ctx.addIssue({ code: "custom", path: ["subject"], message: "Unknown subject." });
});
export type MetricName = z.infer<typeof metricSchema>["name"];
export function measure(name: MetricName, subject: string) {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("lisavon:measure", { detail: { name, subject } }));
}
