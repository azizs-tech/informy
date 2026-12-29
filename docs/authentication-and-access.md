# Authentication and access model

## Provider
Informy uses Neon Managed Auth (Better Auth) on the existing Neon production branch. The application uses email/password authentication. Neon Auth stores identity and sessions in its managed neon_auth schema; Informy's public.app_users table stores application profile and staff roles.

## Signup policy
- Public self-registration is disabled.
- Student case-study submissions are intended to be available without an account. The submission API must validate consent and keep every submission pending moderation.
- Admin and editor accounts must be created through an owner-controlled process. Do not expose a public sign-up form.
- Email verification is required. Password reset revokes existing sessions.
- Do not create shared/default passwords, put credentials in source control, or send passwords in ordinary email/chat. Each invited person must set their own password through the secure one-time-code setup flow.

## Application authorization
- A valid authentication session is not sufficient by itself to access the admin area.
- PR #9 added staff sign-in, sign-out, and the server auth proxy.
- PR #10 added OTP password setup/reset and email verification for existing accounts.
- PR #11 adds the server-side public.app_users role lookup. Access requires a matching auth_subject, an active profile, and one of the roles admin, editor, or moderator.
- Only admin may invite/manage staff and change roles.
- editor may create and edit draft news/guides and translations.
- moderator may review submissions and approve content only after consent and anonymisation checks.
- Never trust a role, user ID, or consent flag sent by the browser. Enforce all permissions in every server handler/action, not only in page layouts.

## Configuration
- NEON_AUTH_BASE_URL: Managed Auth base URL for the selected Neon branch.
- NEON_AUTH_COOKIE_SECRET: a unique 32+ character secret generated for the application host; store only in the host's secret manager.
- DATABASE_URL: server-only Neon PostgreSQL connection string.
- Never commit a database connection string, cookie secret, provider secret, or user password.
- Add the final application origin to Neon Auth trusted origins before production login. Keep localhost only for local development.
- The current Neon shared SMTP is for development/testing only. Configure a project-owned SMTP sender before production launch.

## Current provisioning status (2026-12-29)
- Neon Managed Auth (Better Auth) has been provisioned on the Neon production branch.
- Email/password authentication is enabled; public sign-up is disabled; email verification is required; password resets revoke sessions.
- The first admin account has been created and assigned the admin role in Neon Auth and public.app_users. It has no password yet; its owner must set one through the OTP setup flow once the app is configured.
- PR #9 and PR #10 are merged. PR #11 adds the app_users role lookup and is pending CI.

## Before launch
1. Configure the app's auth and database environment variables, trusted app origin, and dedicated SMTP.
2. Test password setup, email verification, sign-in, sign-out, and session restoration.
3. Ensure every admin API/action uses the app_users role lookup and checks is_active.
4. Test that anonymous users can submit case studies without accessing staff routes.
5. Test that unverified, inactive, and non-staff accounts cannot access admin operations.
6. Review privacy, retention, backups, and access controls before accepting real student information.
