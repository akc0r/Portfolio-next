import type { PixelIconName } from "./pixel-icon"

/**
 * The OS "installed apps" table — the single source of truth for what exists
 * on the desktop. Metadata only (no React), so the window manager can import it
 * without pulling in every window's content.
 */
export type AppId =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "education"
  | "projects"
  | "resume"
  | "contact"

export type AppTone = "accent" | "blue" | "yellow" | "green"

export interface AppMeta {
  id: AppId
  /** Label under the desktop icon — deliberately filename-shaped. */
  file: string
  /** Localized window title. */
  title: { fr: string; en: string }
  icon: PixelIconName
  tone: AppTone
  /** Preferred window size in px; clamped to the desktop on open. */
  size: { width: number; height: number }
}

export const APPS: AppMeta[] = [
  {
    id: "home",
    file: "Start_Here.exe",
    title: { fr: "Bienvenue", en: "Welcome" },
    icon: "monitor",
    tone: "accent",
    size: { width: 820, height: 560 },
  },
  {
    id: "about",
    file: "About_Me.doc",
    title: { fr: "A propos", en: "About me" },
    icon: "user",
    tone: "blue",
    size: { width: 660, height: 540 },
  },
  {
    id: "projects",
    file: "Projects.exe",
    title: { fr: "Explorateur de projets", en: "Projects Explorer" },
    icon: "folder",
    tone: "accent",
    size: { width: 940, height: 620 },
  },
  {
    id: "experience",
    file: "Experience",
    title: { fr: "Experience", en: "Experience" },
    icon: "briefcase",
    tone: "yellow",
    size: { width: 740, height: 600 },
  },
  {
    id: "skills",
    file: "Skills.sys",
    title: { fr: "Competences", en: "Skills" },
    icon: "chip",
    tone: "green",
    size: { width: 760, height: 560 },
  },
  {
    id: "education",
    file: "Education",
    title: { fr: "Formation", en: "Education" },
    icon: "cap",
    tone: "blue",
    size: { width: 680, height: 480 },
  },
  {
    id: "resume",
    file: "CV.pdf",
    title: { fr: "Mon CV", en: "My resume" },
    icon: "doc",
    tone: "yellow",
    size: { width: 760, height: 680 },
  },
  {
    id: "contact",
    file: "Contact.sh",
    title: { fr: "Contact", en: "Contact" },
    icon: "terminal",
    tone: "green",
    size: { width: 680, height: 520 },
  },
]

export const APP_BY_ID = Object.fromEntries(APPS.map((app) => [app.id, app])) as Record<AppId, AppMeta>

/** CSS color per tone, used by icons, title bars and accents. */
export const TONE_VAR: Record<AppTone, string> = {
  accent: "var(--os-accent)",
  blue: "var(--os-blue)",
  yellow: "var(--os-yellow)",
  green: "var(--os-green)",
}
