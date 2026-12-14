"use client"

import { useLanguage } from "@/contexts/language-context"
import { experiences, personal } from "@/lib/content"

/** Fixed editorial spine on wide screens: monogram, focus line, location block. */
export function SideRail() {
  const { t } = useLanguage()
  const current = experiences[0]

  return (
    <aside
      aria-hidden
      className="fixed inset-y-0 left-0 z-40 hidden w-14 flex-col border-r border-rule bg-paper-2 lg:flex"
    >
      <a
        href="#top"
        tabIndex={-1}
        className="flex h-16 items-center justify-center font-serif text-2xl italic text-accent"
      >
        jg
      </a>
      <p className="mx-auto mt-6 rotate-180 text-[0.6875rem] font-semibold tracking-[0.22em] text-ink-soft uppercase [writing-mode:vertical-rl]">
        Backend · {t({ fr: "IA", en: "AI" })} · DevOps
      </p>
      <div className="mt-auto flex h-[42%] items-center justify-center bg-accent text-accent-ink">
        <p className="rotate-180 text-[0.6875rem] font-semibold tracking-[0.22em] uppercase [writing-mode:vertical-rl]">
          {personal.location} · {current.company}
        </p>
      </div>
    </aside>
  )
}
