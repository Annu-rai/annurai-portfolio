import Nav from "@/components/editorial/Nav";
import Work from "@/components/editorial/Work";
import RevealObserver from "@/components/editorial/RevealObserver";
import { SITE, FOCUS_AREAS } from "@/lib/constants";
import { EXPERIENCES, EDUCATION } from "@/data/experience";
import { SKILL_GROUPS } from "@/data/skills";
import {
  PROJECTS,
  ONGOING_PROJECTS,
  OPEN_SOURCE_PROJECTS,
  CLIENT_SITES,
  GITHUB_REPOS,
  GITHUB_PROFILE,
} from "@/data/projects";
import { SOCIALS } from "@/data/social";

const pad = (n: number) => String(n).padStart(2, "0");
const social = (label: string) => SOCIALS.find((s) => s.label === label)?.href ?? "#";

const SERVICES = [
  {
    title: "LLM Apps & Copilots",
    copy: "Conversational copilots on OpenAI and Claude, with answers grounded in live business data.",
    points: ["Prompt engineering & system prompts", "Structured / JSON outputs rendered as UI", "Streaming chat interfaces", "Secure, role-aware data access"],
  },
  {
    title: "RAG, Agents & MCP",
    copy: "Retrieval pipelines and agentic workflows that call real tools instead of guessing.",
    points: ["Chunking, embeddings & vector search", "Hybrid vector + full-text search", "Tool / function calling & LangGraph", "Model Context Protocol (MCP)"],
  },
  {
    title: "Full Stack & SaaS",
    copy: "From prompt and retrieval design to API, UI and deployment, owned end to end.",
    points: ["Next.js + Node.js / Python", "Multi-tenant SaaS with RBAC", "SSR / SSG / ISR & Core Web Vitals", "Docker, Nginx, Vercel, AWS & CI/CD"],
  },
];

const LAB = [
  ...ONGOING_PROJECTS.map((p) => ({
    name: p.name,
    label: `In progress · ${p.stack}`,
    copy: p.description,
    href: p.url,
    cta: "View live build →",
    live: true,
  })),
  ...OPEN_SOURCE_PROJECTS.map((p) => ({
    name: p.name,
    label: `Open source · ${p.stack}`,
    copy: p.description,
    href: p.repoUrl,
    cta: "View on GitHub →",
    live: false,
  })),
];

