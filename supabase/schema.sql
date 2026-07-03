-- =============================================================================
-- Personal Magazine — Supabase schema
-- Run this in the Supabase SQL Editor (Dashboard -> SQL Editor -> New query).
-- =============================================================================

create extension if not exists pgcrypto;

-- --- Admin allowlist --------------------------------------------------------
-- Only emails in this table may create/edit posts and travel entries.
-- After running this file, insert your own email:
--   insert into admins (email) values ('you@example.com');
create table if not exists admins (
  email text primary key
);

-- --- Journal posts ----------------------------------------------------------
create table if not exists posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  title        text not null,
  excerpt      text,
  content      text not null default '',
  cover_url    text,
  status       text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  view_count   integer not null default 0
);

create index if not exists posts_status_published_idx
  on posts (status, published_at desc);

-- --- Travel entries (Instagram / YouTube embeds) ----------------------------
create table if not exists travel_entries (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  caption    text,
  location   text,
  embed_url  text not null,
  taken_at   date,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- --- Helpers ----------------------------------------------------------------
create or replace function is_admin()
  returns boolean
  language sql
  stable
  security definer
  set search_path = public
as $$
  select exists (
    select 1 from admins where email = (auth.jwt() ->> 'email')
  );
$$;

create or replace function set_updated_at()
  returns trigger
  language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_set_updated_at on posts;
create trigger posts_set_updated_at
  before update on posts
  for each row execute function set_updated_at();

-- Atomically bump a published post's view counter. Callable by anonymous
-- visitors; runs as definer so it can update despite RLS.
create or replace function increment_view(post_slug text)
  returns void
  language sql
  security definer
  set search_path = public
as $$
  update posts
     set view_count = view_count + 1
   where slug = post_slug and status = 'published';
$$;

grant execute on function increment_view(text) to anon, authenticated;

-- --- Row Level Security ------------------------------------------------------
alter table posts          enable row level security;
alter table travel_entries enable row level security;
alter table admins         enable row level security;

-- Posts: public reads published; admin reads/writes everything.
drop policy if exists "posts public read" on posts;
create policy "posts public read" on posts
  for select using (status = 'published' or is_admin());

drop policy if exists "posts admin insert" on posts;
create policy "posts admin insert" on posts
  for insert with check (is_admin());

drop policy if exists "posts admin update" on posts;
create policy "posts admin update" on posts
  for update using (is_admin()) with check (is_admin());

drop policy if exists "posts admin delete" on posts;
create policy "posts admin delete" on posts
  for delete using (is_admin());

-- Travel: public reads all; admin writes.
drop policy if exists "travel public read" on travel_entries;
create policy "travel public read" on travel_entries
  for select using (true);

drop policy if exists "travel admin insert" on travel_entries;
create policy "travel admin insert" on travel_entries
  for insert with check (is_admin());

drop policy if exists "travel admin update" on travel_entries;
create policy "travel admin update" on travel_entries
  for update using (is_admin()) with check (is_admin());

drop policy if exists "travel admin delete" on travel_entries;
create policy "travel admin delete" on travel_entries
  for delete using (is_admin());

-- Admins: only admins may read the list.
drop policy if exists "admins admin read" on admins;
create policy "admins admin read" on admins
  for select using (is_admin());

-- =============================================================================
-- Storage bucket for journal cover images (run once):
--   insert into storage.buckets (id, name, public)
--   values ('covers', 'covers', true)
--   on conflict (id) do nothing;
--
-- Allow admins to upload, everyone to read:
--   create policy "covers public read" on storage.objects
--     for select using (bucket_id = 'covers');
--   create policy "covers admin write" on storage.objects
--     for insert with check (bucket_id = 'covers' and is_admin());
-- =============================================================================
