# Project status

**Project:** Informy  
**Stage:** T-07 — authentication, content management, moderation, and search

## What exists
- Responsive Next.js 16 + TypeScript web application foundation with CI.
- Public news and student case-study listing/detail routes, plus migration guide pages.
- English, Persian, Russian, and Arabic interface foundation with RTL support for Persian and Arabic.
- Initial migration guides for migration basics, РВПО, and ВНЖ; legal/editorial review warnings remain visible.
- T-06 PostgreSQL schema merged in PR #8 and applied to the shared Neon production branch.
- Verified 14 database tables: users/roles, news and translations, case studies and translations, submissions and translations, guides and translations, source metadata, source joins, and audit log.
- Neon Managed Auth provisioned on the shared Neon production branch; email/password enabled, public signup disabled, email verification required, password-reset session revocation enabled.
- PR #9 adds the Neon Auth server integration, staff email/password sign-in, sign-out, and a server-side admin layout role gate.

## In flight
- **T-07:** PR #9 is the first code increment. Owner-controlled account bootstrap/invitation, application role mapping, database access, persistent content/submission workflows, moderation, audit writes, and search remain.
- **T-05:** PR #7 contains the remaining first-pass guide and detail-page translations. Its CI quality check passed, but GitHub currently reports merge conflicts after PR #8; reconcile before merging.

## Important limitations
- PR #9 is not merged or CI-verified yet. Real sign-in and role-denial tests require a configured app environment and an actual staff account.
- Set NEON_AUTH_BASE_URL and a unique NEON_AUTH_COOKIE_SECRET on the app host, and add the exact app origin to Neon Auth trusted origins.
- Public sign-up remains disabled. No staff account or secure invitation/bootstrap flow has been created.
- Admin page access checks use the Better Auth session role fields; the public.app_users mapping is not wired into authorization yet. Every future admin API/action must independently enforce authorization.
- Case submission does not yet persist information. No news or case content has been seeded into Neon.
- Case narratives remain unpublished pending explicit consent and privacy review; general migration notes require current primary-source verification.
- Production SMTP and the final trusted app origin still need configuration.
- Render deployment and production environment configuration are not complete.

## Safety
- Do not put secrets or raw personal case narratives in this public repository.
- Do not publish student submissions until consent, anonymisation, and moderation are recorded.
- Do not deploy or apply additional hosted database migrations without explicit owner approval.
