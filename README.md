# NeutroLoop Energy

NeutroLoop Energy is a circular clean-energy platform concept for transforming local waste into refined gas through waste collection, processing, gas stations, and direct-to-door delivery.

## Current Status

This repository is scaffold-only. It contains workspace structure, placeholder files, shared configuration, styling tokens, and developer documentation. It does not contain business logic, authentication logic, API integrations, Supabase calls, payment logic, Mapbox logic, or finished UI pages.

## Architecture

- Frontend: Next.js App Router in `apps/web`
- Backend: NestJS API in `apps/api`
- Database later: Supabase PostgreSQL
- Auth later: Supabase Auth
- Storage later: Supabase Storage
- Realtime later: Supabase Realtime or WebSockets
- Maps later: Mapbox
- Jobs later: Redis and BullMQ
- Payments later: Stripe or local mobile money integration

## Folder Structure

```text
apps/
  web/      Next.js frontend scaffold
  api/      NestJS backend scaffold
packages/
  shared/   Shared TypeScript types, constants, and utilities
docs/       Architecture, design, and development notes
supabase/   Future migrations and seed files
```

## Setup

See `docs/development/package-installation-guide.md` for the full package installation guide for developers and AI coding agents.

```bash
pnpm install
```

Copy environment examples before local development:

```bash
cp .env.example .env
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

## Development Commands

```bash
pnpm dev
pnpm dev:web
pnpm dev:api
pnpm build
pnpm lint
pnpm format:check
```

## Design References

Exported UI references are stored in `docs/design`.

- Public page exports: `docs/design/pubilc-pages-ui-export-designs`
- Dashboard/admin page exports: `docs/design/dashboard-ui-export-designs`

Each exported page folder can include a `.png` view and a hard-coded `code.html` file that describes the design structure. Use these files as visual and layout references before implementing UI pages.

## Team Ownership

Public pages are owned by the Frontend Public UI Developer:

- Home
- About
- How It Works
- Services
- Household Pickup
- Gas Delivery
- Partners
- Impact
- Contact

Auth, dashboards, backend functionality, and core system logic are owned by the Auth/Dashboard/Backend Developer:

- Login
- Register
- Forgot Password
- Household Dashboard
- Partner Dashboard
- Driver Dashboard
- Station Manager Dashboard
- Admin Dashboard
- Super Admin Dashboard

## Git Workflow

- Keep `main` stable.
- Create feature branches for all work.
- Use `feature/public-` for public UI work.
- Use `feature/system-` for auth, dashboard, backend, and core system work.
- Do not push directly to `main`.
- Open pull requests and test before merging.
- Avoid editing files outside the assigned ownership area unless agreed.
