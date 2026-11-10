import { ACCENT_COLOR } from "@/lib/accent"
import type { AccentKey } from "@/types/portfolio"

interface SectionHeadingProps {
  index: number
  eyebrow: string
  title: string
  subtitle?: string
  accent?: AccentKey
}

/**
 * The single, unified section header used across the whole site — a numbered
 * monospace eyebrow flanked by aurora hairlines, an oversized title, and a
 * giant ghost index behind it. One consistent "voice" from start to finish;
 * the per-section accent ties each section to its color identity.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  accent = "primary",
}: SectionHeadingProps) {
  const color = ACCENT_COLOR[accent]
  const number = String(index).padStart(2, "0")

  return (
    <div className="relative mb-12 text-center md:mb-16">
      {/* Ghost index watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 select-none font-mono text-[6rem] font-bold leading-none text-foreground/[0.035] md:-top-12 md:text-[9rem]"
      >
        {number}
      </span>

      {/* Numbered eyebrow */}
      <div className="relative mb-5 inline-flex items-center gap-3">
        <span
          aria-hidden
          className="h-px w-8 md:w-12"
          style={{ background: `linear-gradient(to right, transparent, ${color})` }}
        />
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span style={{ color }}>{number}</span>
          <span className="mx-2 text-muted-foreground/40">/</span>
          {eyebrow}
        </span>
        <span
          aria-hidden
          className="h-px w-8 md:w-12"
          style={{ background: `linear-gradient(to left, transparent, ${color})` }}
        />
      </div>

      <h2 className="relative mb-4 text-balance text-3xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="relative mx-auto max-w-2xl text-pretty text-muted-foreground">{subtitle}</p>
      )}
    </div>
  )
}
