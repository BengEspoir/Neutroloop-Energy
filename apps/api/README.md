# NeutroLoop API

NestJS API for NeutroLoop Energy.

This API exposes Phase 2 Supabase-backed endpoints under `/api/v1`. It validates Supabase access tokens, reads and writes Supabase tables through the server-side service role, and keeps payment processor and Mapbox workflows out of scope for now.

## Commands

```bash
pnpm --filter @neutroloop/api start:dev
pnpm --filter @neutroloop/api build
pnpm --filter @neutroloop/api lint
pnpm --filter @neutroloop/api start:prod
```

See `docs/development/backend-phase2-guide.md` for setup and migration notes.
