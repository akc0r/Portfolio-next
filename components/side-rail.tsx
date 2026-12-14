"use client"

import { useLanguage } from "@/contexts/language-context"
import { useCurrentSection } from "@/hooks/use-current-section"
import { experiences, personal } from "@/lib/content"
import { SECTIONS, sectionLabel } from "@/lib/sections"

const vertical =
  "rotate-180 text-[0.6875rem] font-semibold tracking-[0.22em] uppercase [writing-mode:vertical-rl]"

/**
 * Fixed editorial spine on wide screens: monogram, a running head (the focus
 * line in the hero, then the section being read) and the location block.
 */
export function SideRail() {
  const { t } = useLanguage()
  const current = useCurrentSection()
  const job = experiences[0]
  const position = current ? SECTIONS.findIndex((section) => section.id === current) + 1 : 0

  return (
    <aside
      aria-hidden
      className="fixed inset-y-0 left-0 z-40 hidden w-14 flex-col border-r border-rule bg-paper-2 lg:flex"
    >
      <a
        href="#top"
        tabIndex={-1}
        className="flex h-16 items-center justify-center font-serif text-2xl text-accent italic"
      >
        jg
      </a>
      {/* Keyed on the section so each change replays the fade. */}
      <p key={current ?? "hero"} className={`animate-folio mx-auto mt-6 ${vertical} text-ink-soft`}>
        {current ? (
          <>
            <span className="font-serif text-sm tracking-normal text-accent normal-case italic">
              {String(position).padStart(2, "0")}
            </span>
            {"  ·  "}
            {t(sectionLabel(current))}
          </>
        ) : (
          <>Backend · {t({ fr: "IA", en: "AI" })} · DevOps</>
        )}
      </p>
      <div className="mt-auto flex h-[42%] items-center justify-center bg-accent text-accent-ink">
        <p className={vertical}>
          {personal.location} · {job.company}
        </p>
      </div>
    </aside>
  )
}
