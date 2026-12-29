# Project status

**Project:** Informy  
**Stage:** T-07 — authentication, content management, moderation, and search

## What exists
- Responsive Next.js 16 + TypeScript web application foundation with CI.
- Public news and student case-study listing/detail routes, plus migration guide pages.
- English, Persian, Russian, and Arabic interface foundation with RTL support for Persian and Arabic.
- Initial migration guides for migration basics, РВПО, and ВНЖ; legal/editorial review warnings remain visible.
- T-06 PostgreSQL schema merged in PR #8 and applied to the shared Neon production branch; 14 tables verified.
- Neon Managed Auth provisioned on the shared Neon production branch; email/password enabled, public signup disabled, email verification required, password-reset session revocation enabled.
- PR #9 merged: staff sign-in, sign-out, and server-side admin access foundation.
- PR #10 merged: OTP password setup/reset and email verification for existing staff accounts.
- The initial staff account has been created and assigned admin in Neon Auth and public.app_users; it has no password yet.

## In flight
- **T-07:** PR #11 connects app authorization to public.app_users and adds a server-side Neon database query helper. Public submissions, CMS persistence, moderation actions, audit writes, and search remain.
- **T-05:** PR #7 contains the remaining first-pass guide and detail-page translations. Its CI quality check passed, but GitHub reports merge conflicts after PR #8; reconcile before merging.

## Important limitations
- PR #11 is not merged or CI-verified yet.
- Set NEON_AUTH_BASE_URL, NEON_AUTH_COOKIE_SECRET, and DATABASE_URL on the app host, and add the exact app origin to Neon Auth trusted origins.
- Public sign-up remains disabled. The initial admin must set their own password through the OTP setup page after deployment configuration is available.
- Admin pages now use the app_users mapping. Every future admin API/action must independently enforce authorization.
- Case submission does not yet persist information. No news or case content has been seeded into Neon.
- Case narratives remain unpublished pending explicit consent and privacy review; general migration notes require current primary-source verification.
- Production SMTP and the final trusted app origin still need configuration.
- Render deployment and production environment configuration are not complete.

## Safety
- Do not put secrets or raw personal case narratives in this public repository.
- Do not publish student submissions until consent, anonymisation, and moderation are recorded.
- Do not deploy or apply additional hosted database migrations without explicit owner approval.
