"use client"

import Image from "next/image"
import { ArrowDownToLine } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { education, experiences, personal, ui } from "@/lib/content"
import { actionPrimary, actionSecondary, display, frame } from "@/lib/ui"
import { cn } from "@/lib/utils"

const [firstName, ...lastNames] = personal.name.split(" ")

export function Hero() {
  const { t } = useLanguage()
  const current = experiences[0]
  const school = education[0]
  const graduation = school.period.slice(-4)

  return (
    <header
      id="top"
      className={cn(
        frame,
        "grid gap-y-14 pt-8 pb-20 sm:pt-12 lg:grid-cols-12 lg:gap-x-10 lg:pb-28",
      )}
    >
      <div className="lg:col-span-7">
        <div className="relative">
          <h1
            className={cn(
              display,
              "text-[27vw] text-accent sm:text-[24vw] lg:text-[14.5vw] 2xl:text-[13.5rem]",
            )}
          >
            <span className="rise-line block overflow-hidden pt-[0.06em]">
              <span>{firstName}</span>
            </span>
            <span className="rise-line block overflow-hidden pt-[0.06em]">
              <span>{lastNames.join(" ")}</span>
            </span>
          </h1>
          {/* Phones: a small arch beside the shorter second line, so the person
            is on the first screen. The full staging takes over from lg. */}
          <div
            aria-hidden
            className="absolute right-[2%] bottom-[0.06em] w-[21%] max-w-40 lg:hidden"
          >
            <div className="absolute -top-[18%] -right-[8%] aspect-square w-[80%] rounded-full bg-sand" />
            <ArchImage sizes="30vw" className="arch-open relative" monogram="text-[13vw]" />
          </div>
        </div>

        <div className="fade-up">
          <p className="mt-8 flex items-center gap-4 text-sm font-semibold tracking-[0.16em] uppercase">
            <span aria-hidden className="h-0.5 w-12 bg-accent" />
            {t(personal.title)}
          </p>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-pretty sm:text-xl">
            {t(personal.tagline)}
          </p>
          <p
            aria-hidden
            className="mt-5 flex items-end gap-3 font-script text-6xl leading-none text-accent"
          >
            {firstName}
            <span className="mb-2 h-px w-20 bg-accent/60" />
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={personal.cvUrl} download className={actionPrimary}>
              <ArrowDownToLine className="size-5" aria-hidden />
              {t(ui.downloadCv)}
            </a>
            <a href="#contact" className={actionSecondary}>
              {t(ui.contactMe)}
            </a>
          </div>

          <p className="mt-10 max-w-[48ch] font-serif text-xl leading-snug text-ink-soft italic">
            {/* The title is kept as written in the data: lowercasing it would break acronyms (IA, AI). */}
            {t({ fr: "Actuellement :", en: "Currently:" })} {t(current.title)}{" "}
            {t({ fr: "chez", en: "at" })} <span className="text-ink">{current.company}</span>
          </p>
        </div>
      </div>

      <Portrait graduation={graduation} school={school.school} />
    </header>
  )
}

/** Staged portrait: a sand disc, a pinstriped arch and a medallion. */
function Portrait({ graduation, school }: { graduation: string; school: string }) {
  const { t } = useLanguage()

  return (
    <div className="relative hidden self-end lg:col-span-5 lg:block">
      <div
        aria-hidden
        className="absolute -top-6 right-0 aspect-square w-[62%] rounded-full bg-sand"
      />
      <figure className="relative mt-16 ml-[6%] w-[78%]">
        <ArchImage
          sizes="(min-width: 1024px) 34vw, 80vw"
          className="arch-open"
          monogram="text-[clamp(6rem,14vw,11rem)]"
          priority
        />
        <figcaption className="mt-3 font-serif text-base text-ink-soft italic">
          {personal.name} — {personal.location}
        </figcaption>
      </figure>
      <div className="absolute right-[2%] bottom-[16%] flex flex-col items-center gap-2">
        <div className="flex size-24 items-center justify-center rounded-full bg-accent font-serif text-4xl text-accent-ink italic ring-4 ring-paper sm:size-28">
          ’{graduation.slice(2)}
        </div>
        <p className="text-center text-[0.6875rem] font-semibold tracking-[0.18em] text-accent uppercase">
          {school}
          <br />
          {t({ fr: "Promo", en: "Class of" })} {graduation}
        </p>
      </div>
    </div>
  )
}

/** The pinstriped arch: the portrait when supplied, a monogram until then. */
function ArchImage({
  sizes,
  className,
  monogram,
  priority = false,
}: {
  sizes: string
  className?: string
  /** Font size of the "jg" monogram shown until a portrait exists. */
  monogram: string
  priority?: boolean
}) {
  return (
    <div
      className={cn(
        "pinstripe relative aspect-[4/5] w-full overflow-hidden rounded-t-full border border-ink/25 bg-paper-2",
        className,
      )}
    >
      {personal.portrait ? (
        <Image
          src={personal.portrait}
          alt={personal.name}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        <div
          className={cn(
            "flex h-full items-center justify-center font-serif text-accent italic",
            monogram,
          )}
        >
          jg
        </div>
      )}
    </div>
  )
}
