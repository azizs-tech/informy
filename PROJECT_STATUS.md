# Project status

**Project:** Informy  
**Stage:** T-05 — frontend translation coverage

## What exists
- Responsive Next.js + TypeScript web application foundation.
- Public Latest News and student case-study listing/detail routes.
- Case-study submission-intent page and editorial preview pages (not yet connected to storage or authentication).
- Initial migration guides for migration basics, РВПО, and ВНЖ, with legal references and visible editorial-review warnings.
- English, Persian, Russian, and Arabic language selection; Persian and Arabic use right-to-left document direction.
- Shared locale-aware navigation and language selection across content, detail, submission, and admin routes.
- Localized route interface copy for guide, news, case-study, submission, and admin preview pages.
- Full first-pass guide titles, summaries, section headings, paragraphs, and bullet translations in English, Persian, Russian, and Arabic. All guide translations remain marked for human/editorial/legal review.
- News and case detail interfaces now respect the selected language when a reviewed translation exists; they show an explicit English fallback notice when it does not.
- News and case listing queries select only content with a reviewed translation in the active locale.
- Source inventory for the newly supplied Persian migration-information and case-study document; personal case narratives are not copied into this public repository.
- CI workflow for lint, typecheck, tests, and production build.

## In flight
- **T-05:** Finish and verify frontend translation coverage. Guide translations are first-pass drafts and require qualified human review before being marked approved. Future news and case articles must have a reviewed translation for each language in which they are published.
- **Content intake:** 20 supplied case-study entries and 10 general-information topics have been catalogued. General-information claims require legal/source verification before publication. Case narratives require explicit publication consent and anonymisation before they can be placed in this public repository or made visible.

## Important limitations
- The supplied case-study narratives are not committed to this public repository because they contain individual experiences and potentially identifying combinations of dates, locations, institutions, and circumstances. They remain unpublished pending consent and privacy review.
- The supplied general migration notes are inventoried but not treated as verified legal guidance. Some sections discuss proposed legislation, local administrative practice, medical matters, fees, and future changes; each must be checked against current primary sources before publication.
- Guide translations are draft translations, not legally or professionally reviewed translations. Legal meaning must be checked before approval or reliance.
- News and case content still has no persistent content-management system.
- Admin previews are not protected by authentication and cannot save, edit, approve, or publish.
- The case submission page does not transmit or store information.
- Database, secure admin access, full multilingual editorial workflow, and deployment are not configured.

## Blocked on owner / later tasks
- Publication of the supplied personal case narratives requires confirmation that the contributors consented to public publication and that identifying details may be removed.
- Hosted database, authentication, and deployment require later design and explicit approval before infrastructure changes.
