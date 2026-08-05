"use client"

import { CarFront, CircleDot, Compass, Cpu, Rocket } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import aboutData from "@/data/about.json"
import navigationData from "@/data/navigation.json"
import personalData from "@/data/personal.json"
import { AppBody, AppHeading, Panel, StatusBar, Toolbar } from "../ui"

const interestIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  rocket: Rocket,
  car: CarFront,
  cpu: Cpu,
  volleyball: CircleDot,
}

/** About_Me.doc — a word-processor document with a ruled left margin. */
export function AboutApp() {
  const { t } = useLanguage()

  return (
    <div className="flex h-full flex-col">
      <Toolbar>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-os-muted">
          C:\users\julien\about_me.doc
        </span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.16em] text-os-muted">
          {t({ fr: "1 page", en: "1 page" })}
        </span>
      </Toolbar>

      <AppBody>
        <Panel className="relative overflow-hidden p-5 pl-7">
          {/* Notebook margin rule */}
          <span aria-hidden className="absolute inset-y-0 left-4 w-0.5 bg-os-red/60" />

          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-os-muted">
            {personalData.personal.name} — {t(personalData.personal.title)}
          </p>

          <p className="mt-3 text-pretty text-[15px] leading-7">{t(aboutData.about)}</p>
        </Panel>

        <div className="mt-5">
          <AppHeading
            eyebrow={t({ fr: "Fichier joint", en: "Attachment" })}
            title={t(navigationData.navigation.interests)}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            {aboutData.interests.map((interest) => {
              const Icon = interestIcons[interest.icon] ?? Compass
              return (
                <Panel key={interest.icon} interactive className="flex items-start gap-3 p-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] border-2 border-os-ink bg-os-blue text-os-ink">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold">{t(interest.title)}</h3>
                    <p className="text-xs leading-relaxed text-os-muted">{t(interest.detail)}</p>
                  </div>
                </Panel>
              )
            })}
          </div>
        </div>
      </AppBody>

      <StatusBar>
        <span>{t({ fr: "Lecture seule", en: "Read only" })}</span>
        <span className="ml-auto">{t({ fr: "Encodage UTF-8", en: "Encoding UTF-8" })}</span>
      </StatusBar>
    </div>
  )
}
