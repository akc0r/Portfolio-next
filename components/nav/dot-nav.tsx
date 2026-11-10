"use client"

import { useLanguage } from "@/contexts/language-context"
import { SECTIONS, SECTION_IDS, scrollToSection } from "@/lib/sections"
import { cn } from "@/lib/utils"
import { useActiveSection } from "./use-active-section"

/**
 * Vertical dot navigation pinned to the right edge (desktop only). The active
 * section's dot blooms into an aurora gradient; labels reveal on hover.
 */
export function DotNav() {
  const { t } = useLanguage()
  const active = useActiveSection(SECTION_IDS)

  return (
    <nav
      aria-label="Sections"
      className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex"
    >
      {SECTIONS.map((section) => {
        const isActive = active === section.id
        return (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className="group flex items-center gap-3"
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={cn(
                "font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-300",
                isActive
                  ? "text-foreground opacity-100"
                  : "-translate-x-2 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-70 group-focus-visible:translate-x-0 group-focus-visible:opacity-70",
              )}
            >
              {t(section.label)}
            </span>
            <span aria-hidden className="relative flex size-3 items-center justify-center">
              <span
                className={cn(
                  "rounded-full transition-all duration-300",
                  isActive
                    ? "size-3 bg-gradient-to-br from-primary via-tertiary to-accent"
                    : "size-2 bg-muted-foreground/40 group-hover:bg-muted-foreground",
                )}
              />
              {isActive && (
                <span className="absolute size-3 rounded-full bg-primary/50 blur-[5px]" />
              )}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
