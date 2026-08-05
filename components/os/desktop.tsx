"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { APPS, type AppId } from "./apps"
import { APP_VIEWS } from "./app-registry"
import { DesktopIcon } from "./desktop-icon"
import { MenuBar } from "./menu-bar"
import { Taskbar } from "./taskbar"
import { useIsMobile, useIsTouch } from "./use-media"
import { Wallpaper } from "./wallpaper"
import { Window } from "./window"
import { MENUBAR_H, TASKBAR_H, WindowManagerProvider, useWindows } from "./window-manager"

/** Root of the portfolio: a virtual desktop hosting every section as an app. */
export function Desktop() {
  return (
    <WindowManagerProvider>
      <DesktopShell />
    </WindowManagerProvider>
  )
}

function DesktopShell() {
  const { t } = useLanguage()
  const { windows, open, blur, isOpen } = useWindows()
  const isMobile = useIsMobile()
  const isTouch = useIsTouch()
  const [selected, setSelected] = useState<AppId | null>(null)
  const booted = useRef(false)

  // Boot straight into the welcome window on a real desktop; on phones the
  // icons come first, since a window there covers the whole screen.
  useEffect(() => {
    if (booted.current) return
    booted.current = true
    if (!window.matchMedia("(max-width: 767px)").matches) open("home")
  }, [open])

  const clearFocus = (event: React.PointerEvent) => {
    if ((event.target as HTMLElement).closest("[role='dialog'], button")) return
    setSelected(null)
    blur()
  }

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-os-panel font-sans text-os-text">
      <Wallpaper />
      <MenuBar />

      <div
        onPointerDown={clearFocus}
        className="absolute inset-x-0"
        style={{ top: MENUBAR_H, bottom: TASKBAR_H }}
      >
        <section
          aria-label={t({ fr: "Icones du bureau", en: "Desktop icons" })}
          className="absolute inset-0 grid grid-cols-4 content-start justify-items-center gap-x-1 gap-y-2 overflow-y-auto p-3 md:flex md:flex-col md:flex-wrap md:content-start md:items-start md:gap-1 md:overflow-hidden"
        >
          {APPS.map((app) => (
            <DesktopIcon
              key={app.id}
              app={app}
              selected={selected === app.id}
              running={isOpen(app.id)}
              isTouch={isTouch}
              onSelect={() => setSelected(app.id)}
              onOpen={() => {
                setSelected(app.id)
                open(app.id)
              }}
            />
          ))}
        </section>

        <AnimatePresence>
          {windows.length === 0 && !isTouch && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="os-panel os-shadow-sm pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 px-3 py-1.5 font-mono text-[11px] font-semibold md:block"
            >
              {t({
                fr: "Double-cliquez une icone pour ouvrir une fenetre",
                en: "Double-click an icon to open a window",
              })}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Window layer — transparent to clicks except on the windows themselves. */}
        <div className="pointer-events-none absolute inset-0">
          <AnimatePresence>
            {windows.map((win) => {
              const View = APP_VIEWS[win.id]
              return (
                <Window key={win.id} win={win} isMobile={isMobile}>
                  <View />
                </Window>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      <Taskbar />
    </div>
  )
}
