"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"
import { APP_BY_ID, TONE_VAR } from "./apps"
import { PixelIcon } from "./pixel-icon"
import { useWindows } from "./window-manager"

/**
 * Bottom dock listing every open window. Clicking the active window minimizes
 * it; clicking any other one brings it back to the front — the behaviour every
 * taskbar has had for thirty years.
 */
export function Taskbar() {
  const { t } = useLanguage()
  const { windows, activeId, focus, toggleMinimize, closeAll } = useWindows()

  return (
    <footer className="absolute inset-x-0 bottom-0 z-[120] flex h-13 items-center gap-2 border-t-2 border-os-ink bg-os-panel px-2 sm:px-3">
      <span className="hidden shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-os-muted md:inline">
        {windows.length > 0
          ? `${windows.length} ${t({ fr: "fenetres", en: "windows" })}`
          : t({ fr: "Bureau", en: "Desktop" })}
      </span>

      <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-1">
        {windows.length === 0 && (
          <span className="truncate font-mono text-[11px] text-os-muted">
            {t({ fr: "Ouvrez une icone pour commencer", en: "Open an icon to get started" })}
          </span>
        )}

        <AnimatePresence initial={false} mode="popLayout">
          {windows.map((win) => {
              const meta = APP_BY_ID[win.id]
              const active = activeId === win.id && !win.minimized
              return (
                <motion.button
                  key={win.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => (active ? toggleMinimize(win.id) : focus(win.id))}
                  aria-pressed={active}
                  className={cn(
                    "os-press os-shadow-sm flex h-8 shrink-0 items-center gap-2 rounded-[6px] border-2 border-os-ink px-2",
                    active ? "bg-os-accent text-os-accent-ink" : "bg-os-panel-2 text-os-text",
                    win.minimized && "opacity-65",
                  )}
                >
                  <PixelIcon
                    name={meta.icon}
                    tone={active ? "var(--os-panel)" : TONE_VAR[meta.tone]}
                    spark={active ? "var(--os-accent)" : "var(--os-panel)"}
                    className="h-4 w-4"
                  />
                  <span className="max-w-[9rem] truncate font-mono text-[11px] font-bold uppercase tracking-wide">
                    {t(meta.title)}
                  </span>
                </motion.button>
              )
          })}
        </AnimatePresence>
      </div>

      {windows.length > 1 && (
        <button
          type="button"
          onClick={closeAll}
          className="os-press os-shadow-sm hidden h-8 shrink-0 items-center rounded-[6px] border-2 border-os-ink bg-os-panel-2 px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-os-text sm:flex"
        >
          {t({ fr: "Tout fermer", en: "Close all" })}
        </button>
      )}
    </footer>
  )
}
