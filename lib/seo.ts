import type { Metadata } from "next";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const canonical = process.env.SITE_URL ? new URL(path, process.env.SITE_URL).href : undefined;
  return {
    title, description,
    ...(canonical ? { alternates: { canonical }, openGraph: { title, description, url: canonical, siteName: "LISAVON", type: "website" } } : {})
  };
}

export function organizationData() {
  if (!process.env.SITE_URL) return null;
  return {
    "@context": "https://schema.org", "@type": "Organization", name: "LISAVON",
    url: new URL("/", process.env.SITE_URL).href,
    description: "AI, software engineering, digital marketing and technology training.",
    areaServed: "Uganda"
  };
}
