"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import experienceData from "@/data/experience.json"
import { AppBody, Panel, StatusBar, Toolbar } from "../ui"

/** Experience — a vertical timeline of missions, newest first. */
export function ExperienceApp() {
  const { t } = useLanguage()

  const experiences = [...experienceData.experiences].sort((a, b) =>
    b.sortDate.localeCompare(a.sortDate),
  )

  return (
    <div className="flex h-full flex-col">
      <Toolbar>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-os-muted">
          {t({ fr: "Parcours professionnel", en: "Career path" })}
        </span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.16em] text-os-muted">
          {experiences.length} {t({ fr: "entrees", en: "entries" })}
        </span>
      </Toolbar>

      <AppBody>
        <div className="relative">
          {/* Timeline rail */}
          <span
            aria-hidden
            className="absolute bottom-2 left-[7px] top-2 hidden w-0.5 bg-os-ink/25 sm:block"
          />

          <ol className="space-y-3">
            {experiences.map((experience, index) => (
              <motion.li
                key={experience.company + experience.sortDate}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.3 }}
                className="relative sm:pl-8"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-4 hidden h-4 w-4 rounded-[4px] border-2 border-os-ink bg-os-yellow sm:block"
                />

                <Panel interactive className="p-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-base font-bold leading-tight">{t(experience.title)}</h3>
                      <p className="font-mono text-xs font-bold uppercase tracking-wide text-os-accent">
                        {experience.company}
                      </p>
                    </div>
                    <div className="shrink-0 space-y-0.5 font-mono text-[10px] uppercase tracking-wide text-os-muted sm:text-right">
                      <p className="flex items-center gap-1.5 sm:justify-end">
                        <Calendar className="h-3 w-3" />
                        {experience.period}
                      </p>
                      <p className="flex items-center gap-1.5 sm:justify-end">
                        <MapPin className="h-3 w-3" />
                        {experience.location}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5 border-t-2 border-dashed border-os-line pt-3">
                    {experience.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex} className="flex gap-2 text-sm leading-relaxed">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-os-accent" />
                        <span>{t(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                </Panel>
              </motion.li>
            ))}
          </ol>
        </div>
      </AppBody>

      <StatusBar>
        <span>
          {experiences.length} {t({ fr: "missions", en: "missions" })}
        </span>
        <span className="ml-auto">{t({ fr: "Trie par date", en: "Sorted by date" })}</span>
      </StatusBar>
    </div>
  )
}
