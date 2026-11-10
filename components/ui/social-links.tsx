import { buttonVariants } from "@/components/ui/button"
import { personal } from "@/lib/content"
import { contactIcons } from "@/lib/icons"
import { cn } from "@/lib/utils"

type SocialLinksVariant = "button" | "bare" | "labeled"

const linkClass: Record<SocialLinksVariant, string> = {
  /** Glass icon button (hero, footer). */
  button: buttonVariants({ variant: "glass", size: "icon" }),
  /** Icon only, no surface (side rail). */
  bare: "flex size-11 items-center justify-center text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:text-primary",
  /** Icon + visible name (contact section). */
  labeled: buttonVariants({ variant: "glass", size: "md", className: "rounded-2xl" }),
}

interface SocialLinksProps {
  variant?: SocialLinksVariant
  /** Classes for the wrapping list (direction, gap, alignment). */
  className?: string
}

/** The profile links from `personal.contacts`, rendered in one consistent way. */
export function SocialLinks({ variant = "button", className }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {personal.contacts.map((contact) => {
        const Icon = contactIcons[contact.icon]
        const labeled = variant === "labeled"

        return (
          <li key={contact.label}>
            <a
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labeled ? undefined : contact.label}
              className={linkClass[variant]}
            >
              {Icon && <Icon className={cn("size-5", labeled && "text-primary")} aria-hidden />}
              {labeled && contact.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
