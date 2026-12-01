-- Run this in the Supabase SQL Editor (safe to re-run).

create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  name text not null check (char_length(trim(name)) between 2 and 80),
  email text not null,
  phone text not null check (char_length(trim(phone)) between 8 and 24),
  pass_interest text not null default 'both'
    check (pass_interest in ('day1', 'day2', 'both')),
  created_at timestamptz not null default now()
);

alter table public.waitlist
  add column if not exists pass_interest text not null default 'both';

create unique index if not exists waitlist_email_unique
  on public.waitlist (lower(email));

alter table public.waitlist enable row level security;

-- Publishable / anon clients need both GRANT + RLS policy.
grant usage on schema public to anon, authenticated, service_role;
grant insert on table public.waitlist to anon, authenticated, service_role;
grant select on table public.waitlist to service_role;

drop policy if exists "Anyone can join waitlist" on public.waitlist;
create policy "Anyone can join waitlist"
  on public.waitlist
  for insert
  to public
  with check (true);

drop policy if exists "No public waitlist reads" on public.waitlist;
create policy "No public waitlist reads"
  on public.waitlist
  for select
  to anon, authenticated
  using (false);
