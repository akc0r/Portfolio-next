"use client"

import { cn } from "@/lib/utils"

/**
 * The desktop wallpaper: a pixel sky over a rolling hill, dressed with a faint
 * alignment grid, a blocky sun, drifting clouds and CRT scanlines. Purely
 * decorative — it never receives pointer events, so clicks fall through to the
 * desktop surface underneath.
 */
export function Wallpaper() {
  return (
    <div className="os-wallpaper pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="os-wallpaper-grid absolute inset-0" />

      <PixelSun className="absolute right-[7%] top-[8%] h-24 w-24 opacity-90 md:h-32 md:w-32" />

      <PixelCloud className="animate-drift absolute left-[8%] top-[16%] w-24 md:w-32" />
      <PixelCloud className="animate-drift absolute right-[28%] top-[34%] w-16 opacity-80 [animation-delay:-9s] [animation-duration:34s] md:w-24" />
      <PixelCloud className="animate-drift absolute left-[42%] top-[7%] w-14 opacity-60 [animation-delay:-18s] [animation-duration:41s] md:w-20" />

      {/* Blocky skyline sitting on the hill line */}
      <svg
        viewBox="0 0 160 24"
        preserveAspectRatio="none"
        className="pixelated absolute inset-x-0 bottom-0 h-16 w-full text-os-ink opacity-[0.14] md:h-24"
      >
        <rect x="6" y="12" width="10" height="12" fill="currentColor" />
        <rect x="20" y="6" width="8" height="18" fill="currentColor" />
        <rect x="32" y="16" width="14" height="8" fill="currentColor" />
        <rect x="54" y="10" width="9" height="14" fill="currentColor" />
        <rect x="67" y="18" width="18" height="6" fill="currentColor" />
        <rect x="92" y="8" width="7" height="16" fill="currentColor" />
        <rect x="103" y="15" width="12" height="9" fill="currentColor" />
        <rect x="121" y="4" width="6" height="20" fill="currentColor" />
        <rect x="131" y="14" width="16" height="10" fill="currentColor" />
      </svg>

      <div className="os-scanlines absolute inset-0 opacity-50" />
    </div>
  )
}

function PixelSun({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("pixelated", className)}>
      <g fill="var(--os-sun)">
        {/* rays */}
        <rect x="11" y="0" width="2" height="3" />
        <rect x="11" y="21" width="2" height="3" />
        <rect x="0" y="11" width="3" height="2" />
        <rect x="21" y="11" width="3" height="2" />
        <rect x="4" y="4" width="2" height="2" />
        <rect x="18" y="4" width="2" height="2" />
        <rect x="4" y="18" width="2" height="2" />
        <rect x="18" y="18" width="2" height="2" />
        {/* body */}
        <rect x="9" y="5" width="6" height="14" />
        <rect x="7" y="7" width="10" height="10" />
        <rect x="5" y="9" width="14" height="6" />
      </g>
      <g fill="var(--os-yellow)" opacity="0.85">
        <rect x="9" y="8" width="4" height="4" />
      </g>
    </svg>
  )
}

function PixelCloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 14" className={cn("pixelated", className)}>
      <g fill="var(--os-cloud)" opacity="0.92">
        <rect x="6" y="2" width="12" height="4" />
        <rect x="2" y="6" width="26" height="4" />
        <rect x="16" y="4" width="10" height="4" />
        <rect x="4" y="10" width="24" height="2" />
      </g>
      <g fill="var(--os-ink)" opacity="0.16">
        <rect x="4" y="10" width="24" height="2" />
      </g>
    </svg>
  )
}
