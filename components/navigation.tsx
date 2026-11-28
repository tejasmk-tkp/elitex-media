"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation({ links }: { links: string[][] }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const desktop = useRef<HTMLElement>(null);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 768px)");
    const reset = () => {
      if (!breakpoint.matches) return;
      if (panel.current?.contains(document.activeElement) || document.activeElement === toggle.current) {
        desktop.current?.querySelector("a")?.focus();
      }
      setOpen(false);
    };
    breakpoint.addEventListener("change", reset);
    return () => breakpoint.removeEventListener("change", reset);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return <>
    <nav ref={desktop} className="desktop-nav" aria-label="Primary">{links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
    <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav ref={panel} hidden={!open} id="mobile-nav" className="mobile-nav" aria-label="Mobile">{links.map(([name, href]) =>
      <a key={href} href={href} onClick={() => {
        setOpen(false);
        document.getElementById(href.slice(1))?.focus({ preventScroll: true });
      }}>{name}</a>
    )}</nav>
  </>;
}