export default function Home() {
  return (
    <>
      <Nav />
      <RevealObserver />

      <main id="top">
        {/* Hero */}
        <section className="section hero">
          <div className="eyebrow">LLM apps · RAG · AI agents · MCP · Full stack · AI GRC</div>
          <div className="hero-grid">
            <h1>
              I build
              <br />
              <em>AI products.</em>
            </h1>
            <div className="hero-copy">
              <p>{SITE.intro}</p>
              <ul className="tags">
                {FOCUS_AREAS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="#work" className="arrow-link hero-cta">
                Explore my work <span>↓</span>
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-word">
              Ask
              <br />
              Retrieve
              <br />
              Act
            </div>
            <div className="hero-art-note">
              AI & FULL STACK PORTFOLIO
              <br />
              {SITE.name.toUpperCase()} · {SITE.role.toUpperCase()}
            </div>
          </div>
          <div className="showcase-row">
            <span>↓ Click any project below to view what I built, the stack & links</span>
            <a href={SITE.resumeUrl} target="_blank" rel="noreferrer">
              Download resume ↗
            </a>
          </div>
        </section>

        {/* 01 Work */}
        <section id="work" className="section">
          <div className="section-kicker">01 / Selected work</div>
          <div className="section-head">
            <h2>
              Real
              <br />
              <em>product work.</em>
            </h2>
            <p>
              {PROJECTS.length} shipped products, from AI copilots and RAG assistants to compliance SaaS and
              trading analytics. Each one opens a short case study.
            </p>
          </div>
          <Work />
        </section>

        {/* 02 Lab */}
        <section id="lab" className="section full lab">
          <div style={{ maxWidth: 1300, margin: "auto" }}>
            <div className="section-kicker">02 / In progress & open source</div>
            <div className="section-head">
              <h2>
                On the
                <br />
                <em>workbench.</em>
              </h2>
              <p>Products in active development and open-source tools, live and evolving.</p>
            </div>
          </div>
          <div className="spec-grid">
            {LAB.map((item, i) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className="spec-card">
                <div className={`spec-visual tone-${(i + 1) % 6}`}>
                  <i className={`deco ${["bar", "circle", "disc", "bar"][i % 4]}`} aria-hidden="true" />
                  <b>{item.name}.</b>
                  <span>{item.live ? "Live build" : "Open source"}</span>
                </div>
                <small>
                  {item.live && <span className="live-dot" aria-hidden="true" />}
                  {item.label}
                </small>
                <h3>{item.name}</h3>
                <p>{item.copy}</p>
                <span className="go">{item.cta}</span>
              </a>
            ))}
          </div>
        </section>

        {/* 03 Services */}
        <section id="services" className="section full services">
          <div style={{ maxWidth: 1500, margin: "auto" }}>
            <div className="section-kicker">03 / What I do</div>
            <div className="section-head">
              <h2>
                What I bring
                <br />
                <em>to the table.</em>
              </h2>
              <p>
                I own the full lifecycle, from prompt and retrieval design to API, UI and deployment, so the AI
                actually works inside the product.
              </p>
            </div>
            <div className="service-grid">
              {SERVICES.map((s, i) => (
                <div key={s.title}>
                  <div className={`service-visual tone-${[3, 1, 2][i]}`}>{pad(i + 1)}</div>
                  <div className="service-copy">
                    <h3>{s.title}</h3>
                    <p>{s.copy}</p>
                    <ul>
                      {s.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <div className="toolkit">
              {SKILL_GROUPS.map((g) => (
                <div key={g.category}>
                  <small>{g.category}</small>
                  <ul>
                    {g.skills.map((sk) => (
                      <li key={sk}>{sk}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="process" aria-label="How I work">
              <span>Prompt</span> <b>→</b> <span>Retrieve</span> <b>→</b> <span>Ground</span> <b>→</b>{" "}
              <span>Build</span> <b>→</b> <span>Ship</span>
            </div>
          </div>
        </section>

        {/* 04 About */}
        <section id="about" className="section about">
          <div className="section-kicker">04 / About me</div>
          <div className="about-grid" style={{ marginTop: 35 }}>
            <h2>
              I ground
              <br />
              the model.
              <br />
              <em>Then I ship it.</em>
            </h2>
            <div>
              <p>
                AI-focused full stack developer with 8+ years in web development and 3+ years building
                production applications with React, Next.js, TypeScript, Node.js and Python.
              </p>
              <p>
                I&apos;ve shipped AI assistants inside real estate SaaS, e-commerce and GRC platforms, plus
                multi-tenant dashboards and 20+ production websites for clients in the US, Australia and
                Canada. Right now I&apos;m an Independent Senior Consultant for NAZZTEC.
              </p>
              <a className="text-link" href={SITE.resumeUrl} target="_blank" rel="noreferrer">
                Download resume ↗
              </a>
            </div>
          </div>
          <div className="info-cards">
            <div>
              <small>Current</small>
              <b>Independent Senior Consultant, NAZZTEC</b>
            </div>
            <div>
              <small>Experience</small>
              <b>8+ years web · 3+ years production apps</b>
            </div>
            <div>
              <small>Availability</small>
              <b>Immediate · {SITE.location} · Remote / Hybrid</b>
            </div>
            <div>
              <small>Education</small>
              <b>
                {EDUCATION.degree}, {EDUCATION.school} ({EDUCATION.year})
              </b>
            </div>
          </div>
          <div className="timeline">
            {EXPERIENCES.map((e) => (
              <div key={e.period} className="case-block">
                <h3>{e.period}</h3>
                <div>
                  <p className="role">{e.role}</p>
                  <p className="company">{e.company}</p>
                  <p>{e.description}</p>
                  {e.highlights && (
                    <ul className="highlights">
                      {e.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                  <ul className="pill-row">
                    {e.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 Archive */}
        <section id="archive" className="section" style={{ paddingTop: 40 }}>
          <div className="section-kicker">05 / Archive</div>
          <div className="section-head">
            <h2>
              {CLIENT_SITES.length}+ sites.
              <br />
              <em>{GITHUB_REPOS.length} repos.</em>
            </h2>
            <p>Client websites live in production, and every project repository on GitHub.</p>
          </div>
          <div className="archive-cols">
            <div>
              <h3>
                <span>Client work · live sites</span>
              </h3>
              <ul className="index-list">
                {CLIENT_SITES.map((s, i) => (
                  <li key={s.url}>
                    <a className="index-row" href={s.url} target="_blank" rel="noreferrer">
                      <i>{pad(i + 1)}</i>
                      <b>{s.name}</b>
                      <em>{s.platform}</em>
                      <span>↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>
                <span>GitHub repositories</span>
                <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
                  View all ↗
                </a>
              </h3>
              <ul className="index-list">
                {GITHUB_REPOS.map((r) => (
                  <li key={r.name} className="repo-row">
                    <div className="top">
                      <b>{r.name}</b>
                      <span className={`badge${r.private ? "" : " pub"}`}>{r.private ? "Private" : "Public"}</span>
                    </div>
                    <p>{r.description}</p>
                    <div className="links">
                      <span>
                        {r.language} · {r.year}
                      </span>
                      {r.liveUrl && (
                        <a href={r.liveUrl} target="_blank" rel="noreferrer">
                          Live ↗
                        </a>
                      )}
                      {r.private ? (
                        <a
                          href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Access request: ${r.name} repository`)}`}
                        >
                          Request access
                        </a>
                      ) : (
                        <a href={r.repoUrl} target="_blank" rel="noreferrer">
                          Source ↗
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 06 Contact */}
        <section id="contact" className="section full contact">
          <div style={{ maxWidth: 1500, margin: "auto" }}>
            <div className="section-kicker">06 / Let&apos;s connect</div>
            <h2>
              Looking for an
              <br />
              <em>AI developer?</em>
            </h2>
            <p className="lede">
              Open to AI Developer, AI Engineer (LLM Apps), Full Stack AI Developer and AI GRC roles. I&apos;m
              available immediately, remote or hybrid, and I&apos;ve worked with teams across the US, Canada and Australia.
            </p>
            <div className="contact-links">
              <a href={`mailto:${SITE.email}`}>
                {SITE.email} <small>EMAIL ↗</small>
              </a>
              <a href={social("LinkedIn")} target="_blank" rel="noreferrer">
                LinkedIn <small>CONNECT ↗</small>
              </a>
              <a href={social("GitHub")} target="_blank" rel="noreferrer">
                GitHub <small>CODE ↗</small>
              </a>
              <a href={SITE.resumeUrl} target="_blank" rel="noreferrer">
                Resume <small>PDF ↗</small>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>
          © {new Date().getFullYear()} {SITE.name}
        </span>
        <span>{SITE.role} · Built with Next.js</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
