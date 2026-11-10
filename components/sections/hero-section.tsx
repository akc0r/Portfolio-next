"use client"

import { motion } from "framer-motion"
import { ChevronDown, Download, Mail, MapPin } from "lucide-react"
import { Hero3D } from "@/components/three/hero-3d"
import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { SocialLinks } from "@/components/ui/social-links"
import { useLanguage } from "@/contexts/language-context"
import { personal, ui } from "@/lib/content"

const [firstName, ...lastNames] = personal.name.split(" ")

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-6 pb-16 pt-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left side — content, revealed top to bottom */}
          <div className="text-center lg:text-left">
            <Reveal
              eager
              className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground"
            >
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-green-500" />
              </span>
              {t({
                fr: "Disponible pour de nouvelles opportunités",
                en: "Available for new opportunities",
              })}
            </Reveal>

            <Reveal eager delay={0.1}>
              <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                {firstName} <span className="text-aurora-animated">{lastNames.join(" ")}</span>
              </h1>
            </Reveal>

            <Reveal eager delay={0.2}>
              <p className="mb-2 text-xl font-medium text-muted-foreground md:text-2xl">
                {t(personal.title)}
              </p>
              <p className="mb-6 flex items-center justify-center gap-2 text-sm text-muted-foreground lg:justify-start">
                <MapPin className="size-4" aria-hidden />
                {personal.location}
              </p>
            </Reveal>

            <Reveal eager delay={0.3}>
              <p className="mx-auto mb-6 max-w-lg text-pretty text-muted-foreground lg:mx-0">
                {t(personal.tagline)}
              </p>

              {/* Focus areas — what I actually do, scannable in two seconds */}
              <ul
                aria-label={t({ fr: "Domaines d'expertise", en: "Areas of focus" })}
                className="mb-8 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
              >
                {personal.focus.map((area) => (
                  <li
                    key={area.en}
                    className="rounded-lg border border-primary/25 bg-primary/8 px-3 py-1.5 font-mono text-xs text-foreground/90"
                  >
                    {t(area)}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              eager
              delay={0.4}
              className="mb-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <a href={personal.cvUrl} download className={buttonVariants({ variant: "primary" })}>
                <Download className="size-5" aria-hidden />
                {t(ui.downloadCv)}
              </a>
              <a href={`mailto:${personal.email}`} className={buttonVariants({ variant: "glass" })}>
                <Mail className="size-5" aria-hidden />
                {t(ui.contactMe)}
              </a>
            </Reveal>

            <Reveal eager delay={0.5}>
              <SocialLinks className="justify-center lg:justify-start" />
            </Reveal>
          </div>

          {/* Right side — interactive 3D centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative hidden h-[420px] w-full md:block lg:h-[520px]"
          >
            {/* Soft aurora glow behind the crystal */}
            <div
              aria-hidden
              className="absolute inset-0 m-auto size-2/3 rounded-full bg-primary/20 blur-[80px]"
            />
            <div
              aria-hidden
              className="absolute inset-0 m-auto size-1/2 rounded-full bg-accent/15 blur-[60px]"
            />
            <Hero3D />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1, duration: 0.5 },
            y: { duration: 2, repeat: Infinity },
          }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
        >
          <span className="font-mono text-xs uppercase tracking-wider">
            {t({ fr: "Défiler", en: "Scroll" })}
          </span>
          <ChevronDown className="size-5" aria-hidden />
        </motion.a>
      </div>
    </section>
  )
}
