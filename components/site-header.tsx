"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useLanguage } from "@/contexts/language-context"
import { useIsClient } from "@/hooks/use-is-client"
import { personal, ui } from "@/lib/content"
import { SECTIONS, type SectionId } from "@/lib/sections"
import { frame } from "@/lib/ui"
import { cn } from "@/lib/utils"

/** The section currently under the header, so the nav can mark it. */
function useCurrentSection(): SectionId | null {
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
    for (const section of SECTIONS) {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [])

  return current
}

/** True once the hero's giant name has scrolled out of view. */
function usePastHero(): boolean {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const heading = document.querySelector("#top h1")
    if (!heading) return
    const observer = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
    })
    observer.observe(heading)
    return () => observer.disconnect()
  }, [])

  return past
}

export function SiteHeader() {
  const { t } = useLanguage()
  const current = useCurrentSection()
  const pastHero = usePastHero()

  return (
    <>
      <a
        href="#build"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:font-semibold focus:text-accent-ink"
      >
        {t({ fr: "Aller au contenu", en: "Skip to content" })}
      </a>
      <header className="sticky top-0 z-30 bg-paper/90 backdrop-blur-md">
        <div className={cn(frame, "flex h-16 items-center justify-between gap-6")}>
          {/* The name is already huge in the hero: the header shows a monogram
              there and swaps to the name once the hero has scrolled away. */}
          <a
            href="#top"
            aria-label={t(ui.backToTop)}
            className="relative flex h-11 min-w-11 items-center"
          >
            <span
              aria-hidden
              className={cn(
                "font-serif text-3xl text-accent italic transition-opacity duration-300 lg:hidden",
                pastHero && "opacity-0",
              )}
            >
              jg
            </span>
            <span
              aria-hidden
              className={cn(
                "absolute left-0 font-display text-2xl font-black tracking-wide whitespace-nowrap text-accent uppercase transition-all duration-500",
                pastHero
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-2 opacity-0",
              )}
            >
              {personal.name}
            </span>
          </a>

          <nav
            aria-label={t({ fr: "Navigation principale", en: "Main navigation" })}
            className="hidden lg:block"
          >
            <ul className="flex gap-8">
              {SECTIONS.filter((section) => section.inNav).map((section) => {
                const active = current === section.id
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={active ? "location" : undefined}
                      className={cn(
                        "relative py-2 text-[0.8125rem] font-semibold tracking-[0.14em] uppercase transition-colors",
                        "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-300",
                        active
                          ? "text-ink after:scale-x-100"
                          : "text-ink-soft after:scale-x-0 hover:text-ink",
                      )}
                    >
                      {t(section.label)}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitch />
            <ThemeSwitch />
          </div>
        </div>
      </header>
    </>
  )
}

function LanguageSwitch() {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Langue / Language"
      className="flex rounded-full border border-accent p-0.5"
    >
      {(["fr", "en"] as const).map((code) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
          lang={code}
          className={cn(
            "min-h-9 min-w-11 rounded-full px-3 text-xs font-bold tracking-[0.12em] uppercase transition-colors",
            language === code ? "bg-accent text-accent-ink" : "text-accent hover:bg-accent/10",
          )}
        >
          {code}
        </button>
      ))}
    </div>
  )
}

function ThemeSwitch() {
  const { t } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()
  const isClient = useIsClient()
  const isDark = isClient && resolvedTheme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        isDark
          ? t({ fr: "Passer au thème clair", en: "Switch to light theme" })
          : t({ fr: "Passer au thème sombre", en: "Switch to dark theme" })
      }
      className="flex size-11 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
    >
      {isDark ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
    </button>
  )
}
