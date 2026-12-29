# Project status

**Project:** Informy  
**Stage:** Content hub skeleton

## What exists
- Responsive Next.js + TypeScript web application foundation.
- Public Latest News page and news detail route, currently with an honest empty state.
- Public student case-study listing/detail routes, with a submission-intent page.
- Editorial preview pages for news preparation and case moderation.
- Typed content models and publication-visibility rules for reviewed translations.
- Home page links to news and case studies.

## In flight
- **T-02:** Initial content hub skeleton on branch `feat/T-02-content-hub-skeleton`.

## Important limitations
- News and case content is currently an empty in-code collection; no real news or student cases have been invented.
- Admin pages are visual workflow previews only. They are not protected by authentication and cannot save, edit, approve, or publish.
- The case submission page does not transmit or store information.
- Database, secure admin access, persistent content management, and deployment are not configured.

## Blocked on owner
- Case-study source material: owner will provide Persian case studies. Do not invent examples.
- News publication: owner/editor must provide and verify actual announcements and their sources.
- Legal content: needs authoritative source research and review before publication.
- Hosted database, authentication, and deployment: require later design and explicit approval before infrastructure changes.
