"use client"

import { ExternalLink, FolderGit2, Github } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { SignatureCard } from "@/components/ui/signature-card"
import { TechTags } from "@/components/ui/tech-tags"
import { useLanguage } from "@/contexts/language-context"
import { ui } from "@/lib/content"
import type {
  AccentKey,
  Localized,
  Project,
  ProjectCategory,
  ProjectOrigin,
} from "@/types/portfolio"

export const CATEGORY_LABELS: Record<ProjectCategory, Localized> = {
  "AI & Data": { fr: "IA & Data", en: "AI & Data" },
  Web: { fr: "Web", en: "Web" },
  Application: { fr: "Application", en: "Application" },
}

const CATEGORY_ACCENT: Record<ProjectCategory, AccentKey> = {
  "AI & Data": "tertiary",
  Web: "primary",
  Application: "accent",
}

const ORIGIN_LABELS: Record<ProjectOrigin, Localized> = {
  Personal: { fr: "Personnel", en: "Personal" },
  University: { fr: "Universitaire", en: "University" },
  Professional: { fr: "Professionnel", en: "Professional" },
}

/** Stack tags shown before collapsing the rest into a "+N" chip. */
const MAX_TAGS = 5

const linkButton = buttonVariants({ variant: "glass", size: "icon" })

interface ProjectCardProps {
  project: Project
  /** 1-based position in the grid, shown as a watermark. */
  position: number
}

export function ProjectCard({ project, position }: ProjectCardProps) {
  const { t } = useLanguage()
  const title = t(project.title)

  return (
    <SignatureCard
      className="h-full rounded-2xl"
      accent={CATEGORY_ACCENT[project.category]}
      intensity={7}
    >
      <article className="group flex h-full flex-col">
        {/* Editorial header: decorative texture + category */}
        <div className="relative h-28 shrink-0 overflow-hidden border-b border-border/40">
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage: "radial-gradient(var(--card-accent) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in oklch, var(--card-accent) 22%, transparent), transparent 70%)",
            }}
          />
          <span
            aria-hidden
            className="absolute right-3 top-0 select-none font-mono text-6xl font-bold leading-none text-foreground/5"
          >
            {String(position).padStart(2, "0")}
          </span>
          <div className="glass absolute left-5 top-5 flex size-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110">
            <FolderGit2 className="size-6 text-(--card-accent)" aria-hidden />
          </div>
          <p className="absolute bottom-2.5 left-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em]">
            <span className="text-(--card-accent)">{t(CATEGORY_LABELS[project.category])}</span>
            <span className="text-muted-foreground/60">/ {t(ORIGIN_LABELS[project.origin])}</span>
          </p>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-start justify-between gap-4">
            <h3 className="accent-on-hover line-clamp-1 text-lg font-bold">{title}</h3>
            <div className="flex shrink-0 items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkButton}
                  aria-label={`${title} — GitHub`}
                >
                  <Github className="size-4" aria-hidden />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkButton}
                  aria-label={`${title} — ${t(ui.viewDemo)}`}
                >
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              )}
            </div>
          </div>

          {/* Fixed three-line block keeps every card in a row the same height. */}
          <p className="mb-4 line-clamp-3 min-h-[3.75rem] text-sm leading-relaxed text-muted-foreground">
            {t(project.description)}
          </p>

          <TechTags
            items={project.stack}
            max={MAX_TAGS}
            label={t(ui.technologies)}
            className="mt-auto"
          />
        </div>
      </article>
    </SignatureCard>
  )
}
