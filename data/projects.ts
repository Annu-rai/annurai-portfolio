export type Project = {
  title: string;
  subtitle: string;
  description: string;
  contributions: string[];
  tech: string[];
  /** Screenshot in /public/projects — e.g. "/projects/imonet.png". Optional; a gradient placeholder shows if omitted. */
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  /** Source is in a private GitHub repo — shown as "Private repo · request access" instead of a Source link. */
  repoPrivate?: boolean;
};

export const PROJECTS: Project[] = [
  {
    title: "AI E-commerce Assistant",
    subtitle: "AI Shopping Copilot · Trailhead Supply Co.",
    description:
      "An outdoor & travel gear storefront where an AI copilot uses tool calling to query live product, price and stock data, so its answers stay grounded and never invent products or prices.",
    contributions: [
      "Built the AI copilot with LLM tool calling over live catalog, pricing and inventory data",
      "Implemented hybrid vector + full-text search combining semantic and keyword matching",
      "Delivered the full storefront: catalog, cart and Stripe checkout",
      "Built the backend APIs behind the copilot and the store",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "LLM Tool Calling", "Vector Database", "Full-Text Search", "Stripe"],
    liveUrl: "https://ai-ecommerce-assistant-alpha.vercel.app/",
  },
  {
    title: "IMONET",
    subtitle: "AI-Powered Real Estate Management SaaS",
    description:
      "Real estate management SaaS with a contextual AI assistant that answers tenant, lease and contract questions, on top of role-based dashboards, lease tracking, invoicing (SEPA export) and maintenance ticketing.",
    contributions: [
      "Shipped a RAG + tool-calling assistant over property documents and live lease, invoice and maintenance APIs",
      "Built the retrieval layer: chunking, embeddings, vector search and role-aware filtering per Owner / Tenant / Manager",
      "Designed system prompts and structured JSON outputs rendered as cards, tables and actions, streamed into a React chat",
      "Led full stack development: REST APIs, multi-tenant PostgreSQL models, JWT / OAuth / Google login with RBAC",
      "40% faster page loads with SSR / SSG / ISR; Docker, Vercel and CI/CD deployments",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "OpenAI / Anthropic APIs", "RAG", "Tool Calling", "RBAC", "Docker"],
    liveUrl: "https://imonet.io/",
  },
  {
    title: "Nazztec GRC",
    subtitle: "Saudi Compliance Automation Platform (GRC SaaS)",
    description:
      "Bilingual (English / Arabic, full RTL) governance, risk and compliance platform for Saudi regulators — NCA ECC, CCC, DCC, OTCC, CSCC, SAMA CSF, PDPL (SDAIA), CST CRF and ISO 27001.",
    contributions: [
      "Built a unified control library mapping 279 requirements across 9 frameworks (“map once, comply many”)",
      "Delivered risk register (5×5 heatmaps, SAR exposure), vendor risk with a tokenised questionnaire portal, policies with approval workflow, audits and evidence tracking",
      "Implemented PDPL privacy workflows — records of processing, 30-day data-subject request and 72-hour SDAIA breach clocks",
      "Engineered auth, role-based access, multi-tenant isolation, audit trail and a typed Arabic/English i18n layer with Hijri dates",
    ],
    tech: ["Next.js 16", "TypeScript", "Server Actions", "SQLite", "Tailwind CSS v4", "i18n / RTL"],
    repoUrl: "https://github.com/Annu-rai/grc-tool-saudi",
    repoPrivate: true,
  },
  {
    title: "TRADEDEQ",
    subtitle: "Trading Analytics Platform",
    description: "Trading intelligence dashboard for market analysis.",
    contributions: [
      "Built a real-time KPI dashboard",
      "Implemented a dynamic widget system",
      "Designed filterable data tables",
      "Developed protected routes & Context API state management",
      "Created a scalable component architecture",
    ],
    tech: ["Next.js", "React", "TypeScript", "Context API"],
    image: "/projects/tradedeq.png",
    liveUrl: "https://app.tradedeq.com/app",
  },
  {
    title: "MarketinQ",
    subtitle: "Marketing Analytics & Campaign Dashboard",
    description:
      "All-in-one marketing analytics platform powered by FINDEQ, with real-time campaign & performance metrics.",
    contributions: [
      "Built the analytics dashboard UI with real-time campaign metrics",
      "Implemented secure auth (Email/Password & Google) with protected routes",
      "Developed a responsive, data-dense UI with filtering, pagination & REST API integration",
      "Optimized rendering with Next.js SSR / SSG / ISR strategies",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://app.marketinq.io/",
    repoUrl: "https://github.com/Annu-rai",
  },
  {
    title: "CIS Payroll",
    subtitle: "Contractor Payroll Console",
    description:
      "Interactive payroll demo for a contractor information system, walking through weekly timesheets and worker pay breakdowns via a live, client-side state machine.",
    contributions: [
      "Built a weekly timesheet view with per-worker pay breakdowns",
      "Designed a rules-based state machine to model pay-status transitions",
      "Ran state transitions entirely in the browser for instant, server-free interaction",
      "Structured the demo to mirror the real submission's backend transition rules",
    ],
    tech: ["TypeScript", "Next.js", "State Machine"],
    liveUrl: "https://cis-payroll-demo.vercel.app/",
  },
  {
    title: "Hive Template Importer",
    subtitle: "Inspection Template Import Tool (Hive Inspect Take-Home)",
    description:
      "Imports Spectora inspection report templates from spreadsheet/HTML exports into a structured, editable database, so a template can be edited or duplicated without touching the original.",
    contributions: [
      "Built the spreadsheet/HTML export → structured Postgres import pipeline",
      "Implemented template editing and duplication that never mutates the original import",
      "Sanitized untrusted spreadsheet uploads (CDN-pinned SheetJS build + sanitize-html) to avoid prototype-pollution/XSS risk",
      "Kept Supabase access server-only via server actions, service-role key never reaching the browser",
    ],
    tech: ["Next.js 16", "TypeScript", "Supabase", "Tailwind CSS v4"],
    liveUrl: "https://hive-inspect-template-importer.vercel.app/",
    repoUrl: "https://github.com/Annu-rai/hive-inspect-template-importer",
  },
  {
    title: "NOSTDS",
    subtitle: "Healthcare Verification Platform",
    description:
      "Confidential STD testing & verification directory connecting users to testing centres and labs.",
    contributions: [
      "Conducted a full black-box technical audit — SEO, performance, accessibility & security",
      "Flagged missing HTTP security headers on health-sensitive data and delivered a next.config.js fix",
      "Diagnosed a duplicate page-title bug and scoped JSON-LD structured data for local/health search",
      "Delivered a prioritized (P0–P2) fix list with Jira/Linear-ready tickets",
    ],
    tech: ["Next.js", "App Router", "nginx", "Security Headers"],
    image: "/projects/nostds.png",
    liveUrl: "https://nostds.com/",
  },
  {
    title: "NAZZTEC Website Redesign",
    subtitle: "Corporate Website — UAT Concepts & Build Specs",
    description:
      "Homepage redesign for NAZZTEC with three design concepts for client UAT, plus Webflow and WordPress build specifications for the chosen direction.",
    contributions: [
      "Designed three homepage concepts (incl. editorial and bold-statement directions) with cross-linked demos",
      "Built a fixed side-rail navigation, hero rotator and flagship services showcase",
      "Wrote Webflow and WordPress (ACF Pro, custom post types) implementation specs with section-to-template mapping",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Webflow", "WordPress"],
    liveUrl: "https://annu-rai.github.io/nazztec-website-uat/",
    repoUrl: "https://github.com/Annu-rai/nazztec-website-uat",
  },
  {
    title: "LittleSteps",
    subtitle: "Preschool Marketing & Lead-Capture Site",
    description:
      "Responsive marketing and admissions site for a (fictional) preschool chain, with a HubSpot CRM integration for admission enquiries.",
    contributions: [
      "Built homepage, programs index and program detail pages with the App Router",
      "Integrated HubSpot (CRM contacts + Forms API) for admission enquiries",
      "Designed a token-based Tailwind CSS v4 theme",
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "HubSpot API"],
    repoUrl: "https://github.com/Annu-rai/Little-steps",
    repoPrivate: true,
  },
];

export type OngoingProject = {
  name: string;
  description: string;
  stack: string;
  url: string;
};

/** Projects currently in active development. */
export const ONGOING_PROJECTS: OngoingProject[] = [
  {
    name: "Eshkon",
    description: "SaaS platform in active development.",
    stack: "Next.js / TypeScript",
    url: "https://eshkon-eta.vercel.app/",
  },
  {
    name: "Assessment Manager",
    description: "Assessment management dashboard with reporting.",
    stack: "Next.js / Vercel",
    url: "https://assessment-manager-five.vercel.app/",
  },
  {
    name: "MarketOracle",
    description: "Market intelligence & analytics frontend.",
    stack: "Next.js / React",
    url: "https://marketoracle-frontend.vercel.app/",
  },
];

export type OpenSourceProject = {
  name: string;
  description: string;
  stack: string;
  repoUrl: string;
  releaseUrl?: string;
};

/** Standalone open-source tools, published independently of client/SaaS work. */
export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    name: "alarm-clock-cli",
    description:
      "A dependency-free command-line alarm clock — standard library only, cross-platform, with recurring alarms, snooze, and a foreground daemon that rings alarms live in the terminal.",
    stack: "Python · stdlib only",
    repoUrl: "https://github.com/Annu-rai/alarm-clock-cli",
    releaseUrl: "https://github.com/Annu-rai/alarm-clock-cli/releases/tag/v0.1.1",
  },
];

