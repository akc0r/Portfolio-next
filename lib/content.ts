/**
 * Typed access to the site's content.
 *
 * All copy lives in `data/*.json`; components import it from here rather than
 * from the JSON files, so every field is checked against `types/portfolio.ts`
 * at compile time and ordering rules live in one place.
 */
import aboutJson from "@/data/about.json"
import educationJson from "@/data/education.json"
import experienceJson from "@/data/experience.json"
import navigationJson from "@/data/navigation.json"
import personalJson from "@/data/personal.json"
import projectsJson from "@/data/projects.json"
import skillsJson from "@/data/skills.json"
import type {
  Education,
  Experience,
  Interest,
  Localized,
  Personal,
  Project,
  SkillCategory,
  Stat,
} from "@/types/portfolio"

/** Most recent first. `sortDate` strings are ISO-like, so they sort lexically. */
function byMostRecent<T extends { sortDate: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate))
}

export const personal: Personal = personalJson.personal
export const stats: Stat[] = personalJson.stats

export const aboutText: Localized = aboutJson.about
export const interests: Interest[] = aboutJson.interests

export const skillCategories: SkillCategory[] = skillsJson.categories

export const experiences: Experience[] = byMostRecent(experienceJson.experiences)
export const education: Education[] = byMostRecent(educationJson.education)

// JSON widens `category` / `origin` to `string`; the unions are asserted here.
export const projects = projectsJson.projects as Project[]

/** Section names, shared by every navigation surface. */
export const nav = navigationJson.navigation
/** Copy reused across several components (CTAs, etc.). */
export const ui = navigationJson.ui
