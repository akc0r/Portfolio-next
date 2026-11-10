import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { JetBrains_Mono, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/providers"
import "./globals.css"

// Exposed as CSS variables and wired to Tailwind's font-sans / font-mono in globals.css.
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" })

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9fd" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0a16" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // suppressHydrationWarning: next-themes sets the theme class before hydration.
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <Providers>{children}</Providers>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