export type GitHubRepo = {
  name: string;
  description: string;
  language: string;
  year: number;
  private: boolean;
  /** Repo page — only linked for public repos (private repos 404 for visitors). */
  repoUrl: string;
  liveUrl?: string;
};

export const GITHUB_PROFILE = "https://github.com/Annu-rai?tab=repositories";

/** Every project repository on GitHub, newest first. Private repos show a "request access" link. */
export const GITHUB_REPOS: GitHubRepo[] = [
  { name: "grc-tool-saudi", description: "Nazztec GRC — bilingual Saudi compliance automation platform (NCA, SAMA, PDPL, CST, ISO 27001).", language: "TypeScript", year: 2026, private: true, repoUrl: "https://github.com/Annu-rai/grc-tool-saudi" },
  { name: "nazztec-website-uat", description: "NAZZTEC corporate website redesign — three homepage concepts plus Webflow & WordPress build specs.", language: "HTML", year: 2026, private: false, repoUrl: "https://github.com/Annu-rai/nazztec-website-uat", liveUrl: "https://annu-rai.github.io/nazztec-website-uat/" },
  { name: "hive-inspect-template-importer", description: "Import, edit and duplicate Spectora inspection report templates (Hive Inspect take-home).", language: "TypeScript", year: 2026, private: false, repoUrl: "https://github.com/Annu-rai/hive-inspect-template-importer", liveUrl: "https://hive-inspect-template-importer.vercel.app/" },
  { name: "annurai-portfolio", description: "This portfolio — Next.js, TypeScript, Tailwind CSS & Framer Motion.", language: "TypeScript", year: 2026, private: false, repoUrl: "https://github.com/Annu-rai/annurai-portfolio", liveUrl: "https://annurai-portfolio.vercel.app/" },
  { name: "alarm-clock-cli", description: "Dependency-free, cross-platform command-line alarm clock with recurring alarms and snooze.", language: "Python", year: 2026, private: false, repoUrl: "https://github.com/Annu-rai/alarm-clock-cli" },
  { name: "beyoung-shopify", description: "Shopify storefront theme customisation built on Shopify Dawn.", language: "Liquid", year: 2026, private: true, repoUrl: "https://github.com/Annu-rai/beyoung-shopify" },
  { name: "Little-steps", description: "LittleSteps — preschool marketing & admissions site with HubSpot CRM integration.", language: "TypeScript", year: 2026, private: true, repoUrl: "https://github.com/Annu-rai/Little-steps" },
  { name: "marketoracle-ai-main", description: "MarketOracle — stock intelligence dashboard with live quotes and intraday charts.", language: "TypeScript", year: 2026, private: true, repoUrl: "https://github.com/Annu-rai/marketoracle-ai-main", liveUrl: "https://marketoracle-frontend.vercel.app/" },
  { name: "cis-payroll-assignment", description: "Contractor payroll console — weekly timesheets and a client-side pay-status state machine.", language: "TypeScript", year: 2026, private: true, repoUrl: "https://github.com/Annu-rai/cis-payroll-assignment", liveUrl: "https://cis-payroll-demo.vercel.app/" },
  { name: "assessment-manager", description: "Assessment management dashboard with reporting.", language: "JavaScript", year: 2026, private: false, repoUrl: "https://github.com/Annu-rai/assessment-manager", liveUrl: "https://assessment-manager-five.vercel.app/" },
  { name: "fictional", description: "Responsive landing page for a fictional brand.", language: "HTML", year: 2026, private: false, repoUrl: "https://github.com/Annu-rai/fictional" },
  { name: "marketoracle-frontend", description: "MarketOracle AI trading platform — frontend.", language: "TypeScript", year: 2026, private: true, repoUrl: "https://github.com/Annu-rai/marketoracle-frontend", liveUrl: "https://marketoracle-frontend.vercel.app/" },
  { name: "marketoracle-backend", description: "MarketOracle AI trading platform — backend API.", language: "JavaScript", year: 2026, private: true, repoUrl: "https://github.com/Annu-rai/marketoracle-backend" },
  { name: "Eshkon", description: "SaaS platform built from Vercel templates (in active development).", language: "TypeScript", year: 2026, private: false, repoUrl: "https://github.com/Annu-rai/Eshkon", liveUrl: "https://eshkon-eta.vercel.app/" },
  { name: "IMONET.io", description: "IMONET — real estate SaaS dashboard with multi-tenant branding and analytics.", language: "JavaScript", year: 2025, private: true, repoUrl: "https://github.com/Annu-rai/IMONET.io", liveUrl: "https://imonet.io/" },
  { name: "MY-HOME-ROCKS", description: "Early HTML/CSS website project.", language: "HTML", year: 2022, private: false, repoUrl: "https://github.com/Annu-rai/MY-HOME-ROCKS" },
];

