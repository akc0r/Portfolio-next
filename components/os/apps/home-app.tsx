"use client"

import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"
import { Download, FolderGit2, Mail, MapPin } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { contactIconMap } from "@/lib/icons"
import personalData from "@/data/personal.json"
import navigationData from "@/data/navigation.json"
import { PixelIcon } from "../pixel-icon"
import { AppBody, Panel, RetroButton, StatusBar } from "../ui"
import { useWindows } from "../window-manager"

const { personal, stats } = personalData

/** The window that greets every visitor: identity, pitch, and quick launches. */
export function HomeApp() {
  const { t } = useLanguage()
  const { open } = useWindows()

  return (
    <div className="flex h-full flex-col">
      <AppBody>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div>
            <div className="flex items-start gap-3">
              <span className="os-shadow-sm grid h-14 w-14 shrink-0 place-items-center rounded-[8px] border-2 border-os-ink bg-os-panel-2">
                <PixelIcon name="user" className="h-9 w-9" tone="var(--os-accent)" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-os-muted">
                  {t({ fr: "Utilisateur", en: "User" })}
                </p>
                <h1 className="text-2xl font-black leading-tight tracking-tight sm:text-3xl">
                  {personal.name}
                </h1>
                <p className="font-semibold text-os-accent">{t(personal.title)}</p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border-2 border-os-ink bg-os-panel-2 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide">
                <MapPin className="h-3 w-3" />
                {personal.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border-2 border-os-ink bg-os-green px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-os-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-os-ink" />
                {t({ fr: "Disponible", en: "Available" })}
              </span>
            </div>

            <p className="mt-4 max-w-prose text-pretty leading-relaxed text-os-text">
              {t(personal.tagline)}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <RetroButton href={personal.cvUrl} download variant="primary">
                <Download className="h-4 w-4" />
                {t(navigationData.ui.downloadCv)}
              </RetroButton>
              <RetroButton onClick={() => open("projects")}>
                <FolderGit2 className="h-4 w-4" />
                {t(navigationData.navigation.projects)}
              </RetroButton>
              <RetroButton onClick={() => open("contact")}>
                <Mail className="h-4 w-4" />
                {t(navigationData.ui.contactMe)}
              </RetroButton>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {personal.contacts.map((contact) => {
                const Icon = contactIconMap[contact.icon]
                return (
                  <RetroButton key={contact.label} href={contact.href} external className="text-xs">
                    {Icon && <Icon className="h-4 w-4" />}
                    {contact.label}
                  </RetroButton>
                )
              })}
            </div>
          </div>

          <Screensaver />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <Panel key={stat.value} className="p-3">
              <p className="font-mono text-3xl font-black leading-none text-os-accent">{stat.value}</p>
              <p className="mt-1 text-sm font-bold">{t(stat.label)}</p>
              <p className="text-xs text-os-muted">{t(stat.detail)}</p>
            </Panel>
          ))}
        </div>
      </AppBody>

      <StatusBar>
        <span>{t({ fr: "Systeme pret", en: "System ready" })}</span>
        <span className="ml-auto">v2.0 — {t({ fr: "bureau retro", en: "retro desktop" })}</span>
      </StatusBar>
    </div>
  )
}

/**
 * A bouncing-logo screensaver, the way every idle CRT looked. Runs on a single
 * rAF loop writing straight to the DOM, so it never re-renders React — and it
 * stands still entirely when the visitor asks for reduced motion.
 */
function Screensaver() {
  const { t } = useLanguage()
  const boxRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const box = boxRef.current
    const logo = logoRef.current
    if (!box || !logo) return

    let x = 12
    let y = 12
    let dx = 0.9
    let dy = 0.65
    let frame = 0

    const tick = () => {
      const maxX = box.clientWidth - logo.offsetWidth
      const maxY = box.clientHeight - logo.offsetHeight
      x += dx
      y += dy
      if (x <= 0 || x >= maxX) {
        dx = -dx
        x = Math.min(Math.max(x, 0), Math.max(maxX, 0))
      }
      if (y <= 0 || y >= maxY) {
        dy = -dy
        y = Math.min(Math.max(y, 0), Math.max(maxY, 0))
      }
      logo.style.transform = `translate3d(${x}px, ${y}px, 0)`
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduceMotion])

  return (
    <div className="hidden lg:block">
      <Panel className="overflow-hidden p-0">
        <div className="flex items-center justify-between border-b-2 border-os-ink bg-os-panel-2 px-2 py-1">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-os-muted">
            screensaver.scr
          </span>
          <span className="h-2 w-2 rounded-full bg-os-red ring-1 ring-os-ink" />
        </div>
        <div
          ref={boxRef}
          className="os-scanlines relative h-[190px] w-full overflow-hidden bg-[var(--os-ink)]"
        >
          <div
            ref={logoRef}
            className="absolute left-0 top-0 rounded-[6px] border-2 border-os-yellow px-2 py-1 font-mono text-sm font-black text-os-yellow"
          >
            JG
          </div>
        </div>
      </Panel>
      <p className="mt-1.5 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-os-muted">
        {t({ fr: "Mode veille", en: "Idle mode" })}
      </p>
    </div>
  )
}
