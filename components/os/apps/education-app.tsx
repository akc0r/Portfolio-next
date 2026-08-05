"use client"

import { motion } from "framer-motion"
import { Calendar } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import educationData from "@/data/education.json"
import { PixelIcon } from "../pixel-icon"
import { AppBody, Panel, StatusBar, Toolbar } from "../ui"

/** Education — diplomas as archived folder entries. */
export function EducationApp() {
  const { t } = useLanguage()

  const education = [...educationData.education].sort((a, b) => b.sortDate.localeCompare(a.sortDate))

  return (
    <div className="flex h-full flex-col">
      <Toolbar>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-os-muted">
          {t({ fr: "Diplomes et formations", en: "Degrees and training" })}
        </span>
      </Toolbar>

      <AppBody className="space-y-3">
        {education.map((entry, index) => (
          <motion.div
            key={entry.school}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07, duration: 0.3 }}
          >
            <Panel interactive className="flex gap-4 p-4">
              <span className="os-shadow-sm hidden h-12 w-12 shrink-0 place-items-center rounded-[8px] border-2 border-os-ink bg-os-panel-2 sm:grid">
                <PixelIcon name="cap" className="h-7 w-7" tone="var(--os-blue)" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-bold leading-tight">{entry.school}</h3>
                  <p className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide text-os-muted">
                    <Calendar className="h-3 w-3" />
                    {entry.period}
                  </p>
                </div>
                <p className="font-mono text-xs font-bold uppercase tracking-wide text-os-accent">
                  {t(entry.title)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-os-muted">{t(entry.description)}</p>
              </div>
            </Panel>
          </motion.div>
        ))}
      </AppBody>

      <StatusBar>
        <span>
          {education.length} {t({ fr: "elements", en: "items" })}
        </span>
      </StatusBar>
    </div>
  )
}
