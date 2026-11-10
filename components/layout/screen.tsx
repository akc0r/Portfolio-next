"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"

interface ScreenProps {
  children: ReactNode
  /** Plain mode: just a snap target with no full-height/3D treatment (hero). */
  plain?: boolean
}

/**
 * A full-viewport snap panel. Its content tilts and fades through 3D space as
 * the panel enters and leaves the viewport, giving each "screen" a cinematic
 * transition. Under reduced motion only the fade remains (see `Providers`),
 * and CSS disables the snapping.
 */
export function Screen({ children, plain = false }: ScreenProps) {
  if (plain) {
    return <div className="relative z-10 snap-start">{children}</div>
  }

  return (
    <div className="perspective-distant relative z-10 flex min-h-dvh w-full snap-start items-center justify-center">
      <motion.div
        className="w-full"
        initial={{ opacity: 0, rotateX: 8, y: 60, scale: 0.96 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
        // "some": triggers as soon as any part enters — robust even for
        // sections far taller than the viewport (projects/skills on mobile).
        viewport={{ amount: "some", once: false }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}
