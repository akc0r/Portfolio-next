"use client"

import { motion } from "framer-motion"
import { Download, Send } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import navigationData from "@/data/navigation.json"
import personalData from "@/data/personal.json"
import { RetroButton, StatusBar } from "../ui"

const { email, cvUrl, contacts, location } = personalData.personal

/** Contact.sh — a terminal session that prints how to reach me. */
export function ContactApp() {
  const { t } = useLanguage()

  // Each entry is one printed block; they fade in one after another, like a
  // script actually running.
  const lines: React.ReactNode[] = [
    <Command key="whoami">whoami</Command>,
    <Output key="whoami-out">
      {personalData.personal.name} — {t(personalData.personal.title)} @ {location}
    </Output>,
    <Command key="cat">cat contact.txt</Command>,
    <Output key="cat-out">
      <ul className="space-y-0.5">
        <li>
          <span className="text-[var(--os-yellow)]">email </span>
          <TerminalLink href={`mailto:${email}`}>{email}</TerminalLink>
        </li>
        {contacts.map((contact) => (
          <li key={contact.label}>
            <span className="text-[var(--os-yellow)]">{contact.label.toLowerCase().padEnd(6, " ")}</span>{" "}
            <TerminalLink href={contact.href} external>
              {contact.href.replace("https://", "")}
            </TerminalLink>
          </li>
        ))}
      </ul>
    </Output>,
    <Command key="status">./availability --check</Command>,
    <Output key="status-out">
      <span className="text-[var(--os-green)]">
        ✓ {t({ fr: "Disponible immediatement", en: "Available immediately" })}
      </span>
      <br />
      {t({
        fr: "Ouvert aux opportunites Software Engineer, backend et infrastructure.",
        en: "Open to Software Engineer roles, backend and infrastructure.",
      })}
    </Output>,
  ]

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 p-3">
        <div className="os-scanlines h-full min-h-[240px] overflow-y-auto rounded-[6px] border-2 border-os-ink bg-[var(--os-ink)] p-3 font-mono text-xs leading-relaxed text-[var(--os-panel)]">
          {lines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.14, duration: 0.2 }}
              className="mb-1.5"
            >
              {line}
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: lines.length * 0.14 }}
            className="flex items-center gap-1"
          >
            <span className="text-[var(--os-green)]">visitor@julien-os</span>
            <span className="text-[var(--os-yellow)]">~$</span>
            <span aria-hidden className="animate-caret inline-block h-3.5 w-2 bg-[var(--os-panel)]" />
          </motion.div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 px-3 pb-3">
        <RetroButton href={`mailto:${email}`} variant="primary">
          <Send className="h-4 w-4" />
          {t(navigationData.ui.contactMe)}
        </RetroButton>
        <RetroButton href={cvUrl} download>
          <Download className="h-4 w-4" />
          {t(navigationData.ui.downloadCv)}
        </RetroButton>
      </div>

      <StatusBar>
        <span>bash — 80×24</span>
        <span className="ml-auto">{t({ fr: "Session active", en: "Session active" })}</span>
      </StatusBar>
    </div>
  )
}

function Command({ children }: { children: React.ReactNode }) {
  return (
    <p>
      <span className="text-[var(--os-green)]">visitor@julien-os</span>
      <span className="text-[var(--os-yellow)]">~$</span> {children}
    </p>
  )
}

function Output({ children }: { children: React.ReactNode }) {
  return <div className="pl-2 opacity-90">{children}</div>
}

function TerminalLink({
  href,
  external,
  children,
}: {
  href: string
  external?: boolean
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="underline decoration-dotted underline-offset-2 hover:text-[var(--os-accent)]"
    >
      {children}
    </a>
  )
}
