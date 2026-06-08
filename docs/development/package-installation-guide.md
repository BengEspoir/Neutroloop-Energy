# Package Installation Guide

This repository uses pnpm workspaces and Turborepo. Use this guide before asking an AI coding agent or teammate to run, build, or extend the project.

## Prerequisites

- Node.js 20 or newer
- pnpm 9 or newer
- Git

Check installed versions:

```bash
node --version
pnpm --version
git --version
```

If pnpm is not installed, enable it through Corepack:

```bash
corepack enable
corepack prepare pnpm@9.15.0 --activate
```

## Install All Workspace Packages

From the repository root:

```bash
pnpm install
```

This installs dependencies for:

- `apps/web`: Next.js frontend
- `apps/api`: NestJS backend
- `packages/shared`: shared TypeScript package

## Environment Files

Create local env files from the committed examples:

```bash
cp .env.example .env
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

On PowerShell:

```powershell
Copy-Item .env.example .env
Copy-Item apps/web/.env.example apps/web/.env.local
Copy-Item apps/api/.env.example apps/api/.env
```

Do not commit real secrets.

## Run The Project

Start both workspaces through Turbo:

```bash
pnpm dev
```

Start only the frontend:

```bash
pnpm dev:web
```

Start only the backend:

```bash
pnpm dev:api
```

## Quality Checks

Run these before opening a pull request:

```bash
pnpm format:check
pnpm lint
pnpm build
```

## Notes For AI Coding Agents

- Install dependencies before running framework commands.
- Do not add business logic during scaffold-only tasks.
- Do not connect Supabase, Mapbox, payments, queues, or realtime until those tasks are explicitly requested.
- Use the exported design references in `docs/design` before implementing UI pages.
- Preserve the existing `LICENSE`.
