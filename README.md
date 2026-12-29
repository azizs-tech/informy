# Informy

Informy is a multilingual information platform being built to help foreign students in Russia understand residence-permit pathways, including РВПО and ВНЖ, and find practical, reviewed information.

The platform is planned to support **English, Persian, Russian, and Arabic**. It will distinguish official requirements from personal student experiences. Student case studies are intended to be searchable after administrator review; no example cases are fabricated in this repository.

## Current status
The project currently includes a responsive landing page, public Latest News and student case-study page skeletons, and visual editorial workflow previews. Content is not yet stored in a database. Admin previews are not protected and cannot publish or save content. Case submissions are not active. Authentication, persistent content management, legal guidance, and deployment are not yet connected.

## Content areas

- **Latest News:** public news feed and article pages. Editors will be able to add sourced announcements after the content-management system is implemented.
- **Student case studies:** public reviewed experiences, with a submission flow planned. Consent and anonymization are required before publication.
- **Editorial preview:** `/admin/news` and `/admin/cases` show the intended workflows only; they are not secure admin tools yet.

## Requirements
- Node.js 22+
- npm
- Docker (optional, for container builds)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Docker

```bash
docker build -t informy .
docker run --rm -p 3000:3000 informy
```

## Environment
Copy `.env.example` to `.env.local` when needed. Do not commit real credentials. The initial landing page requires no environment variables.

## Product principles
- Explain legal and administrative terms in clear language.
- Show official sources and the date information was checked.
- Keep official guidance separate from student experiences.
- Require administrator review before case studies or translations are published.
- Protect student privacy and never request unnecessary identity documents.

See [AGENT.md](./AGENT.md) for architecture, workflow, and backlog.
