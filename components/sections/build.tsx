"use client"

import { SectionTitle } from "@/components/section-title"
import { useLanguage } from "@/contexts/language-context"
import { aboutText, domains } from "@/lib/content"
import { display, frame } from "@/lib/ui"
import { cn } from "@/lib/utils"

/** Each card wears one of the palette's fields; they stack as you scroll. */
const SKINS = [
  { card: "bg-paper-2 text-ink", title: "text-accent", tag: "border-rule", soft: "text-ink-soft" },
  {
    card: "bg-accent text-accent-ink",
    title: "text-accent-ink",
    tag: "border-accent-ink/40",
    soft: "text-accent-ink/80",
  },
  { card: "bg-ink text-paper", title: "text-paper", tag: "border-paper/30", soft: "text-paper/75" },
  { card: "bg-sand text-ink", title: "text-ink", tag: "border-ink/25", soft: "text-ink/75" },
]

export function Build() {
  const { t } = useLanguage()
  const total = String(domains.length).padStart(2, "0")

  return (
    <section id="build" aria-labelledby="build-title" className={cn(frame, "py-20 sm:py-28")}>
      <SectionTitle id="build" standfirst>
        {t(aboutText)}
      </SectionTitle>

      <ol className="relative">
        {domains.map((domain, index) => {
          const skin = SKINS[index % SKINS.length]
          return (
            <li
              key={domain.title.en}
              className="sticky mb-8 last:mb-0"
              // Each card pins a little lower than the last, so the stack shows its edges.
              style={{ top: `calc(5.5rem + ${index * 1.25}rem)` }}
            >
              <article
                className={cn(
                  "grid min-h-[min(70vh,34rem)] gap-8 rounded-[2rem] p-7 border-t border-ink/15 sm:p-12 lg:grid-cols-12 lg:gap-10",
                  skin.card,
                )}
              >
                <div className="flex flex-col justify-between gap-8 lg:col-span-7">
                  <p className={cn("font-serif text-2xl", skin.soft)}>
                    <span className="text-5xl italic">{String(index + 1).padStart(2, "0")}</span> /{" "}
                    {total}
                  </p>
                  <h3
                    className={cn(
                      display,
                      "text-[clamp(3rem,8.5vw,7.5rem)] text-balance",
                      skin.title,
                    )}
                  >
                    {t(domain.title)}
                  </h3>
                </div>
                <div className="flex flex-col justify-end gap-6 lg:col-span-5">
                  <p className="text-lg leading-relaxed text-pretty sm:text-xl">
                    {t(domain.detail)}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {domain.tags.map((tag) => (
                      <li
                        key={tag}
                        className={cn(
                          "rounded-full border px-3 py-1 text-[0.8125rem] font-medium",
                          skin.tag,
                        )}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
