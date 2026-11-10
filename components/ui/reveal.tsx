"use client"

import { motion, type HTMLMotionProps } from "framer-motion"

interface RevealProps extends HTMLMotionProps<"div"> {
  /** Seconds to wait before animating — use it to stagger siblings. */
  delay?: number
  /** Animate on mount instead of waiting to scroll into view (above-the-fold content). */
  eager?: boolean
}

const hidden = { opacity: 0, y: 20 }
const visible = { opacity: 1, y: 0 }

/**
 * Fades its content up into place, once — the site's single entrance
 * animation. Extra props are forwarded to the underlying `motion.div`.
 */
export function Reveal({ delay = 0, eager = false, ...props }: RevealProps) {
  return (
    <motion.div
      initial={hidden}
      {...(eager
        ? { animate: visible }
        : { whileInView: visible, viewport: { once: true, margin: "-100px" } })}
      transition={{ delay, duration: 0.5 }}
      {...props}
    />
  )
}
