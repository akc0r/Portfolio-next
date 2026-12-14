"use client"

import { SectionTitle } from "@/components/section-title"
import { useLanguage } from "@/contexts/language-context"
import { experiences } from "@/lib/content"
import { display, frame, localizePeriod, pill } from "@/lib/ui"
import { cn } from "@/lib/utils"

export function Experience() {
  const { t, language } = useLanguage()

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className={cn(frame, "py-20 sm:py-28")}
    >
      <SectionTitle id="experience" titleStyle="accent" />

      <ol className="relative border-l border-rule pl-8 sm:pl-12 lg:ml-[25%]">
        {experiences.map((job, index) => {
          const isCurrent = index === 0 && job.period.includes("Présent")
          return (
            <li key={job.sortDate} className="relative pb-16 last:pb-0">
              <span
                aria-hidden
                className={cn(
                  "absolute top-3 -left-8 size-3.5 -translate-x-1/2 rounded-full border-2 border-accent sm:-left-12",
                  isCurrent ? "bg-accent" : "bg-paper",
                )}
              />
              <div>
                <p className="font-serif text-2xl text-ink-soft italic lg:absolute lg:top-0 lg:right-[calc(100%+5rem+1px)] lg:w-[min(22vw,18rem)] lg:text-right">
                  {localizePeriod(job.period, language)}
                  <span className="mt-1 block font-sans text-sm not-italic">{job.location}</span>
                </p>
                <h3
                  className={cn(
                    display,
                    "mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] lg:mt-0",
                    isCurrent && "text-accent",
                  )}
                >
                  {job.company}
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-3 text-lg font-semibold">
                  {t(job.title)}
                  {isCurrent && (
                    <span className="rounded-full bg-accent px-3 py-0.5 text-xs font-bold tracking-[0.12em] text-accent-ink uppercase">
                      {t({ fr: "En poste", en: "Current" })}
                    </span>
                  )}
                </p>
                <ul className="mt-6 max-w-[70ch] space-y-3 leading-relaxed">
                  {job.bullets.map((bullet) => (
                    <li key={bullet.en} className="grid grid-cols-[1.5rem_1fr]">
                      <span aria-hidden className="mt-[0.72em] h-px w-3 bg-accent" />
                      {t(bullet)}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <li key={tech} className={pill}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
