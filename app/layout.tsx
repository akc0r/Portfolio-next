import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import {
  Big_Shoulders,
  Hanken_Grotesk,
  Herr_Von_Muellerhoff,
  Instrument_Serif,
} from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/providers"
import "./globals.css"

// Four voices: condensed display, serif numerals and accents, text, signature.
const condensed = Big_Shoulders({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-condensed",
  // Next has no metric overrides for this family: skip the generated fallback
  // (and its warning) and fall back to a narrow system face instead.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
})
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-face",
})
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-text" })
const signature = Herr_Von_Muellerhoff({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
})

const title = "Julien Glin — Ingénieur Logiciel & IA"

export const metadata: Metadata = {
  title,
  description:
    "Portfolio de Julien Glin, ingénieur logiciel & IA diplômé d'EPITA : backend, systèmes distribués, intégration de LLM, machine learning et DevOps.",
  keywords: [
    "Julien Glin",
    "portfolio",
    "ingénieur logiciel",
    "AI engineer",
    "IA",
    "LLM",
    "machine learning",
    "EPITA",
    "backend",
    "DevOps",
    "SRE",
    "full-stack",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Julien Glin" }],
  openGraph: {
    title,
    description:
      "Backend, systèmes distribués et IA appliquée — portfolio de Julien Glin, ingénieur EPITA.",
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
  },
}

export const viewport: Viewport = {
  // Exact sRGB conversions of --paper (light / dark) in app/globals.css.
  // themeColor must be a static string, so update these if --paper changes.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6efe4" },
    { media: "(prefers-color-scheme: dark)", color: "#0f141c" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // suppressHydrationWarning: next-themes sets the theme class before hydration.
    <html
      lang="fr"
      className={`${condensed.variable} ${serif.variable} ${text.variable} ${signature.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-paper font-sans text-ink antialiased">
        <Providers>{children}</Providers>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
