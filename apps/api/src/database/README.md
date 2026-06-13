# Database

Supabase integration is implemented through `SupabaseService`.

- `public` client: Supabase anon key, used for auth flows.
- `admin` client: Supabase service-role key, server-side only.

Do not import or expose the service-role key in frontend code.
