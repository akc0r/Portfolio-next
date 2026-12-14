"use client"

import type { ReactNode } from "react"
import { ThemeProvider } from "next-themes"
import { LanguageProvider } from "@/contexts/language-context"

/** Every client-side provider the app needs, composed once for the root layout. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    // Light by default: the page is read at a desk, in daylight, next to a job board.
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <LanguageProvider>{children}</LanguageProvider>
    </ThemeProvider>
  )
}
