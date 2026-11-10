"use client"

import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/ui/reveal"
import { SignatureCard } from "@/components/ui/signature-card"
import { useLanguage } from "@/contexts/language-context"
import { aboutText, interests, stats } from "@/lib/content"
import { fallbackInterestIcon, interestIcons } from "@/lib/icons"
import { getSection } from "@/lib/sections"

const { accent } = getSection("about")

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <Section
      id="about"
      width="lg"
      eyebrow={{ fr: "Profil", en: "Profile" }}
      subtitle={{
        fr: "Du backend distribué aux modèles d'IA : des systèmes performants, pensés pour la production",
        en: "From distributed backends to AI models: performant systems built for production",
      }}
    >
      <Reveal className="glass gradient-border relative overflow-hidden rounded-3xl p-8 md:p-12">
        {/* Decorative glows */}
        <div
          aria-hidden
          className="absolute right-0 top-0 size-64 rounded-full bg-primary/8 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 size-48 rounded-full bg-accent/8 blur-3xl"
        />

        <div className="relative z-10">
          <p className="mb-10 border-l-4 border-primary/60 pl-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            {t(aboutText)}
          </p>

          <dl className="perspective-1000 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <SignatureCard
                key={stat.label.en}
                className="rounded-2xl"
                accent={accent}
                intensity={10}
              >
                <div className="flex h-full flex-col-reverse justify-center p-6 text-center">
                  <dt>
                    <span className="block font-semibold text-foreground">{t(stat.label)}</span>
                    <span className="block text-sm text-muted-foreground">{t(stat.detail)}</span>
                  </dt>
                  <dd className="text-aurora mb-1 text-4xl font-bold">{stat.value}</dd>
                </div>
              </SignatureCard>
            ))}
          </dl>
        </div>
      </Reveal>

      <Reveal delay={0.2} className="perspective-1000 mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {interests.map((interest) => {
          const Icon = interestIcons[interest.icon] ?? fallbackInterestIcon

          return (
            <SignatureCard
              key={interest.title.en}
              className="rounded-2xl"
              accent={accent}
              intensity={9}
            >
              <div className="group flex h-full items-start gap-4 p-6">
                <div
                  className="flex size-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "color-mix(in oklch, var(--card-accent) 14%, transparent)" }}
                >
                  <Icon className="size-6 text-(--card-accent)" aria-hidden />
                </div>
                <div>
                  <h3 className="accent-on-hover mb-1 font-semibold">{t(interest.title)}</h3>
                  <p className="text-sm text-muted-foreground">{t(interest.detail)}</p>
                </div>
              </div>
            </SignatureCard>
          )
        })}
      </Reveal>
    </Section>
  )
}
