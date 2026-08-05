"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { animate, motion, useMotionValue } from "framer-motion"
import { Minus, Square, X } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"
import { APP_BY_ID, TONE_VAR } from "./apps"
import { PixelIcon } from "./pixel-icon"
import { MIN_H, MIN_W, useWindows, type WindowState } from "./window-manager"

/** How much of the title bar must stay on-screen when dragging a window away. */
const KEEP_VISIBLE = 96

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

export function Window({
  win,
  isMobile,
  children,
}: {
  win: WindowState
  isMobile: boolean
  children: ReactNode
}) {
  const { t } = useLanguage()
  const { bounds, activeId, focus, close, toggleMinimize, toggleMaximize, commitGeometry } = useWindows()
  const meta = APP_BY_ID[win.id]
  const active = activeId === win.id

  const frameRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(win.x)
  const y = useMotionValue(win.y)
  const width = useMotionValue(win.width)
  const height = useMotionValue(win.height)

  // Snap/restore: the only place geometry is animated. Drag and resize write
  // straight to the motion values, so they never trigger a React render.
  useEffect(() => {
    if (isMobile) return
    // Clamped so a window never ends up stranded off-screen after the viewport
    // shrinks; the next drag commits the corrected numbers back to state.
    const target = win.maximized
      ? { x: 0, y: 0, width: bounds.width, height: bounds.height }
      : {
          x: clamp(win.x, KEEP_VISIBLE - win.width, Math.max(0, bounds.width - KEEP_VISIBLE)),
          y: clamp(win.y, 0, Math.max(0, bounds.height - 40)),
          width: Math.min(win.width, bounds.width),
          height: Math.min(win.height, bounds.height),
        }
    const spring = { type: "spring" as const, stiffness: 520, damping: 42, mass: 0.7 }
    const controls = [
      animate(x, target.x, spring),
      animate(y, target.y, spring),
      animate(width, target.width, spring),
      animate(height, target.height, spring),
    ]
    return () => controls.forEach((c) => c.stop())
    // Restored geometry is deliberately excluded: while a window is idle its
    // motion values already hold those exact numbers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [win.maximized, bounds.width, bounds.height, isMobile])

  // A freshly opened window takes keyboard focus, so ESC and Tab land inside it.
  useEffect(() => {
    frameRef.current?.focus({ preventScroll: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const startDrag = (event: React.PointerEvent) => {
    if (isMobile || win.maximized) return
    if ((event.target as HTMLElement).closest("button")) return
    event.preventDefault()

    const originX = x.get()
    const originY = y.get()
    const startX = event.clientX
    const startY = event.clientY
    const maxX = bounds.width - KEEP_VISIBLE
    const maxY = bounds.height - 40

    const minX = KEEP_VISIBLE - width.get()

    const onMove = (e: PointerEvent) => {
      x.set(clamp(originX + e.clientX - startX, minX, maxX))
      y.set(clamp(originY + e.clientY - startY, 0, maxY))
    }
    const onUp = () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      document.body.style.userSelect = ""
      commitGeometry(win.id, { x: x.get(), y: y.get(), width: width.get(), height: height.get() })
    }

    document.body.style.userSelect = "none"
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
  }

  const startResize = (event: React.PointerEvent, axis: "e" | "s" | "se") => {
    if (isMobile || win.maximized) return
    event.preventDefault()
    event.stopPropagation()

    const originW = width.get()
    const originH = height.get()
    const startX = event.clientX
    const startY = event.clientY

    const onMove = (e: PointerEvent) => {
      if (axis !== "s") {
        width.set(clamp(originW + e.clientX - startX, MIN_W, bounds.width - x.get()))
      }
      if (axis !== "e") {
        height.set(clamp(originH + e.clientY - startY, MIN_H, bounds.height - y.get()))
      }
    }
    const onUp = () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      document.body.style.userSelect = ""
      commitGeometry(win.id, { x: x.get(), y: y.get(), width: width.get(), height: height.get() })
    }

    document.body.style.userSelect = "none"
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
  }

  const title = t(meta.title)

  return (
    <motion.div
      ref={frameRef}
      role="dialog"
      aria-label={title}
      aria-hidden={win.minimized}
      tabIndex={-1}
      onPointerDownCapture={() => !active && focus(win.id)}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{
        opacity: win.minimized ? 0 : 1,
        scale: win.minimized ? 0.9 : 1,
      }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      style={
        isMobile
          ? { zIndex: win.z, pointerEvents: win.minimized ? "none" : "auto" }
          : { x, y, width, height, zIndex: win.z, pointerEvents: win.minimized ? "none" : "auto" }
      }
      className={cn(
        "os-panel absolute flex flex-col overflow-hidden outline-none",
        "origin-[50%_85%] will-change-transform",
        isMobile ? "inset-0 rounded-none border-x-0 border-b-0" : "os-shadow-lg",
      )}
    >
      <WindowHeader
        title={title}
        win={win}
        active={active}
        isMobile={isMobile}
        onDragStart={startDrag}
        onMinimize={() => toggleMinimize(win.id)}
        onMaximize={() => toggleMaximize(win.id)}
        onClose={() => close(win.id)}
      />

      <div
        className="flex min-h-0 flex-1 flex-col overflow-hidden bg-os-panel text-os-text"
        // Minimized windows stay mounted (so app state survives) but must not
        // be reachable by keyboard or screen readers.
        inert={win.minimized}
      >
        {children}
      </div>

      {!isMobile && !win.maximized && (
        <>
          <div
            onPointerDown={(e) => startResize(e, "e")}
            className="absolute right-0 top-9 bottom-4 w-1.5 cursor-ew-resize"
            aria-hidden
          />
          <div
            onPointerDown={(e) => startResize(e, "s")}
            className="absolute bottom-0 left-4 right-4 h-1.5 cursor-ns-resize"
            aria-hidden
          />
          <div
            onPointerDown={(e) => startResize(e, "se")}
            className="absolute bottom-0 right-0 grid h-4 w-4 cursor-nwse-resize place-items-center"
            aria-hidden
          >
            <svg viewBox="0 0 8 8" className="pixelated h-2 w-2 text-os-muted">
              <rect x="6" y="0" width="2" height="2" fill="currentColor" />
              <rect x="3" y="3" width="2" height="2" fill="currentColor" />
              <rect x="6" y="3" width="2" height="2" fill="currentColor" />
              <rect x="0" y="6" width="2" height="2" fill="currentColor" />
              <rect x="3" y="6" width="2" height="2" fill="currentColor" />
              <rect x="6" y="6" width="2" height="2" fill="currentColor" />
            </svg>
          </div>
        </>
      )}
    </motion.div>
  )
}

function WindowHeader({
  title,
  win,
  active,
  isMobile,
  onDragStart,
  onMinimize,
  onMaximize,
  onClose,
}: {
  title: string
  win: WindowState
  active: boolean
  isMobile: boolean
  onDragStart: (event: React.PointerEvent) => void
  onMinimize: () => void
  onMaximize: () => void
  onClose: () => void
}) {
  const { t } = useLanguage()
  const meta = APP_BY_ID[win.id]

  return (
    <header
      onPointerDown={onDragStart}
      onDoubleClick={() => !isMobile && onMaximize()}
      className={cn(
        "flex h-9 shrink-0 select-none items-center gap-2 border-b-2 border-os-ink px-2",
        active ? "bg-os-titlebar" : "bg-os-titlebar-idle",
        // touch-none keeps a stylus/finger drag from scrolling the page instead.
        !isMobile && !win.maximized && "cursor-grab touch-none active:cursor-grabbing",
      )}
    >
      <PixelIcon name={meta.icon} tone={TONE_VAR[meta.tone]} className="ml-0.5 h-4 w-4" />

      <span className="truncate font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-os-text">
        {title}
      </span>

      {/* Decorative pinstripes fill the dead space, like an old title bar. */}
      <span
        aria-hidden
        className={cn(
          "os-stripes mx-1 hidden h-2.5 flex-1 sm:block",
          active ? "opacity-70" : "opacity-25",
        )}
      />

      <div className="ml-auto flex items-center gap-1 sm:ml-0">
        <WindowButton
          label={t({ fr: "Reduire", en: "Minimize" })}
          color="var(--os-yellow)"
          onClick={onMinimize}
        >
          <Minus className="h-2.5 w-2.5" strokeWidth={4} />
        </WindowButton>
        {!isMobile && (
          <WindowButton
            label={win.maximized ? t({ fr: "Restaurer", en: "Restore" }) : t({ fr: "Agrandir", en: "Maximize" })}
            color="var(--os-green)"
            onClick={onMaximize}
          >
            <Square className="h-2 w-2" strokeWidth={4} />
          </WindowButton>
        )}
        <WindowButton
          label={t({ fr: "Fermer", en: "Close" })}
          color="var(--os-red)"
          onClick={onClose}
        >
          <X className="h-2.5 w-2.5" strokeWidth={4} />
        </WindowButton>
      </div>
    </header>
  )
}

function WindowButton({
  label,
  color,
  onClick,
  children,
}: {
  label: string
  color: string
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      style={{ background: color }}
      className={cn(
        "grid h-5 w-5 place-items-center rounded-[4px] border-2 border-os-ink",
        "text-os-ink opacity-90 transition-opacity hover:opacity-100",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-os-ink",
        "active:translate-y-px",
      )}
    >
      <span className="text-[oklch(0.15_0.02_280)]">{children}</span>
    </button>
  )
}
