import { z } from "zod";
import { services, tracks } from "./catalog";
import { campaignSchema } from "./campaigns";

const name = z.string().trim().min(2, "Enter at least 2 characters.").max(120);
const email = z.string().trim().email("Enter a valid email address.").max(254);
const optionalText = (max: number) => z.string().trim().max(max).optional().transform(v => v || undefined);
export const inquirySchema = z.object({
  name, email,
  service: z.string().refine(v => services.some(s => s.slug === v) || v === "other", "Choose a service."),
  description: z.string().trim().min(20, "Describe your project in at least 20 characters.").max(5000),
  company: optionalText(160),
  phone: optionalText(32),
  country: optionalText(80),
  budget: z.enum(["exploring", "under-1000", "1000-5000", "5000-15000", "over-15000"]).optional(),
  contactPreference: z.enum(["email", "whatsapp"]).default("email"),
  campaign: campaignSchema.optional()
}).strict().superRefine((data, ctx) => {
  if (data.contactPreference === "whatsapp" && !/^\+[1-9]\d{7,14}$/.test(data.phone || "")) {
    ctx.addIssue({ code: "custom", path: ["phone"], message: "Enter a phone number with its country code." });
  }
});
export const academySchema = z.object({
  name, email,
  service: z.string().refine(v => tracks.some(t => t.slug === v), "Choose a learning track."),
  campaign: campaignSchema.optional()
}).strict();
export const requestKeySchema = z.string().uuid();
export type InquiryInput = z.infer<typeof inquirySchema>;
export type AcademyInput = z.infer<typeof academySchema>;
