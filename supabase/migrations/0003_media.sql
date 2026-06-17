-- ─────────────────────────────────────────────────────────────
-- Media revamp:
--   • Re-establish Storage RLS policies (fixes "new row violates
--     row-level security policy" on image upload).
--   • videos table (backend-managed YouTube links).
--   • event_photos.featured flag (to feature photos on the homepage).
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

-- ═══ STORAGE: ensure the bucket + policies exist ═══════════════
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do update set public = true;

-- Drop any prior versions so this migration is idempotent, then recreate.
drop policy if exists "images public read"  on storage.objects;
drop policy if exists "images auth insert"  on storage.objects;
drop policy if exists "images auth update"  on storage.objects;
drop policy if exists "images auth delete"  on storage.objects;

create policy "images public read" on storage.objects
  for select to anon, authenticated using (bucket_id = 'images');
create policy "images auth insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'images');
create policy "images auth update" on storage.objects
  for update to authenticated using (bucket_id = 'images') with check (bucket_id = 'images');
create policy "images auth delete" on storage.objects
  for delete to authenticated using (bucket_id = 'images');

-- ═══ VIDEOS ═══════════════════════════════════════════════════
create table if not exists public.videos (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  youtube_id  text not null,          -- the 11-char id, e.g. dQw4w9WgXcQ
  description text,
  featured    boolean not null default false,
  sort_order  int  not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

drop trigger if exists videos_set_updated_at on public.videos;
create trigger videos_set_updated_at
  before update on public.videos
  for each row execute function public.set_updated_at();

alter table public.videos enable row level security;

drop policy if exists "videos public read" on public.videos;
drop policy if exists "videos admin all"   on public.videos;
create policy "videos public read" on public.videos
  for select to anon using (published = true);
create policy "videos admin all" on public.videos
  for all to authenticated using (true) with check (true);

-- ═══ EVENT PHOTOS: featured flag ══════════════════════════════
alter table public.event_photos
  add column if not exists featured boolean not null default false;

create index if not exists event_photos_featured_idx
  on public.event_photos (featured) where featured = true;
