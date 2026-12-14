"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { SectionTitle } from "@/components/section-title"
import { useLanguage } from "@/contexts/language-context"
import { featuredProjects, otherProjects } from "@/lib/content"
import { actionSecondary, display, frame, label, pill } from "@/lib/ui"
import { cn } from "@/lib/utils"
import type { Localized, Project, ProjectCategory, ProjectOrigin } from "@/types/portfolio"

type CategoryFilter = ProjectCategory | "all"

const FILTERS: CategoryFilter[] = ["all", "AI & Data", "Web", "Application"]

const CATEGORY_LABELS: Record<ProjectCategory, Localized> = {
  "AI & Data": { fr: "IA & Data", en: "AI & Data" },
  Web: { fr: "Web", en: "Web" },
  Application: { fr: "Application", en: "Application" },
}

const ORIGIN_LABELS: Record<ProjectOrigin, Localized> = {
  Personal: { fr: "Projet personnel", en: "Personal project" },
  University: { fr: "Projet d'école", en: "School project" },
  Professional: { fr: "Projet professionnel", en: "Professional project" },
}

const INITIAL_COUNT = 6

function ProjectLink({ project }: { project: Project }) {
  const { t } = useLanguage()
  const href = project.github ?? project.demo
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent hover:underline"
    >
      {project.github
        ? t({ fr: "Voir le code", en: "View the code" })
        : t({ fr: "Voir la démo", en: "View demo" })}
      <ArrowUpRight
        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden
      />
      <span className="sr-only">: {t(project.title)}</span>
    </a>
  )
}

export function Projects() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<CategoryFilter>("all")
  const [expanded, setExpanded] = useState(false)

  const matching =
    filter === "all" ? otherProjects : otherProjects.filter((p) => p.category === filter)
  const visible = expanded ? matching : matching.slice(0, INITIAL_COUNT)
  const hiddenCount = matching.length - INITIAL_COUNT

  return (
    <section id="projects" aria-labelledby="projects-title" className={cn(frame, "py-20 sm:py-28")}>
      <SectionTitle id="projects">
        {t({
          fr: "Des projets choisis, de l'IA appliquée aux systèmes distribués.",
          en: "Selected projects, from applied AI to distributed systems.",
        })}
      </SectionTitle>

      <ol>
        {featuredProjects.map((project) => (
          <li key={project.id} className="border-t border-ink/80 last:border-b">
            <div className="grid gap-x-10 gap-y-6 py-10 sm:py-14 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h3 className={cn(display, "text-[clamp(2.75rem,6vw,5.5rem)]")}>
                  {t(project.title)}
                </h3>
                <p className={cn(label, "mt-4")}>
                  {t(CATEGORY_LABELS[project.category])} · {t(ORIGIN_LABELS[project.origin])}
                </p>
              </div>
              <div className="flex flex-col gap-6 lg:col-span-6 lg:pt-3">
                <p className="max-w-[60ch] text-lg leading-relaxed text-pretty">
                  {t(project.description)}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className={pill}>
                      {tech}
                    </li>
                  ))}
                </ul>
                <ProjectLink project={project} />
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-24 flex flex-wrap items-end justify-between gap-6">
        <h3 className={cn(display, "text-[clamp(2.25rem,4.5vw,3.75rem)]")}>
          {t({ fr: "Autres projets", en: "More projects" })}
        </h3>
        <div
          role="group"
          aria-label={t({ fr: "Filtrer par catégorie", en: "Filter by category" })}
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((category) => {
            const active = filter === category
            const count =
              category === "all"
                ? otherProjects.length
                : otherProjects.filter((p) => p.category === category).length
            return (
              <button
                key={category}
                onClick={() => {
                  setFilter(category)
                  setExpanded(false)
                }}
                aria-pressed={active}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-rule text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                {category === "all" ? t({ fr: "Tous", en: "All" }) : t(CATEGORY_LABELS[category])}
                <span className="font-serif text-base italic opacity-70">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
        {visible.map((project) => (
          <li key={project.id} className="flex flex-col gap-3 border-t border-rule py-7">
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="text-xl font-bold tracking-[-0.01em]">{t(project.title)}</h4>
              <p className="shrink-0 font-serif text-sm text-ink-soft italic">
                {t(CATEGORY_LABELS[project.category])}
              </p>
            </div>
            <p className="leading-relaxed text-ink-soft">{t(project.description)}</p>
            <p className="text-sm text-ink-soft">{project.stack.join(" · ")}</p>
            <ProjectLink project={project} />
          </li>
        ))}
      </ul>

      {hiddenCount > 0 && (
        <button
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className={cn(actionSecondary, "mt-10")}
        >
          {expanded
            ? t({ fr: "Réduire la liste", en: "Collapse the list" })
            : t({ fr: `Afficher les ${hiddenCount} autres`, en: `Show ${hiddenCount} more` })}
        </button>
      )}
    </section>
  )
}
