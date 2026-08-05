"use client"

import { useEffect, useState } from "react"

/**
 * SSR-safe media query subscription. Always reports `false` on the server and
 * during the first client render, so markup stays deterministic; the real
 * value lands right after hydration.
 */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [query])

  return matches
}

/** Below this width windows stop floating and become full-screen sheets. */
export const useIsMobile = () => useMediaQuery("(max-width: 767px)")

/** Touch-first devices open icons on a single tap instead of a double-click. */
export const useIsTouch = () => useMediaQuery("(pointer: coarse)")
