-- ─────────────────────────────────────────────────────────────
-- Downloadable resources (PDFs, photos, charts, documents).
--   Each resource is either:
--     • source = 'upload' → a file in the public 'files' Storage bucket
--                           (url = its public URL)
--     • source = 'link'   → an external URL (Drive, etc.; url = that link)
--   `category` drives the icon/grouping on the site.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

create table if not exists public.resources (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text,
  category    text not null default 'document',  -- pdf | image | chart | document | other
  source      text not null default 'upload' check (source in ('upload', 'link')),
  url         text not null,
  file_name   text,
  sort_order  int  not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

drop trigger if exists resources_set_updated_at on public.resources;
create trigger resources_set_updated_at
  before update on public.resources
  for each row execute function public.set_updated_at();

create index if not exists resources_sort_idx on public.resources (sort_order);

-- ─── RLS: anon reads published; authenticated does everything ───
alter table public.resources enable row level security;

drop policy if exists "resources public read" on public.resources;
drop policy if exists "resources admin all"   on public.resources;
create policy "resources public read" on public.resources
  for select to anon using (published = true);
create policy "resources admin all" on public.resources
  for all to authenticated using (true) with check (true);

-- ─── STORAGE: public 'files' bucket for uploaded resources ─────
insert into storage.buckets (id, name, public)
values ('files', 'files', true)
on conflict (id) do update set public = true;

drop policy if exists "files public read"  on storage.objects;
drop policy if exists "files auth insert"  on storage.objects;
drop policy if exists "files auth update"  on storage.objects;
drop policy if exists "files auth delete"  on storage.objects;

create policy "files public read" on storage.objects
  for select to anon, authenticated using (bucket_id = 'files');
create policy "files auth insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'files');
create policy "files auth update" on storage.objects
  for update to authenticated using (bucket_id = 'files') with check (bucket_id = 'files');
create policy "files auth delete" on storage.objects
  for delete to authenticated using (bucket_id = 'files');
