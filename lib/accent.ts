import type { AccentKey } from "@/types/portfolio"

/** CSS color for each brand accent, for use in inline styles and CSS variables. */
export const ACCENT_COLOR: Record<AccentKey, string> = {
  primary: "var(--primary)",
  accent: "var(--accent)",
  tertiary: "var(--tertiary)",
}
