# Project status

**Project:** Informy  
**Stage:** T-05 — complete multilingual route shell (in progress)

## What exists
- Responsive Next.js + TypeScript web application foundation.
- Public Latest News and student case-study listing/detail routes.
- Case-study submission-intent page and editorial preview pages (not yet connected to storage or authentication).
- Initial migration guides for migration basics, РВПО, and ВНЖ, with legal references and visible editorial-review warnings.
- English, Persian, Russian, and Arabic language selection; Persian and Arabic use right-to-left document direction.
- Shared locale-aware navigation and language selector on guide, news, case-study, submission, and admin routes.
- CI workflow for lint, typecheck, tests, and production build.

## In flight
- **T-05:** Complete translation coverage and translation review workflow. This increment exposes the language selector consistently across content, detail, submission, and admin routes, and localizes the shared navigation.

## Important limitations
- The homepage has translated copy in all four languages. Shared route navigation is translated in all four languages.
- Guide, news, case-study, submission, and admin body copy is not yet fully translated. Existing guide content is currently English-only.
- News and case content still has no persistent content-management system.
- Admin previews are not protected by authentication and cannot save, edit, approve, or publish.
- The case submission page does not transmit or store information.
- Database, secure admin access, full multilingual editorial workflow, and deployment are not configured.

## Blocked on owner
- Hosted database, authentication, and deployment require later design and explicit approval before infrastructure changes.
