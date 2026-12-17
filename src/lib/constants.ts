export const SITE_CONFIG = {
  name: "Andrew Vu",
  title: "Andrew Vu — AI Infrastructure Engineer",
  jobTitle: "AI Infrastructure Engineer",
  description:
    "AI infrastructure engineer, founder of StrokeVision, and former NCAA Division I tennis player. Software projects and cybersecurity case studies.",
  url: "https://andrewvu.tech",
  email: "andrewv11789@gmail.com",
  github: "https://github.com/Vuand",
  linkedin: "https://www.linkedin.com/in/andrewvu189/",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/security", label: "Security" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Home page scroll-spy targets. "Security" is a route, not a section, so it
 * is appended as a link — otherwise it would be unreachable from the nav
 * while the visitor is on the home page.
 *
 * Keep this in the same order as the sections in app/page.tsx: the scroll-spy
 * takes the last entry that has passed the top of the window.
 */
export const HOME_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

/**
  * Routes surfaced in the home-page nav alongside the scroll-spy sections.
  * Kept to one entry: the home nav already renders six scroll-spy sections,
  * and adding more routes pushed it to eight items that crowded the bar.
  * /resume is linked from the end of the Experience section and the footer,
  * so Security — the less discoverable surface — takes the slot.
  */
export const HOME_NAV_ROUTES = [
  { href: "/security", label: "Security" },
] as const;

export const INFRASTRUCTURE_SKILLS = [
  {
    name: "Systems",
    skills: ["Linux", "Bash", "Python"],
  },
  {
    name: "Orchestration",
    skills: ["Kubernetes"],
  },
  {
    name: "GPU Infrastructure",
    skills: ["NVIDIA GPUs", "NVLink", "GPU diagnostics"],
  },
  {
    name: "High-Performance Networking",
    skills: ["InfiniBand", "RoCE", "RDMA"],
  },
  {
    name: "Observability",
    skills: ["Grafana", "Prometheus", "PromQL"],
  },
  {
    name: "Troubleshooting",
    skills: [
      "NVIDIA Xid error analysis",
      "Hardware diagnostics",
      "Root cause analysis",
    ],
  },
] as const;

export const SOFTWARE_SKILLS = [
  {
    name: "Languages",
    skills: ["Python", "JavaScript/TypeScript", "Java", "C/C++", "SQL"],
  },
  {
    name: "Web & Mobile",
    skills: [
      "FastAPI",
      "React Native",
      "Next.js",
      "React",
      "Node.js",
      "Angular",
      "HTML/CSS",
      "WordPress",
    ],
  },
  {
    name: "APIs & Data",
    skills: ["REST", "JSON Schema", "Swagger/OpenAPI", "Postman"],
  },
  {
    name: "Cloud & DevOps",
    skills: ["Docker", "GitHub Actions", "GCP", "AWS", "CI/CD"],
  },
  {
    name: "Databases & Queues",
    skills: ["PostgreSQL", "Redis", "Celery", "MySQL", "MongoDB", "Prisma"],
  },
  {
    name: "AI/ML",
    skills: ["LLM integration", "Prompt engineering", "NLP", "ML fundamentals"],
  },
] as const;

export const SECURITY_SKILLS = [
  {
    name: "Secure Development",
    skills: [
      "Secure API design",
      "Input validation & sanitization",
      "HMAC signing & verification",
      "Secrets management",
    ],
  },
  {
    name: "Access Control",
    skills: ["IAM", "RBAC (Clerk, custom)", "Least privilege", "Role gating"],
  },
  {
    name: "Data Integrity",
    skills: [
      "Cryptography",
      "Append-only ledgers",
      "Idempotency keys",
      "Replay protection",
      "PII hashing",
    ],
  },
  {
    name: "Analysis & Tooling",
    skills: [
      "Digital forensics",
      "Vulnerability assessment",
      "Network security",
      "Threat modeling",
      "Network analysis",
      "Wireshark",
    ],
  },
  {
    name: "Hardening & Compliance",
    skills: ["Server hardening", "DNS security", "PCI-compliant payments", "ADA compliance"],
  },
  {
    name: "Process & Governance",
    skills: ["Security governance", "SDLC integration", "Agile/Scrum", "QA testing"],
  },
] as const;
