"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, Globe, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"
import { APPS, TONE_VAR } from "./apps"
import { PixelIcon } from "./pixel-icon"
import { useWindows } from "./window-manager"

/** The always-on-top system bar: brand, app launcher, system toggles, clock. */
export function MenuBar() {
  const { t, language, setLanguage } = useLanguage()
  const { open } = useWindows()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  const isDark = resolvedTheme === "dark"

  return (
    <header className="absolute inset-x-0 top-0 z-[120] flex h-11 items-center gap-1.5 border-b-2 border-os-ink bg-os-panel px-2 sm:gap-2 sm:px-3">
      <button
        type="button"
        onClick={() => open("home")}
        className="os-press flex items-center gap-2 rounded-[6px] px-1 py-1"
        aria-label={t({ fr: "Ouvrir l'accueil", en: "Open home" })}
      >
        <span className="grid h-7 w-7 place-items-center rounded-[6px] border-2 border-os-ink bg-os-accent font-mono text-[11px] font-black text-os-accent-ink">
          JG
        </span>
        <span className="hidden font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-os-text sm:inline">
          julien_glin.os
        </span>
      </button>

      <AppsMenu />

      <div className="ml-auto flex items-center gap-1.5">
        <Clock />

        <MenuButton
          label={t({ fr: "Theme", en: "Theme" })}
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          {mounted && (isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />)}
        </MenuButton>

        <MenuButton
          label={t({ fr: "Langue", en: "Language" })}
          onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
        >
          <Globe className="h-3.5 w-3.5" />
          <span className="font-mono text-[11px] font-bold uppercase">{language}</span>
        </MenuButton>
      </div>
    </header>
  )
}

function AppsMenu() {
  const { t } = useLanguage()
  const { open, isOpen } = useWindows()
  const [expanded, setExpanded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!expanded) return
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setExpanded(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false)
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [expanded])

  return (
    // The marker lets the window manager know a popover owns the ESC key.
    <div ref={ref} className="relative" data-os-popover={expanded ? "open" : "closed"}>
      <MenuButton label={t({ fr: "Applications", en: "Applications" })} onClick={() => setExpanded((v) => !v)}>
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
          {t({ fr: "Apps", en: "Apps" })}
        </span>
        <ChevronDown className={cn("h-3 w-3 transition-transform", expanded && "rotate-180")} />
      </MenuButton>

      <AnimatePresence>
        {expanded && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="os-panel os-shadow absolute left-0 top-[calc(100%+8px)] z-50 w-60 origin-top-left overflow-hidden p-1"
          >
            {APPS.map((app) => (
              <li key={app.id}>
                <button
                  type="button"
                  onClick={() => {
                    open(app.id)
                    setExpanded(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-[6px] px-2 py-1.5 text-left hover:bg-os-accent hover:text-os-accent-ink focus-visible:bg-os-accent focus-visible:outline-none"
                >
                  <PixelIcon name={app.icon} tone={TONE_VAR[app.tone]} className="h-4 w-4" />
                  <span className="flex-1 truncate text-sm font-medium">{t(app.title)}</span>
                  {isOpen(app.id) && (
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-os-green ring-1 ring-os-ink" />
                  )}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

function MenuButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="os-press os-shadow-sm flex h-7 items-center gap-1.5 rounded-[6px] border-2 border-os-ink bg-os-panel-2 px-2 text-os-text"
    >
      {children}
    </button>
  )
}

function Clock() {
  const { language } = useLanguage()
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="hidden font-mono text-[11px] font-bold uppercase tracking-wider text-os-muted sm:inline">
      {now
        ? now.toLocaleTimeString(language === "fr" ? "fr-FR" : "en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })
        : "--:--"}
    </span>
  )
}
