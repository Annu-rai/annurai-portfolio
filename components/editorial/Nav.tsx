"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/constants";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#lab", label: "Lab" },
  { href: "#services", label: "What I Do" },
  { href: "#about", label: "About" },
  { href: "#archive", label: "Archive" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <a href="#top" className="brand">
        {SITE.name.toUpperCase()}
      </a>
      <button
        className="menu"
        aria-expanded={open}
        aria-controls="navlinks"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "CLOSE" : "MENU"}
      </button>
      <nav id="navlinks" className={`navlinks${open ? " open" : ""}`} aria-label="Main">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label.toUpperCase()}
          </a>
        ))}
        <a href={SITE.resumeUrl} target="_blank" rel="noreferrer" className="nav-resume">
          RESUME ↗
        </a>
      </nav>
    </header>
  );
}
