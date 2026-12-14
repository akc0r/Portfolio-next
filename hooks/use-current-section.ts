"use client"

import { useEffect, useState } from "react"
import { SECTIONS, type SectionId } from "@/lib/sections"

/** The section currently under the header (null while still in the hero). */
export function useCurrentSection(): SectionId | null {
  const [current, setCurrent] = useState<SectionId | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id as SectionId)
        }
      },
      { rootMargin: "-80px 0px -70% 0px" },
    )
    const hero = document.getElementById("top")
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setCurrent(null)
      },
      { rootMargin: "-80px 0px -70% 0px" },
    )
    if (hero) heroObserver.observe(hero)
    for (const section of SECTIONS) {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    }
    return () => {
      observer.disconnect()
      heroObserver.disconnect()
    }
  }, [])

  return current
}
