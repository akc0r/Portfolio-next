"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Shared building blocks for window content. Everything here follows the same
 * rule as the window chrome: 2px ink border, hard offset shadow, no gradients.
 */

/** Fixed strip at the top of a window body — filters, actions, breadcrumbs. */
export function Toolbar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-wrap items-center gap-2 border-b-2 border-os-ink bg-os-panel-2 px-3 py-2",
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Monospace status line pinned to the bottom of a window body. */
export function StatusBar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-t-2 border-os-ink bg-os-panel-2 px-3 py-1.5",
        "font-mono text-[10px] uppercase tracking-[0.14em] text-os-muted",
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Bordered surface used for every card inside a window. */
export function Panel({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode
  className?: string
  interactive?: boolean
}) {
  return (
    <div
      className={cn(
        "os-shadow-sm rounded-[8px] border-2 border-os-ink bg-os-panel",
        interactive &&
          "transition-all duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_0_var(--os-ink)]",
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Section title with a numbered mono eyebrow, the in-window heading voice. */
export function AppHeading({
  eyebrow,
  title,
  className,
}: {
  eyebrow?: string
  title: string
  className?: string
}) {
  return (
    <div className={cn("mb-3", className)}>
      {eyebrow && (
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-os-muted">
          {eyebrow}
        </p>
      )}
      <h2 className="text-lg font-bold tracking-tight text-os-text">{title}</h2>
    </div>
  )
}

/** Small labelled tag: tech stack, categories, metadata. */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[5px] border-2 border-os-ink bg-os-panel-2 px-1.5 py-0.5",
        "font-mono text-[10px] font-bold uppercase tracking-wide text-os-text",
        className,
      )}
    >
      {children}
    </span>
  )
}

type ButtonVariant = "primary" | "ghost"

const buttonClasses = (variant: ButtonVariant) =>
  cn(
    "os-press os-shadow-sm inline-flex items-center justify-center gap-2 rounded-[7px] border-2 border-os-ink px-3 py-1.5",
    "text-sm font-bold",
    variant === "primary" ? "bg-os-accent text-os-accent-ink" : "bg-os-panel-2 text-os-text",
  )

/** Chunky pressable button; renders an anchor when `href` is given. */
export function RetroButton({
  children,
  onClick,
  href,
  download,
  external,
  variant = "ghost",
  className,
  ...rest
}: {
  children: ReactNode
  onClick?: () => void
  href?: string
  download?: boolean
  external?: boolean
  variant?: ButtonVariant
  className?: string
  "aria-label"?: string
}) {
  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={cn(buttonClasses(variant), className)}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={cn(buttonClasses(variant), className)} {...rest}>
      {children}
    </button>
  )
}

/** Tab-style segmented control used by the explorer and skills windows. */
export function SegmentedButton({
  children,
  active,
  onClick,
  tone = "var(--os-accent)",
}: {
  children: ReactNode
  active: boolean
  onClick: () => void
  tone?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={active ? { background: tone } : undefined}
      className={cn(
        "os-press os-shadow-sm inline-flex items-center gap-1.5 rounded-[6px] border-2 border-os-ink px-2 py-1",
        "font-mono text-[11px] font-bold uppercase tracking-wide",
        active ? "text-os-ink" : "bg-os-panel text-os-muted hover:text-os-text",
      )}
    >
      {children}
    </button>
  )
}

/**
 * The scrolling region of a window: the frame, toolbar and status bar stay put
 * while only this part moves — the way a real application window behaves.
 */
export function AppBody({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-5", className)}>
      {children}
    </div>
  )
}
