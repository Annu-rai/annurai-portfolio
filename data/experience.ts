export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
  highlights?: string[];
  tech: string[];
};

/** Mirrors the work history in public/Annu_Kumari_AI_Developer.pdf. */
export const EXPERIENCES: Experience[] = [
  {
    period: "Sep 2026 — Present",
    role: "Independent Senior Consultant (AI & Full Stack)",
    company: "NAZZTEC · Independent consulting · Remote",
    description:
      "Developing the NAZZTEC AI Assistant, a conversational copilot for the NAZZTEC AI GRC (governance, risk & compliance) platform, and supporting its AI GRC and GovRAMP compliance work.",
    highlights: [
      "Building the copilot's LLM integration, prompt design and chat UI in React / Next.js with a Node.js backend",
      "Translating compliance requirements into AI GRC platform features as an AI GRC Analyst",
      "Organising security controls, policies and evidence for GovRAMP authorization",
      "Building the company website and contact flows; planning a CRM portal and careers-to-recruitment integration",
    ],
    tech: ["LLM APIs", "Next.js", "React", "Node.js", "AI GRC", "GovRAMP"],
  },
  {
    period: "Oct 2025 — Present",
    role: "Software Developer (Full Stack)",
    company: "Kaliper Technologies · Product SaaS · Remote",
    description:
      "Led full stack development of IMONET (real estate management SaaS) and TRADEDEQ (trading analytics), and shipped IMONET's contextual AI assistant.",
    highlights: [
      "RAG over property documents plus tool calling into live lease, invoice and maintenance APIs",
      "Retrieval layer with chunking, embeddings, vector search and role-aware filtering per Owner / Tenant / Manager",
      "System prompts and structured JSON outputs rendered as reliable UI, streamed into a React chat",
      "JWT, OAuth and Google login with RBAC (+30% engagement); reusable theming system (−20% dev time)",
      "40% faster page loads with SSR / SSG / ISR; Docker, Vercel and CI/CD deployments",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "RAG", "Tool Calling", "Docker"],
  },
  {
    period: "Jan 2024 — Sep 2025",
    role: "UI/UX Developer",
    company: "CoStrategix · Web agency · Remote",
    description:
      "Developed and maintained 20+ production WordPress websites for US, AU and CA clients across healthcare, real estate, construction and legal.",
    highlights: [
      "Custom PHP theme functionality, custom post types and MySQL-backed migrations",
      "WooCommerce and Shopify builds with payment gateway integration",
      "ADA / WCAG-compliant responsive interfaces, Core Web Vitals, Linux / Nginx hosting and SSL",
    ],
    tech: ["WordPress", "PHP", "MySQL", "WooCommerce", "Shopify", "Nginx"],
  },
  {
    period: "Sep 2022 — Jan 2024",
    role: "UI/UX Developer",
    company: "KwikCart.io · Noida · Remote",
    description:
      "Built e-commerce web applications consuming REST APIs for catalog, cart and order flows, working with PMs, designers and backend developers.",
    tech: ["HTML", "Tailwind CSS", "JavaScript", "jQuery", "REST APIs"],
  },
  {
    period: "Mar 2022 — Sep 2022",
    role: "UI Developer",
    company: "Saffron Tech · New Delhi · Hybrid",
    description: "Built responsive e-commerce UIs and HTML / CSS email templates.",
    tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
  },
  {
    period: "Aug 2020 — Mar 2022",
    role: "Senior Associate Developer",
    company: "Stelling Technology (RailYatri) · Noida · Hybrid",
    description:
      "Resolved stuck payment refunds with SQL against transaction databases, ran root-cause analysis, reconciled with payment gateways and compiled weekly production reports.",
    tech: ["SQL", "Payments", "Reporting"],
  },
  {
    period: "Mar 2018 — Jun 2020",
    role: "WordPress Developer",
    company: "Coach Builders India · New Delhi · Freelance",
    description:
      "Built the company website and custom WordPress themes from scratch; managed hosting and content.",
    tech: ["PHP", "MySQL", "Sass", "Bootstrap"],
  },
  {
    period: "Aug 2016 — Feb 2018",
    role: "HTML Developer",
    company: "Qudigit Technology · Noida · On-site",
    description: "Built cross-browser HTML5 / CSS3 landing pages and website modules.",
    tech: ["HTML5", "CSS3"],
  },
];

export const EDUCATION = {
  degree: "B.Tech, Electronics & Telecommunication Engineering",
  school: "SRM University (SRMU)",
  year: "2014",
};
