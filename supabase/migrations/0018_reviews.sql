-- ─────────────────────────────────────────────────────────────
-- Reviews: unify patient testimonials + curated Google reviews.
--   testimonials gains:
--     • source      'patient' | 'google'
--     • rating      1..5 (nullable — text-only quotes may omit it)
--     • review_date optional display date
--     • avatar_url  optional reviewer photo
--     • featured    show on the homepage reviews section
--
--   site_settings: a small key→jsonb store. Seeds 'google_reviews' with
--   the manually-maintained aggregate (rating, count, profile url) shown
--   in the homepage summary badge.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

alter table public.testimonials
  add column if not exists source      text not null default 'patient',
  add column if not exists rating      int,
  add column if not exists review_date text,
  add column if not exists avatar_url  text,
  add column if not exists featured    boolean not null default false;

alter table public.testimonials drop constraint if exists testimonials_source_check;
alter table public.testimonials add constraint testimonials_source_check
  check (source in ('patient', 'google'));

alter table public.testimonials drop constraint if exists testimonials_rating_check;
alter table public.testimonials add constraint testimonials_rating_check
  check (rating is null or (rating between 1 and 5));

create index if not exists testimonials_featured_idx
  on public.testimonials (featured) where featured = true;

-- Keep the homepage populated: existing published testimonials become featured.
update public.testimonials set featured = true where published = true and featured = false;

-- ─── site_settings (key → jsonb) ───────────────────────────────
create table if not exists public.site_settings (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

alter table public.site_settings enable row level security;
drop policy if exists "site_settings public read" on public.site_settings;
drop policy if exists "site_settings admin all"   on public.site_settings;
create policy "site_settings public read" on public.site_settings
  for select to anon using (true);
create policy "site_settings admin all" on public.site_settings
  for all to authenticated using (true) with check (true);

insert into public.site_settings (key, value) values
  ('google_reviews',
   '{"rating": 5.0, "count": 0, "url": "https://maps.app.goo.gl/5wLHvdu7EMMRmrEaA"}'::jsonb)
on conflict (key) do nothing;
