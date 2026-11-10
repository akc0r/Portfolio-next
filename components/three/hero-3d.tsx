"use client"

import dynamic from "next/dynamic"
import { useReducedMotion } from "framer-motion"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"

function HeroOrb({ pulse = false }: { pulse?: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div
        className={cn(
          "aspect-square w-3/5 rounded-full bg-gradient-to-br from-primary via-tertiary to-accent opacity-60 blur-2xl",
          pulse && "animate-pulse-glow",
        )}
      />
    </div>
  )
}

const HeroCanvas = dynamic(() => import("./hero-canvas"), {
  ssr: false,
  loading: () => <HeroOrb pulse />,
})

/**
 * Interactive 3D hero centerpiece. Only mounts the WebGL canvas on desktop
 * (≥768px) and when motion is allowed — elsewhere it shows a static gradient
 * orb, avoiding wasted GPU/battery on phones where the column is hidden.
 */
export function Hero3D() {
  const reduce = useReducedMotion()
  const isDesktop = useMediaQuery("(min-width: 768px)")

  if (reduce || !isDesktop) {
    return <HeroOrb />
  }

  return <HeroCanvas />
}
