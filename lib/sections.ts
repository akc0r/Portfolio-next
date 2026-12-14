import { nav } from "@/lib/content"
import type { Localized } from "@/types/portfolio"

/** The page's sections, in order. `inNav` ones appear in the header. */
export const SECTIONS = [
  { id: "build", label: { fr: "Ce que je construis", en: "What I build" }, inNav: false },
  { id: "projects", label: nav.projects, inNav: true },
  { id: "experience", label: nav.experience, inNav: true },
  { id: "skills", label: nav.skills, inNav: true },
  { id: "education", label: { fr: "Parcours", en: "Background" }, inNav: true },
  { id: "contact", label: nav.contact, inNav: true },
] as const satisfies readonly { id: string; label: Localized; inNav: boolean }[]

export type SectionId = (typeof SECTIONS)[number]["id"]

export function sectionLabel(id: SectionId): Localized {
  return SECTIONS.find((section) => section.id === id)!.label
}
