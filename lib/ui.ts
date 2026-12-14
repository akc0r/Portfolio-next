/** Shared class recipes. */

/** Page frame: every section shares these margins. */
export const frame = "mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-14"

const action =
  "inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 text-[0.9375rem] font-semibold transition-colors duration-200"

/** The page's primary action. */
export const actionPrimary = `${action} bg-accent text-accent-ink hover:bg-ink hover:text-paper`
/** Outlined secondary action. */
export const actionSecondary = `${action} border border-ink/40 text-ink hover:border-ink hover:bg-ink hover:text-paper`

/** Primary action set on a vermilion field (the contact close). */
export const actionOnAccent = `${action} bg-accent-ink text-accent hover:bg-ink hover:text-paper`
/** Outlined action set on a vermilion field. */
export const actionOnAccentOutline = `${action} border border-accent-ink/50 hover:border-accent-ink hover:bg-accent-ink hover:text-accent`

/** Small rounded tag for a technology. */
export const pill =
  "inline-flex items-center rounded-full border border-rule bg-paper-2 px-3 py-1 text-[0.8125rem] font-medium"

/** Uppercase tracked label naming a field (never placed above a heading). */
export const label = "text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft"

/** Display heading recipe: condensed, uppercase, tight. */
export const display = "font-display font-black uppercase [line-height:0.86] tracking-[-0.01em]"

const MONTHS_EN: Record<string, string> = {
  Janvier: "January",
  Février: "February",
  Mars: "March",
  Avril: "April",
  Mai: "May",
  Juin: "June",
  Juillet: "July",
  Août: "August",
  Septembre: "September",
  Octobre: "October",
  Novembre: "November",
  Décembre: "December",
  Présent: "Present",
}

/** Translates the French month names stored in `period` fields. */
export function localizePeriod(period: string, language: "fr" | "en"): string {
  if (language === "fr") return period
  return period.replace(/\p{L}+/gu, (word) => MONTHS_EN[word] ?? word)
}
