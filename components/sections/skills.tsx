"use client"

import { SectionTitle } from "@/components/section-title"
import { useLanguage } from "@/contexts/language-context"
import { skillCategories } from "@/lib/content"
import { display, frame } from "@/lib/ui"
import { cn } from "@/lib/utils"

export function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-paper-2 py-20 sm:py-28">
      <div className={frame}>
        <SectionTitle id="skills" />
        <div>
          <dl className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category) => (
              <div key={category.title.en} className="border-t-2 border-ink pt-5">
                <dt className="flex items-baseline justify-between gap-4">
                  <span className={cn(display, "text-3xl text-accent")}>{t(category.title)}</span>
                </dt>
                <dd className="mt-5">
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xl font-medium">
                    {category.skills.map((skill) => (
                      <li key={skill.name}>{skill.name}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
