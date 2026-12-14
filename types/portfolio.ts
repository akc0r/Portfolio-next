/** Shared domain types — the shape of everything stored in `data/*.json`. */

export type Language = "fr" | "en"

/** A piece of copy available in every supported language. */
export type Localized = Record<Language, string>

export interface ContactLink {
  label: string
  href: string
  /** Key into `contactIcons` (lib/icons.ts). */
  icon: string
}

export interface Personal {
  name: string
  title: Localized
  tagline: Localized
  /** Short areas of focus shown as chips in the hero. */
  focus: Localized[]
  email: string
  cvUrl: string
  location: string
  contacts: ContactLink[]
  /** Optional portrait under `public/`; the hero shows a monogram until it exists. */
  portrait?: string
}

export interface Interest {
  title: Localized
  detail: Localized
  /** Key into `interestIcons` (lib/icons.ts). */
  icon: string
}

export interface SpokenLanguage {
  name: Localized
  level: Localized
}

/** A field of work, backed by real experience or projects. */
export interface Domain {
  title: Localized
  detail: Localized
  tags: string[]
}

export interface Skill {
  name: string
}

export interface SkillCategory {
  title: Localized
  skills: Skill[]
}

export interface Experience {
  /** ISO-like date (`YYYY-MM`) used only for ordering. */
  sortDate: string
  title: Localized
  company: string
  period: string
  location: string
  bullets: Localized[]
  stack: string[]
}

export interface Education {
  /** Year (`YYYY`) used only for ordering. */
  sortDate: string
  title: Localized
  school: string
  period: string
  description: Localized
}

export type ProjectCategory = "AI & Data" | "Web" | "Application"
export type ProjectOrigin = "University" | "Personal" | "Professional"

export interface Project {
  id: string
  origin: ProjectOrigin
  category: ProjectCategory
  stack: string[]
  title: Localized
  description: Localized
  /** Screenshot path under `public/` (not displayed yet). */
  image?: string
  github?: string
  demo?: string
}
