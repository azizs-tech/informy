# Database foundation

Informy uses PostgreSQL (Neon) with SQL migrations stored in `database/migrations`.

## T-06 schema

Migration `0001_content_foundation.sql` creates:

- `app_users`: application profile and role mapping. `auth_subject` is reserved for a future authentication provider; this migration does not create login or sessions.
- `news_articles` and `news_translations`: article metadata, lifecycle, and en/fa/ru/ar content.
- `case_studies` and `case_study_translations`: student experience content. Publishing is constrained by consent and anonymisation.
- `case_submissions` and `case_submission_translations`: intake and moderation workflow metadata.
- `migration_guides` and `guide_translations`: guide metadata and localized section data.
- `information_sources` and three content/source join tables: source provenance, legal references, jurisdiction, and verification dates.
- `content_audit_log`: editorial action history.

All content starts unpublished. No user accounts, student narratives, legal notes, or personal data are seeded.

## Migration safety

1. Keep the SQL migration as the version-controlled source of truth.
2. Test it on an isolated Neon branch before applying it to the shared branch.
3. Use a direct (non-pooled) database connection for migration tooling.
4. Do not store production credentials in Git. Configure `DATABASE_URL` only in the hosting provider's secret environment.
5. The migration does not configure authentication, authorization policies, or application data access. Those are follow-up tasks; admin routes must remain inaccessible for writes until server-side authorization exists.
6. Before accepting real student submissions, complete privacy, retention, access-control, and data-location review. Do not collect passport scans or unnecessary identity details.

## Initial role model

The schema reserves `student`, `editor`, `moderator`, and `admin` roles. These values are data-model labels, not an implemented security boundary. Enforce roles in trusted server-side code after authentication is integrated.

## Publication safeguards

A case study cannot be marked `published` unless consent and anonymisation are recorded. A submission cannot be marked `approved` unless publication consent and an anonymisation timestamp exist. Translation review is tracked separately for each language. These database checks supplement, but do not replace, editorial review.
