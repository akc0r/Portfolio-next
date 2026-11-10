"use client"

import { Download, ExternalLink, FileText } from "lucide-react"
import { Section } from "@/components/layout/section"
import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { useLanguage } from "@/contexts/language-context"
import { personal, ui } from "@/lib/content"

export function CVPreviewSection() {
  const { t } = useLanguage()

  return (
    <Section
      id="cv-preview"
      eyebrow={{ fr: "Document", en: "Document" }}
      title={{ fr: "Mon CV", en: "My Resume" }}
      subtitle={{
        fr: "Consultez mon curriculum vitae pour une vue d'ensemble de mon parcours et de mes compétences techniques.",
        en: "View my resume for a comprehensive overview of my background and technical skills.",
      }}
    >
      <Reveal className="glass gradient-border relative overflow-hidden rounded-3xl p-8 text-center md:p-12">
        {/* Decorative glows */}
        <div
          aria-hidden
          className="absolute right-0 top-0 size-64 rounded-full bg-tertiary/8 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 size-48 rounded-full bg-primary/8 blur-3xl"
        />

        <div className="relative z-10">
          <div className="animate-float-slow mx-auto mb-8 flex size-16 items-center justify-center rounded-2xl bg-tertiary/10">
            <FileText className="size-8 text-tertiary" aria-hidden />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={personal.cvUrl} download className={buttonVariants({ variant: "primary" })}>
              <Download className="size-5" aria-hidden />
              {t(ui.downloadCv)}
            </a>
            <a
              href={personal.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "glass" })}
            >
              <ExternalLink className="size-5" aria-hidden />
              {t({ fr: "Ouvrir dans un nouvel onglet", en: "Open in new tab" })}
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
