"use client"

import type { ReactNode } from "react"
import { SectionHeading } from "@/components/layout/section-heading"
import { useLanguage } from "@/contexts/language-context"
import { getSection, type SectionId } from "@/lib/sections"
import { cn } from "@/lib/utils"
import type { Localized } from "@/types/portfolio"

const WIDTH = {
  md: "max-w-4xl",
  lg: "max-w-5xl",
  xl: "max-w-6xl",
} as const

interface SectionProps {
  /** Which entry of `SECTIONS` this is — drives the anchor, number, title and hue. */
  id: SectionId
  eyebrow: Localized
  /** Defaults to the section's navigation label. */
  title?: Localized
  subtitle?: Localized
  width?: keyof typeof WIDTH
  children: ReactNode
}

/**
 * Shell shared by every content section: the anchor target, consistent
 * padding and width, and the numbered heading.
 */
export function Section({ id, eyebrow, title, subtitle, width = "md", children }: SectionProps) {
  const { t } = useLanguage()
  const section = getSection(id)

  return (
    <section id={id} className="relative z-10 w-full px-6 py-20">
      <div className={cn("mx-auto", WIDTH[width])}>
        <SectionHeading
          index={section.index}
          accent={section.accent}
          eyebrow={t(eyebrow)}
          title={t(title ?? section.label)}
          subtitle={subtitle && t(subtitle)}
        />
        {children}
      </div>
    </section>
  )
}
