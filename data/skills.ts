export type SkillGroup = { category: string; skills: string[] };

/** Mirrors "Technical Skills" in public/Annu_Kumari_AI_Developer.pdf. */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Generative AI & LLMs",
    skills: ["OpenAI API", "Anthropic Claude API", "Prompt Engineering", "Structured / JSON Outputs", "Streaming", "Context Management"],
  },
  {
    category: "RAG & Retrieval",
    skills: ["Chunking", "Embeddings", "Vector Databases", "Hybrid Search", "Elasticsearch", "Meilisearch"],
  },
  {
    category: "Agents & Orchestration",
    skills: ["Tool / Function Calling", "LangGraph", "Agentic Workflows", "MCP", "Grounding on Live Data"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Redux", "Tailwind CSS", "SSR / SSG / ISR"],
  },
  {
    category: "Backend & Data",
    skills: ["Node.js", "Express", "Python", "PHP / Laravel", "PostgreSQL", "MySQL", "MongoDB", "Supabase"],
  },
  {
    category: "Auth & Integrations",
    skills: ["JWT", "OAuth 2.0", "RBAC", "Stripe"],
  },
  {
    category: "DevOps & Cloud",
    skills: ["Docker", "Linux / Nginx", "CI/CD", "Vercel", "AWS"],
  },
  {
    category: "Testing & Tools",
    skills: ["Playwright", "Puppeteer", "Postman", "Git", "Claude Code"],
  },
];
