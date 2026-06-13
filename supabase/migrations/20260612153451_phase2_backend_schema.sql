create extension if not exists pgcrypto;

create or replace function public.current_app_role()
returns text
language sql
stable
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', 'household');
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select public.current_app_role() in ('admin', 'super_admin');
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  phone text,
  role text not null default 'household'
    check (role in ('household', 'partner', 'driver', 'station_manager', 'admin', 'super_admin')),
  status text not null default 'active'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  address jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.processing_plants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text unique,
  location jsonb not null default '{}'::jsonb,
  capacity_kg_per_day numeric not null default 0,
  status text not null default 'active'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.stations (
  id uuid primary key default gen_random_uuid(),
  manager_id uuid references public.profiles(id) on delete set null,
  name text not null,
  code text unique,
  location jsonb not null default '{}'::jsonb,
  status text not null default 'active'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.households (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  household_name text,
  address jsonb not null default '{}'::jsonb,
  pickup_preferences jsonb not null default '{}'::jsonb,
  status text not null default 'active'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  partner_type text not null default 'business',
  contact_email text,
  address jsonb not null default '{}'::jsonb,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.drivers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  current_station_id uuid references public.stations(id) on delete set null,
  license_number text,
  vehicle_label text,
  status text not null default 'active'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.waste_pickups (
  id uuid primary key default gen_random_uuid(),
  requested_by uuid not null references public.profiles(id) on delete cascade,
  household_id uuid references public.households(id) on delete set null,
  partner_id uuid references public.partners(id) on delete set null,
  assigned_driver_id uuid references public.drivers(id) on delete set null,
  pickup_window timestamptz,
  waste_type text not null default 'organic',
  estimated_weight_kg numeric not null default 0,
  actual_weight_kg numeric,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gas_inventory_items (
  id uuid primary key default gen_random_uuid(),
  station_id uuid references public.stations(id) on delete set null,
  plant_id uuid references public.processing_plants(id) on delete set null,
  product_name text not null,
  cylinder_size_kg numeric not null default 0,
  quantity_available integer not null default 0,
  quantity_reserved integer not null default 0,
  status text not null default 'active'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gas_orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  station_id uuid references public.stations(id) on delete set null,
  inventory_item_id uuid references public.gas_inventory_items(id) on delete set null,
  quantity integer not null default 1,
  delivery_address jsonb not null default '{}'::jsonb,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  gas_order_id uuid references public.gas_orders(id) on delete set null,
  amount numeric not null default 0,
  currency text not null default 'USD',
  provider text not null default 'internal_record',
  provider_reference text,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rewards_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  waste_pickup_id uuid references public.waste_pickups(id) on delete set null,
  gas_order_id uuid references public.gas_orders(id) on delete set null,
  points integer not null default 0,
  reason text not null default 'activity',
  status text not null default 'active'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activity_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  event_type text not null,
  subject_table text,
  subject_id uuid,
  message text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.report_snapshots (
  id uuid primary key default gen_random_uuid(),
  generated_by uuid references public.profiles(id) on delete set null,
  report_type text not null,
  period_start date,
  period_end date,
  metrics jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists profiles_role_idx on public.profiles(role);
create index if not exists households_user_id_idx on public.households(user_id);
create index if not exists partners_owner_id_idx on public.partners(owner_id);
create index if not exists drivers_user_id_idx on public.drivers(user_id);
create index if not exists waste_pickups_requested_by_idx on public.waste_pickups(requested_by);
create index if not exists waste_pickups_status_idx on public.waste_pickups(status);
create index if not exists gas_orders_customer_id_idx on public.gas_orders(customer_id);
create index if not exists gas_orders_status_idx on public.gas_orders(status);
create index if not exists payments_user_id_idx on public.payments(user_id);
create index if not exists rewards_ledger_user_id_idx on public.rewards_ledger(user_id);
create index if not exists activity_events_actor_id_idx on public.activity_events(actor_id);
create index if not exists activity_events_created_at_idx on public.activity_events(created_at desc);

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'profiles',
    'processing_plants',
    'stations',
    'households',
    'partners',
    'drivers',
    'waste_pickups',
    'gas_inventory_items',
    'gas_orders',
    'payments',
    'rewards_ledger'
  ]
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', table_name);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      table_name
    );
  end loop;
end $$;

alter table public.profiles enable row level security;
alter table public.processing_plants enable row level security;
alter table public.stations enable row level security;
alter table public.households enable row level security;
alter table public.partners enable row level security;
alter table public.drivers enable row level security;
alter table public.waste_pickups enable row level security;
alter table public.gas_inventory_items enable row level security;
alter table public.gas_orders enable row level security;
alter table public.payments enable row level security;
alter table public.rewards_ledger enable row level security;
alter table public.activity_events enable row level security;
alter table public.report_snapshots enable row level security;

grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

create policy "profiles select own or admin"
on public.profiles for select to authenticated
using (id = auth.uid() or public.is_admin());

create policy "profiles insert own or admin"
on public.profiles for insert to authenticated
with check (id = auth.uid() or public.is_admin());

create policy "profiles update own or admin"
on public.profiles for update to authenticated
using (id = auth.uid() or public.is_admin())
with check (id = auth.uid() or public.is_admin());

create policy "households own or admin"
on public.households for all to authenticated
using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());

create policy "partners own or admin"
on public.partners for all to authenticated
using (owner_id = auth.uid() or public.is_admin())
with check (owner_id = auth.uid() or public.is_admin());

create policy "drivers own or admin"
on public.drivers for all to authenticated
using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());

create policy "waste pickups own or admin"
on public.waste_pickups for all to authenticated
using (requested_by = auth.uid() or public.is_admin())
with check (requested_by = auth.uid() or public.is_admin());

create policy "gas orders own or admin"
on public.gas_orders for all to authenticated
using (customer_id = auth.uid() or public.is_admin())
with check (customer_id = auth.uid() or public.is_admin());

create policy "payments own or admin"
on public.payments for all to authenticated
using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());

create policy "rewards own or admin"
on public.rewards_ledger for all to authenticated
using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());

create policy "activity own or admin"
on public.activity_events for select to authenticated
using (actor_id = auth.uid() or public.is_admin());

create policy "activity insert authenticated"
on public.activity_events for insert to authenticated
with check (actor_id = auth.uid() or public.is_admin());

create policy "plants read authenticated"
on public.processing_plants for select to authenticated
using (true);

create policy "plants write admin"
on public.processing_plants for all to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "stations read authenticated"
on public.stations for select to authenticated
using (true);

create policy "stations write managers"
on public.stations for all to authenticated
using (public.is_admin() or public.current_app_role() = 'station_manager')
with check (public.is_admin() or public.current_app_role() = 'station_manager');

create policy "inventory read authenticated"
on public.gas_inventory_items for select to authenticated
using (true);

create policy "inventory write managers"
on public.gas_inventory_items for all to authenticated
using (public.is_admin() or public.current_app_role() = 'station_manager')
with check (public.is_admin() or public.current_app_role() = 'station_manager');

create policy "reports admin read"
on public.report_snapshots for select to authenticated
using (public.is_admin());

create policy "reports admin write"
on public.report_snapshots for all to authenticated
using (public.is_admin())
with check (public.is_admin());
