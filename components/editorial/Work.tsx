"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECTS, type Project } from "@/data/projects";
import { SITE } from "@/lib/constants";

const DECOS = ["circle", "bar", "disc", "circle", "bar", "disc"];

function requestAccess(name: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(`Access request: ${name} repository`)}`;
}

function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Screenshot when the project has one, otherwise a toned gradient with a shape. */
function Visual({ project, index, className, children }: {
  project: Project;
  index: number;
  className: string;
  children: React.ReactNode;
}) {
  const tone = `tone-${index % 6}`;
  return (
    <div className={`${className} ${project.image ? "" : tone}`}>
      {project.image ? (
        <div className="bg" style={{ backgroundImage: `url(${project.image})` }} />
      ) : (
        <i className={`deco ${DECOS[index % DECOS.length]}`} aria-hidden="true" />
      )}
      {children}
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const open = (i: number, el: HTMLElement) => {
    lastTrigger.current = el;
    setActive(i);
  };
  const close = () => {
    setActive(null);
    lastTrigger.current?.focus();
  };

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollTo({ top: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(null);
        lastTrigger.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const p = active !== null ? PROJECTS[active] : null;
  const total = PROJECTS.length;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <div className="work-grid">
        {PROJECTS.map((project, i) => {
          const tall = i % 5 === 0;
          const right = tall && i % 10 === 5;
          return (
            <button
              key={project.title}
              type="button"
              className={`project-card${tall ? " tall" : ""}${right ? " right" : ""}`}
              onClick={(e) => open(i, e.currentTarget)}
              aria-haspopup="dialog"
            >
              <Visual project={project} index={i} className="visual">
                <span className="v-title">{project.title}</span>
                <small>
                  {pad(i + 1)} / {pad(total)} · {project.liveUrl ? host(project.liveUrl) : "Private build"}
                </small>
              </Visual>
              <div className="project-meta">
                <span>{project.subtitle}</span>
                <b>{project.title}</b>
                <small>{project.tech.slice(0, 4).join(" · ")}</small>
              </div>
            </button>
          );
        })}
      </div>

      <div
        className={`case-drawer${p ? " is-open" : ""}`}
        aria-hidden={!p}
        inert={!p}
      >
        <button className="drawer-backdrop" aria-label="Close case study" tabIndex={-1} onClick={close} />
        <div
          className="drawer-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={p ? `${p.title} case study` : "Case study"}
        >
          <button ref={closeRef} className="drawer-close" onClick={close} aria-label="Close">
            ×
          </button>
          {p && active !== null && (
            <article className="drawer-content">
              <div className="case-label">
                Case study · {pad(active + 1)} / {pad(total)} · {p.subtitle}
              </div>
              <h2>{p.title}</h2>
              <p className="lead">{p.description}</p>

              <Visual project={p} index={active} className="case-image">
                <div className="c-title">{p.title}</div>
              </Visual>

              <div className="case-block">
                <h3>What I built</h3>
                <ul>
                  {p.contributions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="case-block">
                <h3>Stack</h3>
                <ul className="steps">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="case-block">
                <h3>Links</h3>
                <div className="case-links">
                  {p.liveUrl && (
                    <a className="text-link" href={p.liveUrl} target="_blank" rel="noreferrer">
                      View live ↗
                    </a>
                  )}
                  {p.repoUrl && !p.repoPrivate && (
                    <a className="text-link" href={p.repoUrl} target="_blank" rel="noreferrer">
                      Source code ↗
                    </a>
                  )}
                  {p.repoPrivate && (
                    <a className="text-link" href={requestAccess(p.title)}>
                      Private repo · request access
                    </a>
                  )}
                </div>
              </div>

              <div className="drawer-nav">
                <button onClick={() => setActive((active - 1 + total) % total)}>
                  <small>Previous</small>← {PROJECTS[(active - 1 + total) % total].title}
                </button>
                <button onClick={() => setActive((active + 1) % total)}>
                  <small>Next</small>
                  {PROJECTS[(active + 1) % total].title} →
                </button>
              </div>
            </article>
          )}
        </div>
      </div>
    </>
  );
}
