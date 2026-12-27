import type { MetadataRoute } from "next";
import { services, tracks, examples } from "@/lib/catalog";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL;
  if (!base) return [];
  const paths = ["/", "/services", "/work", "/academy", "/about", "/contact", "/privacy",
    ...services.map(s => "/services/" + s.slug), ...tracks.map(t => "/academy/" + t.slug), ...examples.map(e => "/work/" + e.slug)];
  return paths.map(path => ({ url: new URL(path, base).href }));
}
