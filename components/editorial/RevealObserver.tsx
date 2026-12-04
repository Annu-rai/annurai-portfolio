"use client";

import { useEffect } from "react";

const TARGETS =
  ".section-kicker, .section-head, .project-card, .showcase-row, .spec-card, .service-grid > div, .toolkit, .process, .about-grid, .info-cards, .timeline .case-block, .archive-cols > div, .contact-links";

/** Fades content up as it scrolls into view (skipped for reduced-motion users). */
export default function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    els.forEach((el, i) => {
      el.classList.add("reveal");
      if (el.matches(".project-card, .spec-card, .service-grid > div")) {
        el.style.transitionDelay = `${(i % 4) * 70}ms`;
      }
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
