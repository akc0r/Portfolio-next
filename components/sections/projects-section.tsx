"use client"

import { useState } from "react"
import { Filter } from "lucide-react"
import { Section } from "@/components/layout/section"
import { CATEGORY_LABELS, ProjectCard } from "@/components/sections/project-card"
import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { useLanguage } from "@/contexts/language-context"
import { projects } from "@/lib/content"
import { cn } from "@/lib/utils"
import type { ProjectCategory } from "@/types/portfolio"

type CategoryFilter = ProjectCategory | "all"

/** Filter order — AI first, since it's the headline of the portfolio. */
const FILTERS: CategoryFilter[] = ["all", "AI & Data", "Web", "Application"]

/** Projects shown before the "show more" button. */
const INITIAL_COUNT = 6

export function ProjectsSection() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<CategoryFilter>("all")
  const [expanded, setExpanded] = useState(false)

  const matching =
    filter === "all" ? projects : projects.filter((project) => project.category === filter)
  const visible = expanded ? matching : matching.slice(0, INITIAL_COUNT)
  const hiddenCount = matching.length - INITIAL_COUNT

  const selectFilter = (next: CategoryFilter) => {
    setFilter(next)
    setExpanded(false)
  }

  return (
    <Section
      id="projects"
      width="xl"
      eyebrow={{ fr: "Réalisations", en: "Selected work" }}
      subtitle={{
        fr: "Une sélection de projets, de l'IA appliquée aux systèmes distribués",
        en: "A selection of projects, from applied AI to distributed systems",
      }}
    >
      <div
        role="group"
        aria-label={t({
          fr: "Filtrer les projets par catégorie",
          en: "Filter projects by category",
        })}
        className="mb-12 flex flex-wrap items-center justify-center gap-2"
      >
        <Filter className="mr-2 size-4 text-muted-foreground" aria-hidden />
        {FILTERS.map((category) => {
          const isActive = filter === category
          return (
            <button
              key={category}
              onClick={() => selectFilter(category)}
              aria-pressed={isActive}
              className={cn(
                buttonVariants({ variant: isActive ? "primary" : "glass", size: "pill" }),
                !isActive && "text-muted-foreground hover:text-foreground",
              )}
            >
              {category === "all" ? t({ fr: "Tous", en: "All" }) : t(CATEGORY_LABELS[category])}
            </button>
          )
        })}
      </div>

      <ul className="perspective-2000 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <li key={project.id}>
            <Reveal layout delay={index * 0.05} className="h-full">
              <ProjectCard project={project} position={index + 1} />
            </Reveal>
          </li>
        ))}
      </ul>

      {hiddenCount > 0 && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className={buttonVariants({ variant: "glass", size: "pill", className: "px-8" })}
          >
            {expanded
              ? t({ fr: "Voir moins", en: "Show less" })
              : t({
                  fr: `Voir les ${hiddenCount} autres projets`,
                  en: `Show ${hiddenCount} more projects`,
                })}
          </button>
        </div>
      )}
    </Section>
  )
}
