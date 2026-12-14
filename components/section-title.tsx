"use client"

import type { ReactNode } from "react"
import { useLanguage } from "@/contexts/language-context"
import { sectionLabel, type SectionId } from "@/lib/sections"
import { display } from "@/lib/ui"
import { cn } from "@/lib/utils"

/**
 * How a section's title is set. Acts vary so the scroll reads as a sequence,
 * not a list: condensed ink, condensed vermilion, or a serif-italic title.
 */
export type TitleStyle = "condensed" | "accent" | "serif"

const TITLE_STYLES: Record<TitleStyle, string> = {
  condensed: cn(display, "text-[clamp(3.25rem,9vw,8rem)]"),
  accent: cn(display, "text-[clamp(3.75rem,11vw,10rem)] text-accent"),
  serif: "font-serif text-[clamp(3.25rem,8vw,7rem)] leading-[0.95] tracking-[-0.02em] italic",
}

/** A section's title with a hairline run to the margin. */
export function SectionTitle({
  id,
  children,
  standfirst = false,
  titleStyle = "condensed",
}: {
  id: SectionId
  children?: ReactNode
  /** Set the intro as a serif-italic standfirst instead of a grey lede. */
  standfirst?: boolean
  titleStyle?: TitleStyle
}) {
  const { t } = useLanguage()

  return (
    <div className="mb-14 sm:mb-20">
      <div className="flex items-end gap-6">
        <h2 id={`${id}-title`} className={cn(TITLE_STYLES[titleStyle], "text-balance")}>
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
