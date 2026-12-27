import { z } from "zod";
import { services, tracks } from "./catalog";

const name = z.string().trim().min(2, "Enter at least 2 characters.").max(120);
const email = z.string().trim().email("Enter a valid email address.").max(254);
const optionalText = (max: number) => z.string().trim().max(max).optional().transform(v => v || undefined);
export const inquirySchema = z.object({
  name, email,
  service: z.string().refine(v => services.some(s => s.slug === v) || v === "other", "Choose a service."),
  description: z.string().trim().min(20, "Describe your project in at least 20 characters.").max(5000),
  company: optionalText(160),
  phone: optionalText(32)
}).strict();
export const academySchema = z.object({
  name, email,
  service: z.string().refine(v => tracks.some(t => t.slug === v), "Choose a learning track.")
}).strict();
export const requestKeySchema = z.string().uuid();
export type InquiryInput = z.infer<typeof inquirySchema>;
export type AcademyInput = z.infer<typeof academySchema>;
