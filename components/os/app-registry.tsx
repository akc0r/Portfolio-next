"use client"

import type { ComponentType } from "react"
import type { AppId } from "./apps"
import { AboutApp } from "./apps/about-app"
import { ContactApp } from "./apps/contact-app"
import { EducationApp } from "./apps/education-app"
import { ExperienceApp } from "./apps/experience-app"
import { HomeApp } from "./apps/home-app"
import { ProjectsApp } from "./apps/projects-app"
import { ResumeApp } from "./apps/resume-app"
import { SkillsApp } from "./apps/skills-app"

/** What each desktop icon actually renders once its window opens. */
export const APP_VIEWS: Record<AppId, ComponentType> = {
  home: HomeApp,
  about: AboutApp,
  skills: SkillsApp,
  experience: ExperienceApp,
  education: EducationApp,
  projects: ProjectsApp,
  resume: ResumeApp,
  contact: ContactApp,
}
