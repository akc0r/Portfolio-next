"use client"

import type { ReactNode } from "react"
import { MotionConfig } from "framer-motion"
import { ThemeProvider } from "next-themes"
import { LanguageProvider } from "@/contexts/language-context"

/** Every client-side provider the app needs, composed once for the root layout. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <LanguageProvider>
        {/* "user": transform animations are skipped when the OS asks for reduced motion. */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LanguageProvider>
    </ThemeProvider>
  )
}
