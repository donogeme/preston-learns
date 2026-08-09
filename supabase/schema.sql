-- Story Maker backend for Preston Learns
-- Run this once in your Supabase project: Dashboard → SQL Editor → New query → paste → Run.
--
-- It creates one small table that holds the shared story library, and opens it
-- up to the project's anon (public) API key. In this setup the anon key itself
-- is the shared "family secret": it lives only in each device's ⚙️ Setup panel
-- and is NOT committed to this repository, so only devices you set up can read
-- or write Preston's stories.
--
-- If you ever want stronger protection, turn on Supabase Auth and change the
-- policies below to check auth.uid(). For a small family library, anon access
-- gated by the un-published key is usually plenty.

create table if not exists public.stories (
  id          text primary key,
  data        jsonb not null,          -- the whole story object (title, pages, etc.)
  created_at  timestamptz not null default now()
);

-- Newest first, cheaply.
create index if not exists stories_created_at_idx
  on public.stories (created_at desc);

-- Row Level Security: on, with explicit anon policies.
alter table public.stories enable row level security;

drop policy if exists "stories_select_anon" on public.stories;
drop policy if exists "stories_insert_anon" on public.stories;
drop policy if exists "stories_delete_anon" on public.stories;

create policy "stories_select_anon"
  on public.stories for select
  to anon
  using (true);

create policy "stories_insert_anon"
  on public.stories for insert
  to anon
  with check (true);

create policy "stories_delete_anon"
  on public.stories for delete
  to anon
  using (true);
