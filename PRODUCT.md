# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: tech recruiters and HR screening candidates for Software / AI Engineer roles. They scan quickly (about 30 seconds) to answer: who is this, what role, where has he worked, what stack, and how do I get the CV or get in touch. Tech leads who click through from a recruiter are a secondary audience and read projects and GitHub links in more depth.

## Product Purpose

Personal portfolio of Julien Glin, Software & AI Engineer (EPITA, 2026), based in Lyon, currently Consultant Developer at AMA European Consulting (Brussels). Success means a recruiter understands the profile at a glance and downloads the CV or makes contact.

## Positioning

An engineer at the intersection of backend/distributed systems and applied AI (LLMs, neuroevolution, operations research), with a DevOps culture (CI/CD, Docker, Kubernetes) proven in a real consulting role.

## Capabilities and Constraints

- Next.js 16 / React 19 / Tailwind 4 single-page site; content lives in `data/*.json`, typed in `types/portfolio.ts`.
- Bilingual FR/EN with a language switch (must keep).
- Dark and light themes (must keep).
- Sections: hero, about (with interests), skills, experience, education, projects (21 entries, filterable by category/origin), CV preview (`public/cv.pdf`), contact.

## Evidence on Hand

- Real experience, education, projects, skills in `data/`.
- CV at `public/cv.pdf`; GitHub (akc0r) and LinkedIn links in `data/personal.json`.
- Project screenshots referenced in `data/projects.json` are NOT present in `public/`; design must not depend on them.
- No testimonials, metrics or client logos. Do not invent them. The former hero stats ("15+ projects in production", "20+ technologies mastered") were removed at the user's request.

## Product Principles

1. Recruiter-first: role, current position, stack and CV are reachable in the first viewport.
2. Facts over claims: show real employers, schools, dates and projects instead of self-assessed numbers.
3. Professional restraint: the content carries credibility; decoration must never slow scanning or loading.
4. Parity across FR/EN and dark/light.

## Brand Commitments

- 2026-12-14: the user found the "standards manual" redesign too simplistic and pinned an editorial direction inspired by https://kmar-eta.vercel.app/ (to adapt, not copy): giant condensed display type with one strong colour on a warm paper ground, a staged portrait (photo supplied by the user), narrative scroll sequences, and editorial details (signature, vertical side rail, serif numerals).
