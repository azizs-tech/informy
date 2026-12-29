# Informy — Agent Guide

## Mission
Informy is a multilingual information platform for foreign students in Russia. It explains residence-permit pathways, including РВПО and ВНЖ, and separates verified official requirements from personal student experiences.

## Stack and architecture
- Next.js App Router, React, TypeScript, and plain CSS.
- Node.js 22; Vitest, ESLint, TypeScript, and GitHub Actions.
- Planned database: Neon PostgreSQL. Planned hosting: Render.
- Current language foundation: English (en), Persian (fa), Russian (ru), and Arabic (ar). Persian and Arabic use right-to-left document direction.
- Route interface copy is maintained in `src/lib/route-copy.ts`; keep all four locale branches in sync when adding route UI.
- Migration guide translations are maintained in `src/lib/guide-translations.ts`; every locale must remain present, and unreviewed translations must remain visibly marked as drafts.
- No hosted database, authentication, or deployment is configured.

## Product and legal safety
- Keep official legal rules separate from student experiences.
- Never invent legal requirements, deadlines, fees, official sources, or case-study facts.
- Show legal act number, article, source URL, jurisdiction, and last verification date for legal guidance.
- Mark content awaiting legal/editorial review; do not present it as a final checklist.
- Student submissions must remain private and pending until consent, anonymization, and administrator review.
- This repository is public. Do not commit raw student case narratives, identity details, contact details, or combinations of personal circumstances without explicit publication consent and a privacy review.
- Treat user-supplied migration notes as source material, not proof of current law. Verify legal claims against primary/current sources and distinguish proposed bills, regional practices, and personal reports.
- Never commit secrets, identity documents, or identifiable student data.
- Do not deploy, alter hosted infrastructure, or apply hosted migrations without explicit owner approval.

## Development workflow
- One task per branch and pull request.
- Branch format: `feat/T-XX-slug`, `fix/T-XX-slug`, or `chore/T-XX-slug`.
- Add tests and update documentation for each change.
- CI must pass lint, typecheck, tests, and production build before merge.
- Do not claim tests passed unless the CI result confirms it.

## Backlog
| ID | Status | Description |
|---|---|---|
| T-01 | Complete | Project foundation and CI |
| T-02 | Complete | News and student case-study content hub skeleton |
| T-03 | Complete | Introductory migration guides and legal-source metadata |
| T-04 | Complete | Multilingual interface foundation: four languages, language switcher, and RTL support |
| T-05 | In progress | Complete frontend translation coverage for guides, news, case-study, and submission routes; mark unreviewed translations clearly and prevent unreviewed localized content from being treated as approved |
| T-06 | Planned | Neon/PostgreSQL schema and data-access layer |
| T-07 | Planned | Authentication, moderation, persistent content management, translation approval workflow, and search |
| T-08 | Planned | Render deployment readiness and operational checks |
