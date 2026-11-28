-- Allergy Guard — Phase 3 Cloud Database Schema (Supabase / PostgreSQL)
-- Paste this entire script into the Supabase SQL Editor and click "Run".

-- 1. User Profiles & Allergy Preferences
create table if not exists public.user_profiles (
  id text primary key,
  name text not null default 'User',
  name_ar text default 'مستخدم',
  email text default '',
  is_guest boolean not null default false,
  allergens text[] not null default '{}',
  severity text not null default 'Moderate',
  high_contrast boolean not null default false,
  lang text not null default 'en',
  updated_at timestamptz not null default now()
);

-- 2. Scan History (Barcode Checks & Menu Risk Reports)
create table if not exists public.scan_history (
  id text primary key,
  profile_id text not null default 'anonymous',
  kind text not null check (kind in ('barcode', 'menu')),
  barcode text,
  menu_id text,
  title text not null,
  title_ar text,
  status text not null check (status in ('safe', 'not_safe', 'menu_check')),
  flagged text[] not null default '{}',
  summary text,
  summary_ar text,
  display_time text,
  created_at timestamptz not null default now()
);

-- 3. Real-Time Adaptive UX Friction Logs
create table if not exists public.friction_logs (
  id text primary key,
  profile_id text not null default 'anonymous',
  event_type text not null,
  screen text not null,
  detail text not null,
  hci_principle text not null,
  adaptation text not null,
  display_time text,
  created_at timestamptz not null default now()
);

-- Helpful indexes for fast retrieval
create index if not exists idx_scan_history_profile_created
  on public.scan_history (profile_id, created_at desc);

create index if not exists idx_friction_logs_profile_created
  on public.friction_logs (profile_id, created_at desc);

-- Grant Data API table-level access to anon and authenticated roles (required alongside RLS)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.user_profiles to anon, authenticated;
grant select, insert, update, delete on public.scan_history to anon, authenticated;
grant select, insert, update, delete on public.friction_logs to anon, authenticated;

-- Enable Row Level Security (RLS) with open demo policies for anonymous client prototype evaluation
-- Note: For production multi-user auth, replace with auth.uid() checks.
alter table public.user_profiles enable row level security;
alter table public.scan_history enable row level security;
alter table public.friction_logs enable row level security;

drop policy if exists "Allow anon read/write user_profiles" on public.user_profiles;
create policy "Allow anon read/write user_profiles"
  on public.user_profiles for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Allow anon read/write scan_history" on public.scan_history;
create policy "Allow anon read/write scan_history"
  on public.scan_history for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Allow anon read/write friction_logs" on public.friction_logs;
create policy "Allow anon read/write friction_logs"
  on public.friction_logs for all
  to anon, authenticated
  using (true)
  with check (true);
