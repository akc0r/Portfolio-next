"use client"

import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/ui/reveal"
import { SignatureCard } from "@/components/ui/signature-card"
import { SkillIcon } from "@/components/ui/skill-icon"
import { useLanguage } from "@/contexts/language-context"
import { skillCategories } from "@/lib/content"
import { getSection } from "@/lib/sections"

const { accent } = getSection("skills")

export function SkillsSection() {
  const { t } = useLanguage()

  return (
    <Section
      id="skills"
      width="xl"
      eyebrow={{ fr: "Stack technique", en: "Tech Stack" }}
      subtitle={{
        fr: "Les technologies avec lesquelles je construis des solutions performantes et scalables",
        en: "The technologies I use to build performant, scalable solutions",
      }}
    >
      <div className="perspective-2000 space-y-8">
        {skillCategories.map((category, index) => (
          <Reveal key={category.title.en} delay={index * 0.1}>
            <SignatureCard
              className="rounded-2xl"
              accent={accent}
              intensity={3}
              label={t(category.title)}
              index={index + 1}
            >
              <ul className="grid grid-cols-2 gap-4 p-6 pt-5 sm:grid-cols-3 md:grid-cols-4 md:gap-6 md:p-8 lg:grid-cols-6">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="group flex flex-col items-center gap-3 rounded-xl border border-border/50 bg-secondary/20 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-secondary/40 hover:shadow-[0_10px_30px_-12px_var(--glow-primary)]"
                  >
                    <div className="flex size-12 items-center justify-center rounded-lg bg-background/50 transition-transform duration-300 group-hover:scale-110">
                      <SkillIcon name={skill.name} />
                    </div>
                    <span className="text-center text-xs font-semibold tracking-tight">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </SignatureCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
