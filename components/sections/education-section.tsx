"use client"

import { Calendar, GraduationCap } from "lucide-react"
import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/ui/reveal"
import { SignatureCard } from "@/components/ui/signature-card"
import { useLanguage } from "@/contexts/language-context"
import { education } from "@/lib/content"
import { getSection } from "@/lib/sections"

const { accent } = getSection("education")

export function EducationSection() {
  const { t } = useLanguage()

  return (
    <Section
      id="education"
      eyebrow={{ fr: "Formation", en: "Education" }}
      subtitle={{
        fr: "Les fondations académiques qui ont construit mon expertise technique",
        en: "The academic foundations that built my technical expertise",
      }}
    >
      <ol className="perspective-2000 space-y-6">
        {education.map((degree, index) => (
          <li key={`${degree.school}-${degree.sortDate}`}>
            <Reveal delay={index * 0.15}>
              <SignatureCard
                className="rounded-2xl"
                accent={accent}
                intensity={5}
                label={degree.period}
                // Oldest degree is 01.
                index={education.length - index}
              >
                <div className="group flex flex-col gap-6 p-6 pt-4 md:flex-row md:p-8 md:pt-4">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 transition-transform group-hover:scale-105">
                    <GraduationCap className="size-8 text-primary" aria-hidden />
                  </div>

                  <div className="flex-1">
                    <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="accent-on-hover mb-1 text-xl font-bold">{degree.school}</h3>
                        <p className="font-medium text-primary">{t(degree.title)}</p>
                      </div>
                      <p className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
                        <Calendar className="size-4" aria-hidden />
                        {degree.period}
                      </p>
                    </div>

                    <p className="leading-relaxed text-muted-foreground">{t(degree.description)}</p>
                  </div>
                </div>
              </SignatureCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
