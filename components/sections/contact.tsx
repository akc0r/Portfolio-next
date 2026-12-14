"use client"

import { ArrowDownToLine, ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { personal, ui } from "@/lib/content"
import { display, frame } from "@/lib/ui"
import { cn } from "@/lib/utils"

const outline =
  "inline-flex min-h-12 items-center gap-2 rounded-full border border-accent-ink/50 px-6 font-semibold transition-colors hover:border-accent-ink hover:bg-accent-ink hover:text-accent"

/** The closing spread, drenched in vermilion. */
export function Contact() {
  const { t } = useLanguage()
  const [firstName] = personal.name.split(" ")

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-accent text-accent-ink">
      <div className={cn(frame, "py-24 sm:py-32")}>
        <h2
          id="contact-title"
          className={cn(display, "text-[clamp(3.5rem,12vw,11rem)] text-balance")}
        >
          {t(ui.getInTouch)}
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <a
              href={`mailto:${personal.email}`}
              className="font-serif text-[clamp(1.75rem,4.5vw,3.75rem)] leading-tight break-all italic underline decoration-1 underline-offset-[0.16em] hover:decoration-2"
            >
              {personal.email}
            </a>
            <div className="mt-12 flex flex-wrap gap-3">
              <a
                href={personal.cvUrl}
                download
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent-ink px-6 font-semibold text-accent transition-colors hover:bg-ink hover:text-paper"
              >
                <ArrowDownToLine className="size-5" aria-hidden />
                {t(ui.downloadCv)}
              </a>
              {personal.contacts.map((contact) => (
                <a
                  key={contact.href}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={outline}
                >
                  {contact.label}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-end gap-2 lg:col-span-4 lg:items-end">
            <p aria-hidden className="font-script text-7xl leading-none">
              {firstName}
            </p>
            <p className="text-sm font-semibold tracking-[0.16em] uppercase">{personal.location}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
