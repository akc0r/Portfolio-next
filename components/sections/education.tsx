"use client"

import { SectionTitle } from "@/components/section-title"
import { useLanguage } from "@/contexts/language-context"
import { education, interests, languages } from "@/lib/content"
import { display, frame, label } from "@/lib/ui"
import { cn } from "@/lib/utils"

export function Education() {
  const { t } = useLanguage()

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className={cn(frame, "py-20 sm:py-28")}
    >
      <SectionTitle id="education" titleStyle="serif" />

      <ol className="grid gap-10 lg:grid-cols-2">
        {education.map((entry) => (
          <li key={entry.sortDate}>
            <div className="flex h-full flex-col gap-4 rounded-[2rem] border border-rule p-8 sm:p-10">
              <p className="font-serif text-4xl text-accent italic">{entry.period}</p>
              <h3 className={cn(display, "text-[clamp(2.5rem,5vw,4rem)]")}>{entry.school}</h3>
              <p className="text-lg font-semibold">{t(entry.title)}</p>
              <p className="max-w-[60ch] leading-relaxed text-ink-soft">{t(entry.description)}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-20 grid gap-6 border-t border-rule pt-8 lg:grid-cols-12">
        <h3 className={cn(label, "lg:col-span-3 lg:pt-3")}>
          {t({ fr: "Langues", en: "Languages" })}
        </h3>
        <dl className="grid gap-6 sm:grid-cols-3 lg:col-span-9">
          {languages.map((language) => (
            <div key={language.name.en} className="flex flex-col gap-1">
              <dt className="font-serif text-[clamp(1.75rem,3.5vw,3rem)] leading-tight">
                {t(language.name)}
              </dt>
              <dd className="text-ink-soft">{t(language.level)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-12 grid gap-6 border-t border-rule pt-8 lg:grid-cols-12">
        <h3 className={cn(label, "lg:col-span-3 lg:pt-3")}>
          {t({ fr: "Hors du code", en: "Outside work" })}
        </h3>
        <p className="font-serif text-[clamp(1.75rem,3.5vw,3rem)] leading-tight lg:col-span-9">
          {interests.map((interest, index) => (
            <span key={interest.title.en}>
              {index > 0 && <span className="text-accent"> / </span>}
              <span className={index % 2 ? "italic" : undefined}>{t(interest.title)}</span>
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
