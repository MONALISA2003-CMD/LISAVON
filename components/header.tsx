"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { groups, services } from "@/lib/catalog";

const links = [
  ["/services", "Services"], ["/work", "Work"], ["/academy", "Academy"], ["/insights", "Insights"], ["/about", "About"]
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const areaToggle = useRef<HTMLButtonElement>(null);
  const areaMenu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  useEffect(() => {
    if (!areasOpen) return;
    const close = (event: PointerEvent) => {
      if (!areaMenu.current?.contains(event.target as Node)) setAreasOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopImmediatePropagation();
        setAreasOpen(false);
        areaToggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape, true);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape, true);
    };
  }, [areasOpen]);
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
        <div className="nav-services" ref={areaMenu}>
          <Link href="/services" onClick={() => { setOpen(false); setAreasOpen(false); }} aria-current={pathname === "/services" ? "page" : undefined}>Services</Link>
          <button ref={areaToggle} type="button" className="area-toggle" aria-label="Browse service areas" aria-expanded={areasOpen} aria-controls="service-areas" onClick={() => setAreasOpen(!areasOpen)}><span aria-hidden="true">⌄</span></button>
          {areasOpen && <div className="area-menu" id="service-areas">
            {groups.map(group => <div key={group}><strong>{group}</strong>
              {services.filter(s => s.group === group).map(s => <Link key={s.slug} href={"/services/" + s.slug} onClick={() => { setOpen(false); setAreasOpen(false); }}>{s.title}</Link>)}
            </div>)}
          </div>}
        </div>
        {links.slice(1).map(([href, label]) => <Link key={href} href={href} onClick={() => { setOpen(false); setAreasOpen(false); }}
          aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}>{label}</Link>)}
        <Link href="/contact" className="button button-dark" onClick={() => setOpen(false)}>Start a Project <span aria-hidden="true">↗</span></Link>
      </nav>
    </div>
  </header>;
}
