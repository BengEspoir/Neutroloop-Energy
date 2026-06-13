# Environment Setup

Use `docs/development/package-installation-guide.md` for the full installation workflow.
Use `docs/development/env-files-guide.md` for exact environment file copy commands and placeholder guidance.

Create local environment files from the examples:

```bash
cp .env.example .env
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

Do not commit real secrets.
