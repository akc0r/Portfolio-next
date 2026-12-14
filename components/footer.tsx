"use client"

import { useLanguage } from "@/contexts/language-context"
import { personal, ui } from "@/lib/content"
import { frame } from "@/lib/ui"
import { cn } from "@/lib/utils"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer
      className={cn(
        frame,
        "flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-ink-soft",
      )}
    >
      <p>
        © {new Date().getFullYear()} {personal.name} · {t(personal.title)}
      </p>
      <a
        href="#top"
        className="flex min-h-11 items-center font-semibold text-ink hover:text-accent"
      >
        {t(ui.backToTop)}
      </a>
    </footer>
  )
}
