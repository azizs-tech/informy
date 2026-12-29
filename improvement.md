# Improvement backlog

## Completed
- T-01 — Project foundation, CI, Docker, and documentation.
- T-02 — News and student case-study content hub skeleton.
- T-03 — Introductory migration guides and legal-source metadata.
- T-04 — Multilingual interface foundation and RTL support.
- T-06 — PostgreSQL content schema; PR #8 merged and all 14 tables verified on Neon.

## In progress
- T-05 — Complete translation coverage and translation review workflow. PR #7 has a green quality check but currently conflicts with main after PR #8.
- T-07 — Secure authentication, role-based moderation, persistent content management, and search.

## Open findings
- Application code does not yet connect to the Neon schema.
- Authentication and server-side authorization are not implemented; admin preview routes must remain non-operational until protected.
- The current schema needs an application-level migration runner and operational backup/restore guidance before production launch.
- Search, persistent submission, and moderation workflows are not implemented.
- Case-study publication requires consent and anonymisation; the supplied personal narratives must not be added to the public repository without privacy review.
- Legal content and translations require current primary-source and qualified editorial review.
- Render deployment and production environment configuration remain pending.
