# Project status

**Project:** Informy  
**Stage:** Migration guides and content foundation

## What exists
- Responsive Next.js + TypeScript web application foundation.
- Public Latest News and student case-study listing/detail routes.
- Case-study submission-intent page and editorial preview pages (not yet connected to storage or authentication).
- Initial migration guides for migration basics, РВПО, and ВНЖ, with legal references and visible editorial-review warnings.
- Guide content is separated from student experiences and includes source/review metadata.
- CI workflow for lint, typecheck, tests, and production build.

## In flight
- **T-03:** Guides and official-source content experience.

## Important limitations
- The guides are introductory summaries and remain marked for human/legal review; they are not final application checklists.
- News and case content still has no persistent content-management system.
- Admin previews are not protected by authentication and cannot save, edit, approve, or publish.
- The case submission page does not transmit or store information.
- Database, secure admin access, full multilingual editorial workflow, and deployment are not configured.

## Blocked on owner
- Hosted database, authentication, and deployment require later design and explicit approval before infrastructure changes.
