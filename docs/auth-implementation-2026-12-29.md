# T-07 authentication implementation

## Merged in PR #9

- Added the Neon Managed Better Auth server integration and same-origin auth API proxy.
- Added an email/password staff sign-in page. There is no public sign-up page.
- Added sign-out and access-denied / auth-not-configured pages.
- Upgraded the app to Next.js 16.5.3 for the current @neon/auth Next.js adapter peer requirement.
- Migrated linting to the ESLint flat config used by Next.js 16.
- PR #9 merged to main as d1a389f28664e6616a1a8769aab3be002edf2ffc. CI passed lint, typecheck, tests, and production build.

## Merged in PR #10

- Added an OTP password setup/reset flow for existing staff accounts.
- Added an email verification OTP step after password reset.
- Kept public signup disabled; reset requests use a generic response and do not disclose whether an account exists.
- PR #10 merged to main as 8d55bc86a3573265579a8979adf40e45ae53bd85. CI passed lint, typecheck, tests, and production build.

## Added in PR #11

- Connect server-side queries to Neon PostgreSQL through the Neon serverless driver.
- Use public.app_users as the authorization source for staff pages. A valid Better Auth session alone is not enough.
- Require an active application profile with role admin, editor, or moderator before rendering any /admin page.

## Required deployment configuration

Set these server-only environment variables on the app host:

- NEON_AUTH_BASE_URL: the Managed Auth URL for the Neon production branch.
- NEON_AUTH_COOKIE_SECRET: a unique random secret of at least 32 characters.
- DATABASE_URL: a Neon PostgreSQL connection string for the Informy database.
- The auth URL trusted-origin list must include the exact app origin.

Do not put any of these values in source control or expose them as public variables.

## Current provisioning status

- Neon Managed Auth is provisioned. Public sign-up is disabled; email verification and password-reset session revocation are enabled.
- The initial admin account exists and is assigned the admin role in both Neon Auth and public.app_users. It has no password yet; the account owner must set one through the OTP setup page after the app is deployed/configured.
- Staff authorization uses the public.app_users mapping in PR #11. It fails closed if either Neon Auth or DATABASE_URL is not configured.
- The Render connection and app environment variables are not configured yet.
- Student case submission, content CRUD, full-text search, moderation actions, and audit-log writes remain for later T-07 increments.
- Configure a dedicated SMTP provider before production launch; shared Neon SMTP is for development/testing only.

## Verification still required

CI must pass lint, typecheck, tests, and production build. Then test a real staff account end-to-end: request a password setup code, set a password, verify email, sign in, reload session, access /admin, reject a normal user, sign out, and verify direct unauthenticated admin access is denied.
