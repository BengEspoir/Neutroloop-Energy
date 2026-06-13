# API Endpoints Plan

The Phase 2 API is implemented as a NestJS service under the global `/api/v1` prefix. Supabase Auth is the source of truth for identity, and protected routes expect `Authorization: Bearer <supabase-access-token>`.

## Public Endpoints

- `GET /api/v1/health`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/forgot-password`

## Protected Endpoints

- `GET /api/v1/auth/me`
- `GET /api/v1/users`
- `GET /api/v1/users/me`
- `PATCH /api/v1/users/me`
- CRUD routes for:
  - `/api/v1/households`
  - `/api/v1/partners`
  - `/api/v1/waste-pickups`
  - `/api/v1/drivers`
  - `/api/v1/processing-plants`
  - `/api/v1/gas-inventory`
  - `/api/v1/gas-orders`
  - `/api/v1/stations`
  - `/api/v1/payments`
  - `/api/v1/rewards`
- Reports:
  - `GET /api/v1/reports/summary`
  - `GET /api/v1/reports/activity`

## Boundaries

- The API does not mint custom JWTs.
- The API does not integrate a payment provider.
- Mapbox is not wired yet.
- Supabase service-role access is server-only.
