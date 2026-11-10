"use client"

import { ArrowUp } from "lucide-react"
import { SocialLinks } from "@/components/ui/social-links"
import { useLanguage } from "@/contexts/language-context"
import { personal, ui } from "@/lib/content"
import { SECTIONS, scrollToSection } from "@/lib/sections"

const [firstName, ...lastNames] = personal.name.split(" ")

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative z-10 mt-8 px-6 pb-10 pt-14">
      {/* Aurora hairline */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        {/* Identity */}
        <div>
          <p className="mb-2 text-2xl font-bold">
            {firstName} <span className="text-aurora">{lastNames.join(" ")}</span>
          </p>
          <p className="mb-1 text-sm text-muted-foreground">{t(personal.title)}</p>
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground/70">
            {personal.location}
          </p>
        </div>

        {/* Quick nav (the hero is covered by "back to top") */}
        <nav aria-label={t({ fr: "Pied de page", en: "Footer" })} className="flex flex-col gap-2">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground/60">
            Navigation
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
            {SECTIONS.slice(1).map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className="w-fit text-left text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {t(section.label)}
              </button>
            ))}
          </div>
        </nav>

        {/* Socials + back to top */}
        <div className="flex flex-col gap-4 md:items-end">
          <SocialLinks />
          <button
            onClick={() => scrollToSection("hero")}
            className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            {t(ui.backToTop)}
            <span className="glass flex size-8 items-center justify-center rounded-lg transition-transform group-hover:-translate-y-0.5">
              <ArrowUp className="size-4" aria-hidden />
            </span>
          </button>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-border/30 pt-6 font-mono text-xs text-muted-foreground/70 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {personal.name}
        </span>
        <span>{t({ fr: "Conçu avec", en: "Built with" })} Next.js · Three.js · Framer Motion</span>
      </div>
    </footer>
  )
}
