# Authentication and access model

## Provider
Informy uses Neon Managed Auth (Better Auth) on the existing Neon production branch. The application uses email/password authentication. Neon Auth stores identity and sessions in its managed neon_auth schema; Informy's public.app_users table remains the intended application profile and role mapping.

## Signup policy
- Public self-registration is disabled.
- Student case-study submissions are intended to be available without an account. The submission API must validate consent and keep every submission pending moderation.
- Admin and editor accounts must be created through an owner-controlled invitation/bootstrap process. Do not expose a public sign-up form.
- Email verification is required. Password reset must revoke existing sessions.
- Do not create shared/default passwords, put credentials in source control, or send passwords in ordinary email/chat. Each invited person must set their own password through a secure one-time flow.

## Application authorization
- A valid authentication session is not sufficient by itself to access the admin area.
- PR #9 adds a server-side /admin layout check that requires an authenticated user and an admin, editor, or moderator role in the Better Auth session.
- The intended long-term authorization source is public.app_users.auth_subject plus an active profile and explicit application role. This database mapping is not implemented yet.
- Only admin may invite/manage staff and change roles.
- editor may create and edit draft news/guides and translations.
- moderator may review submissions and approve content only after consent and anonymisation checks.
- Never trust a role, user ID, or consent flag sent by the browser. Enforce all permissions in every server handler/action, not only in page layouts.

## Configuration
- NEON_AUTH_BASE_URL: Managed Auth base URL for the selected Neon branch.
- NEON_AUTH_COOKIE_SECRET: a unique 32+ character secret generated for the application host; store only in the host's secret manager.
- Never commit a database connection string, cookie secret, provider secret, or user password.
- Add the final application origin to Neon Auth trusted origins before production login. Keep localhost only for local development.
- The current Neon shared SMTP is for development/testing only. Configure a project-owned SMTP sender before production launch.

## Current provisioning status (2026-12-29)
- Neon Managed Auth (Better Auth) has been provisioned on the Neon production branch.
- Email/password authentication is enabled.
- Public sign-up is disabled; email verification is required; password resets revoke sessions.
- Auth email branding is set to Informy.
- No staff user has been created yet. A secure initial owner bootstrap / invitation and password setup flow is still outstanding.
- PR #9 adds the application sign-in UI, server auth proxy, and admin layout role check. It is not yet merged or end-to-end tested.

## Before launch
1. Implement and test sign-in, sign-out, session restoration, password reset, and protected server routes.
2. Implement a secure owner-only invitation/bootstrap path and assign roles server-side.
3. Connect the app_users profile mapping and check active state for every staff request.
4. Test that anonymous users can submit case studies without accessing staff routes.
5. Test that unverified, inactive, and non-staff accounts cannot access admin operations.
6. Configure production SMTP and trusted app origin.
7. Review privacy, retention, backups, and access controls before accepting real student information.
