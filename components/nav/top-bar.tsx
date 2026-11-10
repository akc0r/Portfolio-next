"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Globe, Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"
import { buttonVariants } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { useIsClient } from "@/hooks/use-is-client"
import { ui } from "@/lib/content"
import { SECTIONS, scrollToSection, type SectionId } from "@/lib/sections"
import { cn } from "@/lib/utils"

const iconButton = buttonVariants({ variant: "glass", size: "icon" })

/**
 * Minimal fixed chrome for the snap layout: a logo (jump to top) and the
 * theme / language controls. On mobile it also exposes a full-screen menu,
 * since the desktop dot-nav is hidden there.
 */
export function TopBar() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)

  const goTo = (id: SectionId) => {
    scrollToSection(id)
    setMenuOpen(false)
  }

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-3 focus:font-medium focus:text-primary-foreground"
      >
        {t({ fr: "Aller au contenu", en: "Skip to content" })}
      </a>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 px-6 py-4"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <button
            onClick={() => goTo("hero")}
            className={cn(iconButton, "font-mono font-bold text-primary")}
            aria-label={t(ui.backToTop)}
          >
            JG
          </button>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <button
              onClick={() => setMenuOpen(true)}
              className={cn(iconButton, "lg:hidden")}
              aria-label={t({ fr: "Ouvrir le menu", en: "Open menu" })}
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileMenu onNavigate={goTo} onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  )
}

function ThemeToggle() {
  const { t } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()
  const isClient = useIsClient()

  // The resolved theme is only known in the browser; render nothing until then
  // rather than flashing the wrong icon.
  if (!isClient) return null

  const isDark = resolvedTheme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={iconButton}
      aria-label={
        isDark
          ? t({ fr: "Passer au thème clair", en: "Switch to light theme" })
          : t({ fr: "Passer au thème sombre", en: "Switch to dark theme" })
      }
    >
      <motion.span
        initial={false}
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
      </motion.span>
    </button>
  )
}

function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <button
      onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
      className={cn(iconButton, "w-auto px-3")}
      // Labelled in the language it switches *to*, for the people who need it.
      aria-label={t({ fr: "Switch to English", en: "Passer en français" })}
    >
      <Globe className="size-4" aria-hidden />
      <span className="font-mono text-xs font-medium uppercase">{language}</span>
    </button>
  )
}

interface MobileMenuProps {
  onNavigate: (id: SectionId) => void
  onClose: () => void
}

/** Full-screen navigation for small screens. Behaves like a modal dialog. */
function MobileMenu({ onNavigate, onClose }: MobileMenuProps) {
  const { t } = useLanguage()

  // Lock page scroll and close on Escape while the menu is open.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={t({ fr: "Menu de navigation", en: "Navigation menu" })}
      className="fixed inset-0 z-[60] flex flex-col bg-background/90 backdrop-blur-xl lg:hidden"
    >
      <div className="flex justify-end p-6">
        <button
          onClick={onClose}
          autoFocus
          className={iconButton}
          aria-label={t({ fr: "Fermer le menu", en: "Close menu" })}
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>
      <nav className="flex flex-1 flex-col items-center justify-center gap-6">
        {SECTIONS.map((section, index) => (
          <motion.button
            key={section.id}
            onClick={() => onNavigate(section.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="min-h-11 text-2xl font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <span className="mr-3 font-mono text-sm text-primary">
              {String(index).padStart(2, "0")}
            </span>
            {t(section.label)}
          </motion.button>
        ))}
      </nav>
    </motion.div>
  )
}
