import {
  BrainCircuit,
  CarFront,
  CircleDot,
  Compass,
  GitBranch,
  Github,
  Linkedin,
  Rocket,
  Route,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react"

/** Icons for `personal.contacts[].icon` (data/personal.json). */
export const contactIcons: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
}

/** Icons for `interests[].icon` (data/about.json). */
export const interestIcons: Record<string, LucideIcon> = {
  rocket: Rocket,
  car: CarFront,
  cpu: Zap,
  volleyball: CircleDot,
}

/** Shown when an interest references an icon key that isn't mapped above. */
export const fallbackInterestIcon: LucideIcon = Compass

const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons"

function devicon(slug: string, variant = "original"): string {
  return `${DEVICON_BASE}/${slug}/${slug}-${variant}.svg`
}

/** Brand logos for skills, keyed by `skills[].name` (data/skills.json). */
export const skillLogos: Record<string, string> = {
  React: devicon("react"),
  "Next.js": devicon("nextjs"),
  TypeScript: devicon("typescript"),
  JavaScript: devicon("javascript"),
  "Tailwind CSS": devicon("tailwindcss"),
  "Node.js": devicon("nodejs"),
  FastAPI: devicon("fastapi"),
  Django: devicon("django", "plain"),
  ".NET": devicon("dot-net"),
  PostgreSQL: devicon("postgresql"),
  MongoDB: devicon("mongodb"),
  Redis: devicon("redis"),
  Elasticsearch: devicon("elasticsearch"),
  SQL: devicon("mysql"),
  Docker: devicon("docker"),
  Kubernetes: devicon("kubernetes", "plain"),
  Jenkins: devicon("jenkins"),
  Linux: devicon("linux"),
  Proxmox: devicon("proxmox"),
  Git: devicon("git"),
  Python: devicon("python"),
  C: devicon("c"),
  "C++": devicon("cplusplus"),
  "C#": devicon("csharp"),
  Java: devicon("java"),
  Rust: devicon("rust"),
  PyTorch: devicon("pytorch"),
  Pandas: devicon("pandas"),
}

/** Near-black logos that vanish on the dark background — rendered white there. */
export const darkSkillLogos: ReadonlySet<string> = new Set(["Next.js", "Rust", "Django", "Pandas"])

/** Skills without a brand logo get a meaningful icon instead. */
export const skillIcons: Record<string, LucideIcon> = {
  "OpenAI API": BrainCircuit,
  "OR-Tools": Route,
  Dataiku: Workflow,
  LakeFS: GitBranch,
}
