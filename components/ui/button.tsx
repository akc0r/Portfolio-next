import { cva, type VariantProps } from "class-variance-authority"

/**
 * Class names for every button-like control (`<button>` or `<a>`), so CTAs,
 * icon buttons and filter pills share one look and one set of states.
 *
 * @example <a href="/cv.pdf" className={buttonVariants({ variant: "primary" })}>…</a>
 */
export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground glow-sm hover:opacity-90",
        glass: "glass glass-interactive",
      },
      size: {
        md: "min-h-11 rounded-xl px-6 py-3",
        lg: "min-h-14 rounded-2xl px-8 py-4 text-lg font-semibold",
        pill: "min-h-11 rounded-full px-5 py-2 text-sm",
        icon: "size-11 rounded-xl",
      },
    },
    compoundVariants: [
      // Icon-only glass buttons read as quiet chrome until hovered.
      { variant: "glass", size: "icon", className: "text-muted-foreground hover:text-primary" },
    ],
    defaultVariants: {
      variant: "glass",
      size: "md",
    },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
