# Project status

**Project:** Informy  
**Stage:** T-06 — database foundation (in progress)

## What exists
- Responsive Next.js + TypeScript web application foundation.
- Public Latest News and student case-study listing/detail routes.
- Case-study submission-intent page and editorial preview pages (not yet connected to storage or authentication).
- Initial migration guides for migration basics, РВПО, and ВНЖ, with legal references and visible editorial-review warnings.
- English, Persian, Russian, and Arabic language selection; Persian and Arabic use right-to-left document direction.
- Shared locale-aware navigation and language selector across content, detail, submission, and admin routes.
- Public route interface copy now localized in English, Persian, Russian, and Arabic for guide listing, news, case studies, submission, and admin preview pages.
- News and case listing queries now select content in the active locale rather than always requesting English.
- Source inventory for the newly supplied Persian migration-information and case-study document; personal case narratives are not copied into this public repository.
- CI workflow for lint, typecheck, tests, and production build.

## In flight
- **T-06:** PostgreSQL schema migration and database documentation are implemented on the feature branch and validated on an isolated Neon branch. Shared Neon branch application and application data-access integration are not yet complete.
- **T-05:** Complete translation coverage and translation review. The route-level interface is localized, but the guide bodies and future news/case content still require reviewed translations. Detail-page labels and full article bodies must be checked for language consistency.
- **Content intake:** 20 supplied case-study entries and 10 general-information topics have been catalogued. General-information claims require legal/source verification before publication. Case narratives require explicit publication consent and anonymisation before they can be placed in this public repository or made visible.

## Important limitations
- The supplied case-study narratives are not committed to this public repository because they contain individual experiences and potentially identifying combinations of dates, locations, institutions, and circumstances. They remain unpublished pending consent and privacy review.
- The supplied general migration notes are inventoried but not treated as verified legal guidance. Some sections discuss proposed legislation, local administrative practice, medical matters, fees, and future changes; each must be checked against current primary sources before publication.
- Guide detail content remains English-only and marked for review. The language selector does not yet translate the complete guide body.
- News and case content still has no persistent content-management system.
- Admin previews are not protected by authentication and cannot save, edit, approve, or publish.
- The case submission page does not transmit or store information.
- The T-06 schema is prepared in code; the shared Neon branch has not yet been changed. Secure admin access, application data-access integration, full multilingual editorial workflow, and deployment are not configured.

## Blocked on owner / later tasks
- Publication of the supplied personal case narratives requires confirmation that the contributors consented to public publication and that identifying details may be removed.
- Hosted database, authentication, and deployment require later design and explicit approval before infrastructure changes.
