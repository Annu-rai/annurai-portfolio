import Nav from "@/components/editorial/Nav";
import Work from "@/components/editorial/Work";
import RevealObserver from "@/components/editorial/RevealObserver";
import { SITE, FOCUS_AREAS } from "@/lib/constants";
import { EXPERIENCES } from "@/data/experience";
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
    title: "SaaS & Dashboards",
    copy: "Multi-tenant SaaS dashboards with real-time KPI analytics, widgets and filterable data tables.",
    points: ["Multi-tenant branding & isolation", "Role-Based Access Control (RBAC)", "Real-time KPI analytics", "Secure auth & protected routes"],
  },
  {
    title: "Frontend Architecture",
    copy: "I own the frontend end to end: component systems, state, and the rendering strategy.",
    points: ["Next.js App Router & Server Actions", "SSR / SSG / ISR rendering", "Scalable component architecture", "i18n with full RTL support"],
  },
  {
    title: "Performance & SEO",
    copy: "Fast, findable, accessible sites across real estate, healthcare, construction and e-commerce.",
    points: ["Core Web Vitals optimisation", "Technical SEO & structured data", "Security headers & audits", "WordPress, Webflow & Shopify builds"],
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
          <div className="eyebrow">SaaS platforms · Dashboards · Frontend architecture · Performance</div>
          <div className="hero-grid">
            <h1>
              I build
              <br />
              <em>SaaS platforms.</em>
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
              Build
              <br />
              Ship
              <br />
              Scale
            </div>
            <div className="hero-art-note">
              FRONTEND PORTFOLIO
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
              {PROJECTS.length} shipped platforms and builds, from compliance SaaS and trading analytics to AI
              commerce. Each one opens a short case study.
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
                From architecture to the last Core Web Vital: I design frontend systems that scale with the
                product and the team behind it.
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
                      <li key={sk.name}>{sk.name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="process" aria-label="How I work">
              <span>Brief</span> <b>→</b> <span>Architecture</span> <b>→</b> <span>Build</span> <b>→</b>{" "}
              <span>Optimise</span> <b>→</b> <span>Ship</span>
            </div>
          </div>
        </section>

        {/* 04 About */}
        <section id="about" className="section about">
          <div className="section-kicker">04 / About me</div>
          <div className="about-grid" style={{ marginTop: 35 }}>
            <h2>
              I architect
              <br />
              the frontend.
              <br />
              <em>Then I ship it.</em>
            </h2>
            <div>
              <p>{SITE.intro}</p>
              <p>
                I&apos;ve delivered 20+ production websites and architected multi-tenant SaaS dashboards for
                clients across the US, Australia and Canada, with a focus on RBAC, performance, and clean,
                scalable architecture.
              </p>
              <a className="text-link" href={SITE.resumeUrl} target="_blank" rel="noreferrer">
                Download resume ↗
              </a>
            </div>
          </div>
          <div className="info-cards">
            <div>
              <small>Current</small>
              <b>{SITE.role}</b>
            </div>
            <div>
              <small>Focus</small>
              <b>SaaS dashboards, multi-tenancy & RBAC</b>
            </div>
            <div>
              <small>Delivered</small>
              <b>20+ production sites · 3 SaaS platforms</b>
            </div>
            <div>
              <small>Clients in</small>
              <b>US · Canada · Australia</b>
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
              Looking for a
              <br />
              <em>frontend engineer?</em>
            </h2>
            <p className="lede">
              I&apos;ve partnered with founders and product teams across the US, Canada and Australia. Have a
              project in mind? My inbox is always open.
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
