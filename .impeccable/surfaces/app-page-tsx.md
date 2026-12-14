---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Surface: portfolio home (app/page.tsx)

Mode: Persuade (portfolio for recruiters). Audience: tech recruiters scanning ~30 s; secondary tech leads. Action: download CV / contact. Proof: real employers, school, dates, 21 projects, GitHub. Constraints: FR/EN, dark+light, no project screenshots, portrait to be supplied by the user (public/portrait.*), no invented metrics or process claims.

## Direction contract

THESIS: An editorial magazine profile: giant condensed name in one strong colour, a staged portrait, and a scroll that tells what he builds one domain at a time. Refuses both the dark dev-portfolio and the bare spec sheet that preceded it; adapts the user's reference without copying its cobalt or its type.

OWN-WORLD: Warm paper ground, navy-black ink, vermilion as the single strong colour (giant display, rules, the drenched contact close), sand as a quiet secondary tint behind the portrait. Big Shoulders condensed black for display, Instrument Serif (italic) for numerals and accents, Hanken Grotesk for text, a script signature. Vertical side rail with the monogram. Pills for tags, hairline rules, no shadows on cards (stacked domain cards separate by a hairline top edge and their colour field).

STORY: Visitor reads name, role and current employer instantly, sees the person, scrolls through four domains each backed by real work, then projects, experience, skills, education, and acts: CV or email.

FIRST VIEWPORT: Left rail (monogram, vertical role line, vermilion block with location). Header: monogram (name mark fades in only after the hero), uppercase nav, FR/EN pill, theme toggle. Left 7 cols: role line under giant two-line name "JULIEN / GLIN" (~15vw, vermilion), short rule, tagline, signature, CV (primary) + contact actions, current position line. Right 5 cols: portrait in an arch with a sand disc behind and a vermilion medallion reading the graduation year ("’26 · EPITA promo 2026"; the jg monogram already lives in the rail and the arch fallback); monogram fallback in the arch until the photo lands. Header shows the jg monogram (mobile) and only swaps to the name once the hero name has scrolled away.

FORM: Editorial profile pinned by the user. seed: none (pinned) — "Univers proche de la réf." with "Défilement narratif, Détails éditoriaux, Photo mise en scène, Typo géante + couleur forte", reference https://kmar-eta.vercel.app/ "mais à adapter".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