export type ClientSite = {
  name: string;
  platform: string;
  url: string;
};

/** 20+ delivered production sites across real estate, healthcare, construction & e-commerce. */
export const CLIENT_SITES: ClientSite[] = [
  { name: "Assessment Manager", platform: "Next.js / Vercel", url: "https://assessment-manager-five.vercel.app/" },
  { name: "Architizer Platform", platform: "Web Platform", url: "https://architizer.founddigitally.au/" },
  { name: "Found Digitally — Real Estate", platform: "Web Platform", url: "https://founddigitally.au/realestate/" },
  { name: "Jaihra Business", platform: "Web Platform", url: "https://founddigitally.au/jaihra/" },
  { name: "Resilient Option", platform: "Webflow", url: "https://www.resilientoption.com/" },
  { name: "Polaris One", platform: "Webflow", url: "https://www.polarisone.com/" },
  { name: "Social Brew", platform: "Shopify", url: "https://socialbrew.us/" },
  { name: "BS Kitchen & Bedroom", platform: "WordPress", url: "https://bskitchenandbedroom.com/" },
  { name: "St Ives Family Dental", platform: "WordPress", url: "https://stivesfamilydental.com.au/" },
  { name: "Saahil Moving Services", platform: "WordPress", url: "https://saahilmovings.com/" },
  { name: "Jodhka Agrovet", platform: "WordPress", url: "https://jodhkaagrovet.com/" },
  { name: "BSP Pattaya", platform: "WordPress", url: "https://bsppattaya.com/" },
  { name: "Bathroom Renovation Platform", platform: "WordPress", url: "https://thewebcrawlers.com/bathrooms/" },
  { name: "Boyle Brothers Energy", platform: "WordPress", url: "https://boylebrothersenergy.com/" },
  { name: "Music AI App", platform: "WordPress", url: "https://musicaiapp.com/" },
  { name: "Adean Law", platform: "WordPress", url: "https://www.adean.law/" },
  { name: "NitPixies", platform: "WordPress", url: "https://nitpixies.com/" },
  { name: "MK Roofing & Siding", platform: "WordPress", url: "https://mk-roofingandsiding.com/" },
  { name: "Baker Bristol Pet Hospital", platform: "WordPress", url: "https://bakerbristolpethospital.com/" },
  { name: "Swift Restoration", platform: "WordPress", url: "https://swiftrestorationcompany.com/" },
  { name: "Seacliff Animal Hospital", platform: "Elementor", url: "https://seacliffanimalhospital.com/" },
  { name: "South Coast Pet Hospital", platform: "Elementor", url: "https://southcoastpethospital.com/" },
  { name: "Brook Ellis Veterinary", platform: "WordPress", url: "https://brookellisvet.com/" },
  { name: "Bryn Mawr Dental Care", platform: "WordPress", url: "https://brynmawrdentalcare.com/" },
  { name: "Milestone Therapy Group", platform: "WordPress", url: "https://milestonetherapygroup.com/" },
  { name: "Hynes Construction", platform: "WordPress", url: "https://hynesconstruction.com/" },
];
