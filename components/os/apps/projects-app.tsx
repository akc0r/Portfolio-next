"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ExternalLink, Github, LayoutGrid, List, Search } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import projectsData from "@/data/projects.json"
import { cn } from "@/lib/utils"
import type { Project, ProjectOrigin } from "@/types/portfolio"
import { PixelIcon } from "../pixel-icon"
import { Chip, Panel, SegmentedButton, StatusBar, Toolbar } from "../ui"

const ALL_PROJECTS = projectsData.projects as unknown as Project[]

const originLabels: Record<ProjectOrigin, { fr: string; en: string }> = {
  Personal: { fr: "Personnel", en: "Personal" },
  University: { fr: "Universitaire", en: "University" },
  Professional: { fr: "Professionnel", en: "Professional" },
}

/** Projects.exe — a two-pane file explorer over the project archive. */
export function ProjectsApp() {
  const { t } = useLanguage()
  const [category, setCategory] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const [view, setView] = useState<"grid" | "list">("grid")

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const project of ALL_PROJECTS) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1)
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1])
  }, [])

  const projects = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return ALL_PROJECTS.filter((project) => {
      if (category && project.category !== category) return false
      if (!needle) return true
      return (
        project.title.fr.toLowerCase().includes(needle) ||
        project.title.en.toLowerCase().includes(needle) ||
        project.stack.some((tech) => tech.toLowerCase().includes(needle))
      )
    })
  }, [category, query])

  return (
    <div className="flex h-full flex-col">
      <Toolbar>
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-[6px] border-2 border-os-ink bg-os-panel px-2 py-1 sm:max-w-xs">
          <Search className="h-3.5 w-3.5 shrink-0 text-os-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t({ fr: "Rechercher...", en: "Search..." })}
            aria-label={t({ fr: "Rechercher un projet", en: "Search a project" })}
            className="min-w-0 flex-1 bg-transparent font-mono text-xs text-os-text outline-none placeholder:text-os-muted"
          />
        </label>

        <div className="ml-auto flex items-center gap-1.5">
          <SegmentedButton active={view === "grid"} onClick={() => setView("grid")}>
            <LayoutGrid className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only">{t({ fr: "Grille", en: "Grid" })}</span>
          </SegmentedButton>
          <SegmentedButton active={view === "list"} onClick={() => setView("list")}>
            <List className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only">{t({ fr: "Liste", en: "List" })}</span>
          </SegmentedButton>
        </div>
      </Toolbar>

      <div className="flex min-h-0 flex-1">
        {/* Folder tree */}
        <nav
          aria-label={t({ fr: "Categories", en: "Categories" })}
          className="hidden w-44 shrink-0 overflow-y-auto border-r-2 border-os-ink bg-os-panel-2 p-2 md:block"
        >
          <FolderRow
            label={t({ fr: "Tous les projets", en: "All projects" })}
            count={ALL_PROJECTS.length}
            active={category === null}
            onClick={() => setCategory(null)}
          />
          {categories.map(([name, count]) => (
            <FolderRow
              key={name}
              label={name}
              count={count}
              active={category === name}
              onClick={() => setCategory(name)}
              indent
            />
          ))}
        </nav>

        <div className="min-w-0 flex-1 overflow-y-auto p-3 sm:p-4">
          {/* Category chips replace the tree on narrow windows */}
          <div className="mb-3 flex flex-wrap gap-1.5 md:hidden">
            <SegmentedButton active={category === null} onClick={() => setCategory(null)}>
              {t({ fr: "Tous", en: "All" })}
            </SegmentedButton>
            {categories.map(([name, count]) => (
              <SegmentedButton
                key={name}
                active={category === name}
                onClick={() => setCategory(name)}
              >
                {name} ({count})
              </SegmentedButton>
            ))}
          </div>

          {projects.length === 0 ? (
            <p className="py-10 text-center font-mono text-xs uppercase tracking-wide text-os-muted">
              {t({ fr: "Aucun projet trouve", en: "No project found" })}
            </p>
          ) : (
            <div
              className={cn(
                view === "grid" ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-1.5",
              )}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {projects.map((project, index) =>
                  view === "grid" ? (
                    <ProjectCard key={project.id} project={project} index={index} />
                  ) : (
                    <ProjectRow key={project.id} project={project} index={index} />
                  ),
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      <StatusBar>
        <span>
          {projects.length} / {ALL_PROJECTS.length} {t({ fr: "projets", en: "projects" })}
        </span>
        <span className="ml-auto">{category ?? t({ fr: "Toutes categories", en: "All categories" })}</span>
      </StatusBar>
    </div>
  )
}

function FolderRow({
  label,
  count,
  active,
  onClick,
  indent = false,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
  indent?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex w-full items-center gap-2 rounded-[5px] px-1.5 py-1 text-left",
        indent && "pl-4",
        active ? "bg-os-accent text-os-accent-ink" : "text-os-text hover:bg-os-panel",
      )}
    >
      <PixelIcon
        name="folder"
        className="h-3.5 w-3.5"
        tone={active ? "var(--os-panel)" : "var(--os-accent)"}
        spark={active ? "var(--os-accent)" : "var(--os-panel)"}
      />
      <span className="flex-1 truncate font-mono text-[11px] font-bold uppercase tracking-tight">
        {label}
      </span>
      <span className="font-mono text-[10px] opacity-70">{count}</span>
    </button>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.id} — GitHub`}
          className="os-press grid h-7 w-7 shrink-0 place-items-center rounded-[5px] border-2 border-os-ink bg-os-panel-2 text-os-text"
        >
          <Github className="h-3.5 w-3.5" />
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.id} — demo`}
          className="os-press grid h-7 w-7 shrink-0 place-items-center rounded-[5px] border-2 border-os-ink bg-os-accent text-os-accent-ink"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useLanguage()

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ delay: Math.min(index * 0.03, 0.2), duration: 0.25 }}
    >
      <Panel interactive className="flex h-full flex-col p-3">
        <div className="flex items-start gap-2.5">
          <PixelIcon name="folder" className="mt-0.5 h-6 w-6" />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-bold">{t(project.title)}</h3>
            <p className="font-mono text-[10px] uppercase tracking-wide text-os-muted">
              {project.category} / {t(originLabels[project.origin])}
            </p>
          </div>
          <div className="flex gap-1">
            <ProjectLinks project={project} />
          </div>
        </div>

        {/* The clamp needs its own block: as a flex item Chrome blockifies
            -webkit-box and drops the truncation. */}
        <div className="mt-2 flex-1">
          <p className="line-clamp-3 text-xs leading-relaxed text-os-muted">
            {t(project.description)}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1">
          {project.stack.slice(0, 5).map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
          {project.stack.length > 5 && <Chip>+{project.stack.length - 5}</Chip>}
        </div>
      </Panel>
    </motion.article>
  )
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { t } = useLanguage()

  return (
    <motion.article
      layout
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ delay: Math.min(index * 0.02, 0.15), duration: 0.2 }}
      className={cn(
        "flex items-center gap-3 rounded-[6px] border-2 border-transparent px-2 py-1.5",
        "hover:border-os-ink hover:bg-os-panel-2",
        index % 2 === 1 && "bg-os-panel-2/60",
      )}
    >
      <PixelIcon name="folder" className="h-4 w-4" />
      <span className="w-40 shrink-0 truncate text-sm font-bold">{t(project.title)}</span>
      <span className="hidden w-28 shrink-0 truncate font-mono text-[10px] uppercase tracking-wide text-os-muted sm:block">
        {project.category}
      </span>
      <span className="hidden min-w-0 flex-1 truncate font-mono text-[10px] text-os-muted md:block">
        {project.stack.join(" · ")}
      </span>
      <span className="ml-auto flex gap-1">
        <ProjectLinks project={project} />
      </span>
    </motion.article>
  )
}
