import { nav } from "@/lib/content"
import type { AccentKey, Localized } from "@/types/portfolio"

interface SectionConfig {
  id: string
  label: Localized
  /** Signature hue — rotates so adjacent sections never repeat. */
  accent: AccentKey
}

/**
 * Ordered list of the page's sections: the single source of truth for the
 * snap layout, every navigation surface, and each section's number and hue.
 * Reordering this array renumbers the section headings automatically.
 */
export const SECTIONS = [
  { id: "hero", label: nav.home, accent: "primary" },
  { id: "about", label: nav.about, accent: "primary" },
  { id: "skills", label: nav.skills, accent: "accent" },
  { id: "experience", label: nav.experience, accent: "tertiary" },
  { id: "education", label: nav.education, accent: "primary" },
  { id: "projects", label: nav.projects, accent: "accent" },
  { id: "cv-preview", label: nav.cv, accent: "tertiary" },
  { id: "contact", label: nav.contact, accent: "primary" },
] as const satisfies readonly SectionConfig[]

export type SectionId = (typeof SECTIONS)[number]["id"]

export const SECTION_IDS: string[] = SECTIONS.map((section) => section.id)

/** A section's config plus its position in the page (hero is 0). */
export function getSection(id: SectionId) {
  const index = SECTIONS.findIndex((section) => section.id === id)
  return { ...SECTIONS[index], index }
}

export function scrollToSection(id: SectionId) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}
