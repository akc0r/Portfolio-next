"use client"

import { Calendar, MapPin } from "lucide-react"
import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/ui/reveal"
import { SignatureCard } from "@/components/ui/signature-card"
import { TechTags } from "@/components/ui/tech-tags"
import { useLanguage } from "@/contexts/language-context"
import { experiences, ui } from "@/lib/content"
import { getSection } from "@/lib/sections"

const { accent } = getSection("experience")

export function ExperienceSection() {
  const { t } = useLanguage()

  return (
    <Section
      id="experience"
      eyebrow={{ fr: "Parcours pro", en: "Career Path" }}
      subtitle={{
        fr: "Les missions qui ont forgé mon expertise et ma vision du développement",
        en: "The missions that forged my expertise and vision of development",
      }}
    >
      <div className="perspective-2000 relative">
        {/* Timeline line */}
        <div
          aria-hidden
          className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-tertiary via-primary to-transparent md:left-8"
        />

        <ol className="space-y-8">
          {experiences.map((experience, index) => (
            <li
              key={`${experience.company}-${experience.sortDate}`}
              className="relative pl-16 md:pl-20"
            >
              {/* Timeline dot */}
              <div
                aria-hidden
                className="glow-sm absolute left-4 top-7 z-10 size-4 rounded-full bg-tertiary ring-4 ring-background md:left-6"
              />

              <Reveal delay={index * 0.15}>
                <SignatureCard
                  className="rounded-2xl"
                  accent={accent}
                  intensity={4}
                  label={experience.company}
                  // Oldest role is 01, so the numbers read as a career count.
                  index={experiences.length - index}
                >
                  <div className="group p-6 pt-4 md:p-8 md:pt-4">
                    <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="accent-on-hover mb-1 text-xl font-bold">
                          {t(experience.title)}
                        </h3>
                        <p className="font-semibold text-tertiary">{experience.company}</p>
                      </div>
                      <div className="flex flex-col items-start gap-1 text-sm text-muted-foreground md:items-end">
                        <p className="flex items-center gap-2 font-mono">
                          <Calendar className="size-4" aria-hidden />
                          {experience.period}
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin className="size-4" aria-hidden />
                          {experience.location}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {experience.bullets.map((bullet) => (
                        <li
                          key={bullet.en}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <span
                            aria-hidden
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-tertiary"
                          />
                          {t(bullet)}
                        </li>
                      ))}
                    </ul>

                    <TechTags
                      items={experience.stack}
                      label={t(ui.technologies)}
                      className="mt-5"
                    />
                  </div>
                </SignatureCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
