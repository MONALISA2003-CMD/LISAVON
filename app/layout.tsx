import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Measurement } from "@/components/measurement";
import { organizationData } from "@/lib/seo";
import "./globals.css";
import "./studio.css";
import "./studies.css";
import "./experience.css";
import "./showroom.css";
import "./walkthrough.css";
import "./spatial-showroom.css";

const siteUrl = process.env.SITE_URL;
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: "LISAVON | AI & Digital Engineering", template: "%s | LISAVON" },
  description: "LISAVON builds AI automation, web and mobile software, digital marketing strategies and practical technology training for Uganda and worldwide.",
  applicationName: "LISAVON",
  icons: { icon: "/brand/monogram-ink.png" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = organizationData();
  return <html lang="en" data-scroll-behavior="smooth"><body>
    {organization && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />}
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main">{children}</main>
    <footer className="site-footer"><div className="wrap">
      <div className="footer-inner">
        <div><Link className="footer-brand" href="/">LISAVON</Link><p>Build. Automate. Grow. Learn.</p></div>
        <nav aria-label="Footer navigation">
          <Link href="/services">Services</Link><Link href="/work">Work</Link><Link href="/academy">Academy</Link>
          <Link href="/insights">Insights</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link>
          <Measurement />
        </nav>
      </div>
      <div className="footer-note">© {new Date().getUTCFullYear()} LISAVON · Uganda</div>
    </div></footer>
  </body></html>;
}
