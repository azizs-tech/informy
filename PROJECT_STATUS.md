# Project status

**Project:** Informy  
**Stage:** Multilingual interface foundation

## What exists
- Responsive Next.js + TypeScript web application foundation.
- Public Latest News and student case-study listing/detail routes.
- Case-study submission-intent page and editorial preview pages (not yet connected to storage or authentication).
- Initial migration guides for migration basics, РВПО, and ВНЖ, with legal references and visible editorial-review warnings.
- First multilingual interface foundation: English, Persian, Russian, and Arabic language selection; translated landing-page copy; Persian and Arabic right-to-left document direction.
- CI workflow for lint, typecheck, tests, and production build.

## In flight
- **T-04:** Multilingual interface foundation.

## Important limitations
- The landing page is translated in four languages; migration-guide, news, case-study, and admin content is not yet fully translated.
- The language choice is stored in browser local storage and applies across the current site shell.
- The guides remain introductory summaries and marked for human/legal review; they are not final application checklists.
- News and case content still has no persistent content-management system.
- Admin previews are not protected by authentication and cannot save, edit, approve, or publish.
- The case submission page does not transmit or store information.
- Database, secure admin access, full multilingual editorial workflow, and deployment are not configured.

## Blocked on owner
- Hosted database, authentication, and deployment require later design and explicit approval before infrastructure changes.
