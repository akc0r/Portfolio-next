import Image from "next/image"
import { darkSkillLogos, skillIcons, skillLogos } from "@/lib/icons"
import { cn } from "@/lib/utils"

/**
 * Visual for a skill: its brand logo when we have one, else a mapped icon,
 * else its initials. Decorative — the skill name is always rendered next to it.
 */
export function SkillIcon({ name }: { name: string }) {
  const logo = skillLogos[name]
  if (logo) {
    return (
      <Image
        src={logo}
        alt=""
        width={32}
        height={32}
        loading="lazy"
        unoptimized
        className={cn(
          "size-8 object-contain",
          darkSkillLogos.has(name) && "dark:brightness-0 dark:invert",
        )}
      />
    )
  }

  const Icon = skillIcons[name]
  if (Icon) {
    return <Icon className="size-7 text-primary" aria-hidden />
  }

  return (
    <span className="font-mono text-sm font-bold text-primary/70" aria-hidden>
      {name.slice(0, 2).toUpperCase()}
    </span>
  )
}
