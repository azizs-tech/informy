# T-07 authentication implementation

## Merged in PR #9

- Added the Neon Managed Better Auth server integration and same-origin auth API proxy.
- Added an email/password staff sign-in page. There is no public sign-up page.
- Added a server-side /admin layout guard. It requires a valid session and one of the admin, editor, or moderator roles. Requests fail closed when auth is not configured.
- Added sign-out and access-denied / auth-not-configured pages.
- Upgraded the app to Next.js 16.5.3 to satisfy the current @neon/auth Next.js adapter peer requirement.
- Migrated linting to the ESLint flat config used by Next.js 16.
- PR #9 merged to main as d1a389f28664e6616a1a8769aab3be002edf2ffc. CI passed lint, typecheck, tests, and production build.

## Added in PR #10

- Add an OTP password setup/reset flow for existing staff accounts.
- Add an email verification OTP step after password reset.
- Keep public signup disabled; reset requests use a generic response and do not disclose whether an account exists.

## Required deployment configuration

Set these server-only environment variables on the app host:

- NEON_AUTH_BASE_URL: the Managed Auth URL for the Neon production branch.
- NEON_AUTH_COOKIE_SECRET: a unique random secret of at least 32 characters.
- The auth URL trusted-origin list must include the exact app origin.

Do not put either value in source control or expose them as public variables.

## Important status and limitations

- The sign-in and account setup UI are code only until these environment variables are configured and the app is deployed.
- Neon Auth public sign-up remains disabled. No public registration flow is added.
- The first admin user still needs to be created and assigned the admin role through the Neon owner-controlled account workflow. No password is stored in this repository or chat.
- Staff authorization currently reads the Better Auth user role(s) from the session and accepts only admin, editor, or moderator. The app database app_users mapping is not yet wired into authorization.
- Student case submission, content CRUD, full-text search, moderation actions, and audit-log writes remain for later T-07 increments.
- The current Neon shared SMTP sender is suitable for development testing only; configure a dedicated SMTP provider before production launch.

## Verification still required

CI must install dependencies and pass lint, typecheck, unit tests, and production build. Then test a real staff account end-to-end: request a password setup code, set a password, verify email, sign in, reload session, access /admin, reject a normal user, sign out, and verify direct unauthenticated admin access is denied.
