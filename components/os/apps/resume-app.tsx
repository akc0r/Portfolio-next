"use client"

import { Download, ExternalLink } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import navigationData from "@/data/navigation.json"
import personalData from "@/data/personal.json"
import { PixelIcon } from "../pixel-icon"
import { Panel, RetroButton, StatusBar, Toolbar } from "../ui"

const { cvUrl, name } = personalData.personal

/** CV.pdf — the resume, embedded in a document viewer. */
export function ResumeApp() {
  const { t } = useLanguage()

  return (
    <div className="flex h-full flex-col">
      <Toolbar>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-os-muted">
          cv.pdf
        </span>
        <div className="ml-auto flex gap-1.5">
          <RetroButton href={cvUrl} download variant="primary" className="px-2 py-1 text-xs">
            <Download className="h-3.5 w-3.5" />
            {t(navigationData.ui.downloadCv)}
          </RetroButton>
          <RetroButton href={cvUrl} external className="px-2 py-1 text-xs">
            <ExternalLink className="h-3.5 w-3.5" />
            {t({ fr: "Nouvel onglet", en: "New tab" })}
          </RetroButton>
        </div>
      </Toolbar>

      <div className="min-h-0 flex-1 bg-os-panel-2 p-2">
        {/* Embedded viewers are unreliable on mobile browsers, so phones get a
            download card instead of a blank grey rectangle. */}
        <div className="hidden h-full min-h-[320px] overflow-hidden rounded-[6px] border-2 border-os-ink bg-white sm:block">
          <iframe
            src={`${cvUrl}#view=FitH`}
            title={`${t({ fr: "CV de", en: "Resume of" })} ${name}`}
            className="h-full w-full"
          />
        </div>

        <Panel className="flex flex-col items-center gap-3 p-6 text-center sm:hidden">
          <PixelIcon name="doc" className="h-10 w-10" tone="var(--os-yellow)" />
          <p className="text-sm font-semibold">
            {t({
              fr: "L'apercu PDF n'est pas disponible sur mobile.",
              en: "PDF preview is not available on mobile.",
            })}
          </p>
          <RetroButton href={cvUrl} download variant="primary">
            <Download className="h-4 w-4" />
            {t(navigationData.ui.downloadCv)}
          </RetroButton>
        </Panel>
      </div>

      <StatusBar>
        <span>{name} — cv.pdf</span>
        <span className="ml-auto">{t({ fr: "Document", en: "Document" })}</span>
      </StatusBar>
    </div>
  )
}
