"use client"

import { Download, Mail, Send } from "lucide-react"
import { Section } from "@/components/layout/section"
import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { SignatureCard } from "@/components/ui/signature-card"
import { SocialLinks } from "@/components/ui/social-links"
import { useLanguage } from "@/contexts/language-context"
import { personal, ui } from "@/lib/content"

const mailto = `mailto:${personal.email}`

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <Section
      id="contact"
      eyebrow={ui.getInTouch}
      subtitle={{
        fr: "Vous avez un projet ou une opportunité ? N'hésitez pas à me contacter.",
        en: "Have a project or an opportunity? Don't hesitate to reach out.",
      }}
    >
      <Reveal
        delay={0.15}
        className="glass gradient-border relative overflow-hidden rounded-3xl p-8 md:p-12"
      >
        {/* Decorative glows */}
        <div
          aria-hidden
          className="absolute right-0 top-0 size-64 rounded-full bg-primary/8 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 size-48 rounded-full bg-accent/8 blur-3xl"
        />

        <div className="relative z-10 space-y-8">
          <p className="mx-auto max-w-lg text-center leading-relaxed text-muted-foreground">
            {t({
              fr: "Je suis actuellement à la recherche de nouvelles opportunités. Que vous ayez un projet innovant ou une offre intéressante, je serai ravi d'en discuter avec vous.",
              en: "I'm currently looking for new opportunities. Whether you have an innovative project or an interesting offer, I'd be happy to discuss it with you.",
            })}
          </p>

          <SignatureCard className="mx-auto max-w-md rounded-2xl" accent="primary" intensity={10}>
            <a href={mailto} className="group flex h-full items-center gap-4 p-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <Mail className="size-6 text-primary" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-muted-foreground">Email</span>
                <span className="accent-on-hover block font-medium">{personal.email}</span>
              </span>
            </a>
          </SignatureCard>

          <SocialLinks variant="labeled" className="justify-center" />

          <div className="flex flex-wrap justify-center gap-4">
            <a href={mailto} className={buttonVariants({ variant: "primary", size: "lg" })}>
              <Send className="size-5" aria-hidden />
              {t(ui.contactMe)}
            </a>
            <a
              href={personal.cvUrl}
              download
              className={buttonVariants({ variant: "glass", size: "lg" })}
            >
              <Download className="size-5" aria-hidden />
              {t(ui.downloadCv)}
            </a>
          </div>

          <p className="text-center font-mono text-sm text-muted-foreground">
            {t({ fr: "Disponible immédiatement", en: "Available immediately" })}
          </p>
        </div>
      </Reveal>
    </Section>
  )
}
