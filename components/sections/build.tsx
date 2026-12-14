"use client"

import { useEffect, useRef, useState } from "react"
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

/** Index of the card currently on top of the stack (the last one pinned). */
function useTopCard(cards: React.RefObject<(HTMLLIElement | null)[]>): number {
  const [active, setActive] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const items = cards.current ?? []
      let top = 0
      items.forEach((item, index) => {
        if (!item) return
        const pinAt = parseFloat(getComputedStyle(item).top) || 0
        // A card counts as on top once it covers most of the one before it.
        if (item.getBoundingClientRect().top <= pinAt + window.innerHeight * 0.35) top = index
      })
      setActive(top)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [cards])

  return active
}

const pad = (n: number) => String(n).padStart(2, "0")

export function Build() {
  const { t } = useLanguage()
  const total = pad(domains.length)
  const cards = useRef<(HTMLLIElement | null)[]>([])
  const active = useTopCard(cards)

  return (
    <section id="build" aria-labelledby="build-title" className={cn(frame, "py-20 sm:py-28")}>
      <SectionTitle id="build" standfirst>
        {t(aboutText)}
      </SectionTitle>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Sticky index beside the stack: where you are, and a way to jump. */}
        <nav
          aria-label={t({ fr: "Domaines", en: "Fields" })}
          className="hidden self-start lg:sticky lg:top-[5.5rem] lg:col-span-3 lg:block"
        >
          <p className="font-serif text-ink-soft" aria-hidden>
            <span className="text-7xl text-accent italic">{pad(active + 1)}</span>
            <span className="text-2xl"> / {total}</span>
          </p>
          <ol className="mt-8 space-y-4">
            {domains.map((domain, index) => (
              <li key={domain.title.en}>
                <a
                  href={`#domain-${index + 1}`}
                  aria-current={index === active ? "step" : undefined}
                  className={cn(
                    "group block text-sm font-semibold tracking-[0.12em] uppercase transition-colors",
                    index === active ? "text-ink" : "text-ink-soft hover:text-ink",
                  )}
                >
                  {t(domain.title)}
                  <span aria-hidden className="mt-2 block h-0.5 overflow-hidden bg-rule">
                    <span
                      className={cn(
                        "block h-full origin-left bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)]",
                        index <= active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <ol className="relative lg:col-span-9">
          {domains.map((domain, index) => {
            const skin = SKINS[index % SKINS.length]
            return (
              <li
                key={domain.title.en}
                id={`domain-${index + 1}`}
                ref={(element) => {
                  cards.current[index] = element
                }}
                className="sticky mb-8 scroll-mt-[5.5rem] last:mb-0"
                // Each card pins a little lower than the last, so the stack shows its edges.
                style={{ top: `calc(5.5rem + ${index * 1.25}rem)` }}
              >
                <article
                  className={cn(
                    "grid min-h-[min(70vh,34rem)] gap-8 rounded-[2rem] p-7 border-t border-ink/15 sm:p-12 xl:grid-cols-12 xl:gap-10",
                    skin.card,
                  )}
                >
                  <div className="flex flex-col justify-between gap-8 xl:col-span-7">
                    <p className={cn("font-serif text-2xl", skin.soft)}>
                      <span className="text-5xl italic">{pad(index + 1)}</span> / {total}
                    </p>
                    <h3
                      className={cn(
                        display,
                        "text-[clamp(3rem,7vw,6.5rem)] text-balance",
                        skin.title,
                      )}
                    >
                      {t(domain.title)}
                    </h3>
                  </div>
                  <div className="flex flex-col justify-end gap-6 xl:col-span-5">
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
      </div>
    </section>
  )
}
