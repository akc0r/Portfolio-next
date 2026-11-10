"use client"

import { SocialLinks } from "@/components/ui/social-links"
import { useLanguage } from "@/contexts/language-context"
import { ui } from "@/lib/content"

/**
 * Fixed vertical social rail anchored bottom-left (desktop only) — the mirror
 * of the right-hand dot-nav, framing the content like a HUD.
 */
export function SideRail() {
  const { t } = useLanguage()

  return (
    <div className="fixed bottom-0 left-6 z-50 hidden flex-col items-center gap-3 lg:flex">
      <SocialLinks variant="bare" className="flex-col gap-0" />
      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/60 [writing-mode:vertical-rl]">
        {t(ui.available)}
      </span>
      <span aria-hidden className="h-20 w-px bg-gradient-to-b from-border to-transparent" />
    </div>
  )
}
