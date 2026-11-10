"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import type { Language, Localized } from "@/types/portfolio"

const STORAGE_KEY = "portfolio-language"
const DEFAULT_LANGUAGE: Language = "fr"

interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  /** Pick the current language's string out of a localized pair. */
  t: (copy: Localized) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

function isLanguage(value: unknown): value is Language {
  return value === "fr" || value === "en"
}

/* The language lives outside React (localStorage + a tiny in-memory store) and
   is read through useSyncExternalStore: hydration stays consistent with the
   server-rendered default, and other tabs pick up changes via `storage`. */

const listeners = new Set<() => void>()
/** In-memory choice, so switching still works when localStorage is unavailable. */
let sessionChoice: Language | null = null

function readStoredLanguage(): Language | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return isLanguage(saved) ? saved : null
  } catch {
    return null
  }
}

function getLanguage(): Language {
  const browserLanguage = navigator.language.toLowerCase().startsWith("en") ? "en" : "fr"
  return sessionChoice ?? readStoredLanguage() ?? browserLanguage
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  window.addEventListener("storage", onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener("storage", onChange)
  }
}

function persistLanguage(language: Language) {
  sessionChoice = language
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Private mode / storage disabled: the in-memory choice still applies.
  }
  listeners.forEach((notify) => notify())
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getLanguage, () => DEFAULT_LANGUAGE)

  // Keep <html lang> in sync so screen readers and translators use the right language.
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const t = useCallback((copy: Localized) => copy[language], [language])

  const value = useMemo(() => ({ language, setLanguage: persistLanguage, t }), [language, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
