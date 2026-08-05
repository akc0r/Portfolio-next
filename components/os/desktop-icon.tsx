"use client"

import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"
import { TONE_VAR, type AppMeta } from "./apps"
import { PixelIcon } from "./pixel-icon"

/**
 * A desktop shortcut. Follows the desktop convention it imitates: one click
 * selects, a double click launches — except on touch devices, where a single
 * tap opens (nobody double-taps a phone). Keyboard users get Enter/Space.
 */
export function DesktopIcon({
  app,
  selected,
  running,
  isTouch,
  onSelect,
  onOpen,
}: {
  app: AppMeta
  selected: boolean
  running: boolean
  isTouch: boolean
  onSelect: () => void
  onOpen: () => void
}) {
  const { t } = useLanguage()

  return (
    <button
      type="button"
      onClick={() => (isTouch ? onOpen() : onSelect())}
      onDoubleClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onOpen()
        }
      }}
      aria-label={`${t(app.title)}${running ? " — " + t({ fr: "ouvert", en: "open" }) : ""}`}
      className={cn(
        "group flex w-[116px] flex-col items-center gap-1.5 rounded-md p-2",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-os-ink",
        selected && "os-icon-selected",
      )}
    >
      <span
        className={cn(
          "relative grid h-14 w-14 place-items-center rounded-[10px] border-2 border-os-ink bg-os-panel",
          "os-shadow-sm transition-all duration-150",
          "group-hover:-translate-x-px group-hover:-translate-y-px group-hover:shadow-[4px_4px_0_0_var(--os-ink)]",
          "group-active:translate-x-0.5 group-active:translate-y-0.5 group-active:shadow-none",
        )}
      >
        <PixelIcon name={app.icon} tone={TONE_VAR[app.tone]} className="h-8 w-8" />
        {running && (
          <span
            aria-hidden
            className="absolute -bottom-1 -right-1 h-3 w-3 rounded-[3px] border-2 border-os-ink bg-os-green"
          />
        )}
      </span>

      <span
        className={cn(
          "max-w-full break-all rounded-[4px] px-1.5 py-0.5 text-center font-mono text-[10px] font-semibold leading-tight tracking-tight",
          selected
            ? "bg-os-ink text-os-panel"
            : "bg-os-panel/85 text-os-text backdrop-blur-[2px] group-hover:bg-os-panel",
        )}
      >
        {app.file}
      </span>
    </button>
  )
}
