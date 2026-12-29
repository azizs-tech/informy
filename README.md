# Informy

Informy is a multilingual information platform being built to help foreign students in Russia understand residence-permit pathways, including РВПО and ВНЖ, and find practical, reviewed information.

The platform is planned to support **English, Persian, Russian, and Arabic**. It will distinguish official requirements from personal student experiences. Student case studies are intended to be searchable after administrator review; no example cases are fabricated in this repository.

## Current status
The repository is at its foundation stage. The current web app is an initial responsive landing page, not a complete immigration guidance service. Database, authentication, content management, case-study submission, and deployment are not yet connected.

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
