"use client"

import type { ReactNode } from "react"
import { useLanguage } from "@/contexts/language-context"
import { sectionLabel, type SectionId } from "@/lib/sections"
import { display } from "@/lib/ui"
import { cn } from "@/lib/utils"

/** A section's title: condensed display with a hairline run to the margin. */
export function SectionTitle({
  id,
  children,
  standfirst = false,
}: {
  id: SectionId
  children?: ReactNode
  /** Set the intro as a serif-italic standfirst instead of a grey lede. */
  standfirst?: boolean
}) {
  const { t } = useLanguage()

  return (
    <div className="mb-14 sm:mb-20">
      <div className="flex items-end gap-6">
        <h2
          id={`${id}-title`}
          className={cn(display, "text-[clamp(3.25rem,9vw,8rem)] text-balance")}
        >
          {t(sectionLabel(id))}
        </h2>
        <span aria-hidden className="mb-[0.9em] hidden h-px flex-1 bg-rule sm:block" />
      </div>
      {children && (
        <p
          className={cn(
            "mt-6 text-pretty",
            standfirst
              ? "max-w-[40ch] font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] leading-snug italic"
              : "max-w-[52ch] text-lg leading-relaxed text-ink-soft",
          )}
        >
          {children}
        </p>
      )}
    </div>
  )
}
