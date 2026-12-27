"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  ["/services", "Services"], ["/work", "Work"], ["/academy", "Academy"], ["/insights", "Insights"], ["/about", "About"]
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  return <header className="site-header">
    <div className="wrap header-inner">
      <Link className="brand" href="/" aria-label="LISAVON home" onClick={() => setOpen(false)}>
        <Image src="/brand/monogram-ink.png" width={520} height={390} alt="" className="brand-mark" priority />
        <Image src="/brand/wordmark-ink.png" width={995} height={158} alt="LISAVON" className="brand-word" priority />
      </Link>
      <button ref={toggle} className="menu-toggle" type="button" aria-controls="main-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "×" : "☰"}</span>
      </button>
      <nav id="main-nav" className={"main-nav" + (open ? " is-open" : "")} aria-label="Main navigation">
        {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}
          aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}>{label}</Link>)}
        <Link href="/contact" className="button button-dark" onClick={() => setOpen(false)}>Start a Project <span aria-hidden="true">↗</span></Link>
      </nav>
    </div>
  </header>;
}
