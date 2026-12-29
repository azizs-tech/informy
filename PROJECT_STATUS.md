# Project status

**Project:** Informy  
**Stage:** T-07 — authentication, content management, moderation, and search

## What exists
- Responsive Next.js + TypeScript web application foundation with CI.
- Public news and student case-study listing/detail routes, plus migration guide pages.
- English, Persian, Russian, and Arabic interface foundation with RTL support for Persian and Arabic.
- Initial migration guides for migration basics, РВПО, and ВНЖ; legal/editorial review warnings remain visible.
- T-06 PostgreSQL schema merged in PR #8 and applied to the shared Neon production branch.
- Verified 14 database tables: users/roles, news and translations, case studies and translations, submissions and translations, guides and translations, source metadata, source joins, and audit log.
- Neon Managed Auth (Better Auth) provisioned on the shared Neon production branch; email/password enabled, public signup disabled, email verification required, password-reset session revocation enabled.
- Authentication and access-control design documented in `docs/authentication-and-access.md`.

## In flight
- **T-07:** Implement sign-in UI, server-side session and role checks, owner-controlled staff invitation/bootstrap, Neon data access, persistent content/submission workflows, moderation, and search.
- **T-05:** PR #7 contains the remaining first-pass guide and detail-page translations. Its CI quality check passed, but GitHub currently reports merge conflicts after PR #8; it must be reconciled before merging.

## Important limitations
- Neon Auth is provisioned, but the application is not yet wired to it.
- Public sign-up is disabled. No staff account has been created; the owner must provide the intended first-admin email address. Never invent or commit credentials.
- Admin pages are still previews and are not protected by application-level authorization.
- Case submission does not yet persist information.
- No news or case content has been seeded into Neon.
- Case narratives remain unpublished pending explicit consent and privacy review; general migration notes require current primary-source verification.
- Production SMTP and the final trusted app origin still need configuration.
- Render deployment and production environment configuration are not complete.

## Safety
- Do not put secrets or raw personal case narratives in this public repository.
- Do not publish student submissions until consent, anonymisation, and moderation are recorded.
- Do not deploy or apply additional hosted database migrations without explicit owner approval.
