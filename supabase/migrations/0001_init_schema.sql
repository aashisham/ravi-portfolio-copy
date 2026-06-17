-- ─────────────────────────────────────────────────────────────
-- Ravi Portfolio — initial backend schema
-- Run in Supabase Studio → SQL Editor, or via `supabase db push`.
--
-- Covers: services, programs (About sub-pages), articles, tools,
-- events + photos, contact submissions, assessment results,
-- and the service↔article / service↔tool relations.
--
-- Security model: any AUTHENTICATED user is an admin (public
-- sign-ups are disabled in Auth settings → only invited editors
-- exist). Anonymous visitors get read access to PUBLISHED content
-- only, and may INSERT contact submissions. Assessment results are
-- written exclusively by the send-assessment-result Edge Function
-- (service role), never by the browser.
-- ─────────────────────────────────────────────────────────────

-- Auto-update updated_at on row changes
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ─── SERVICES ──────────────────────────────────────────────────
create table public.services (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  summary     text,
  body        text,                       -- rich-text HTML
  hero_image  text,
  icon        text,                       -- lucide icon name (optional)
  sort_order  int  not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- ─── PROGRAMS (About sub-pages: schools, corporate, public talks) ─
create table public.programs (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  summary     text,
  body        text,                       -- rich-text HTML
  image       text,
  sort_order  int  not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger programs_set_updated_at
  before update on public.programs
  for each row execute function public.set_updated_at();

-- ─── ARTICLES (and research papers) ────────────────────────────
create table public.articles (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  title         text not null,
  body          text,                     -- rich-text HTML (type='article')
  image         text,
  description   text,
  source        text,
  date          text,                     -- display string e.g. "2019"
  type          text not null default 'article'
                  check (type in ('article','research')),
  original_url  text,                     -- external link (type='research')
  tags          text[] not null default '{}',
  published     boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger articles_set_updated_at
  before update on public.articles
  for each row execute function public.set_updated_at();
create index articles_tags_idx on public.articles using gin (tags);

-- ─── TOOLS (assessments / self-help) ───────────────────────────
create table public.tools (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  description text,
  route       text,                       -- in-app path e.g. /selfhelp
  tags        text[] not null default '{}',
  sort_order  int  not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger tools_set_updated_at
  before update on public.tools
  for each row execute function public.set_updated_at();
create index tools_tags_idx on public.tools using gin (tags);

-- ─── EVENTS + PHOTOS ───────────────────────────────────────────
create table public.events (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  event_date  date,
  description text,
  sort_order  int  not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now()
);

create table public.event_photos (
  id          uuid primary key default gen_random_uuid(),
  event_id    uuid not null references public.events(id) on delete cascade,
  image_url   text not null,
  caption     text,
  sort_order  int  not null default 0
);
create index event_photos_event_idx on public.event_photos (event_id);

-- ─── CONTACT SUBMISSIONS ───────────────────────────────────────
create table public.contact_submissions (
  id          uuid primary key default gen_random_uuid(),
  name        text,
  email       text,
  phone       text,
  subject     text,
  message     text,
  read        boolean not null default false,
  created_at  timestamptz not null default now()
);

-- ─── ASSESSMENT RESULTS ────────────────────────────────────────
create table public.assessment_results (
  id          uuid primary key default gen_random_uuid(),
  tool_slug   text not null,
  email       text,
  age         int,
  answers     jsonb not null default '{}',
  score       int,
  risk_level  text,
  created_at  timestamptz not null default now()
);

-- ─── RELATIONS ─────────────────────────────────────────────────
create table public.service_articles (
  service_id  uuid not null references public.services(id) on delete cascade,
  article_id  uuid not null references public.articles(id) on delete cascade,
  primary key (service_id, article_id)
);

create table public.service_tools (
  service_id  uuid not null references public.services(id) on delete cascade,
  tool_id     uuid not null references public.tools(id) on delete cascade,
  primary key (service_id, tool_id)
);

-- ═══════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY
-- ═══════════════════════════════════════════════════════════════
alter table public.services            enable row level security;
alter table public.programs            enable row level security;
alter table public.articles            enable row level security;
alter table public.tools               enable row level security;
alter table public.events              enable row level security;
alter table public.event_photos        enable row level security;
alter table public.contact_submissions enable row level security;
alter table public.assessment_results  enable row level security;
alter table public.service_articles    enable row level security;
alter table public.service_tools       enable row level security;

-- Content tables: anon reads PUBLISHED rows; authenticated does everything.
-- (one block per table — Postgres RLS has no table-group syntax)

-- services
create policy "services public read"   on public.services
  for select to anon using (published = true);
create policy "services admin all"      on public.services
  for all to authenticated using (true) with check (true);

-- programs
create policy "programs public read"    on public.programs
  for select to anon using (published = true);
create policy "programs admin all"      on public.programs
  for all to authenticated using (true) with check (true);

-- articles
create policy "articles public read"    on public.articles
  for select to anon using (published = true);
create policy "articles admin all"      on public.articles
  for all to authenticated using (true) with check (true);

-- tools
create policy "tools public read"       on public.tools
  for select to anon using (published = true);
create policy "tools admin all"         on public.tools
  for all to authenticated using (true) with check (true);

-- events
create policy "events public read"      on public.events
  for select to anon using (published = true);
create policy "events admin all"        on public.events
  for all to authenticated using (true) with check (true);

-- event_photos (visible if parent event is published)
create policy "event_photos public read" on public.event_photos
  for select to anon using (
    exists (select 1 from public.events e
            where e.id = event_photos.event_id and e.published = true)
  );
create policy "event_photos admin all"  on public.event_photos
  for all to authenticated using (true) with check (true);

-- service_articles / service_tools (join tables — readable by anyone, writable by admin)
create policy "service_articles public read" on public.service_articles
  for select to anon using (true);
create policy "service_articles admin all"   on public.service_articles
  for all to authenticated using (true) with check (true);
create policy "service_tools public read"    on public.service_tools
  for select to anon using (true);
create policy "service_tools admin all"      on public.service_tools
  for all to authenticated using (true) with check (true);

-- contact_submissions: anyone may INSERT; only admin may read/update.
create policy "contact insert anon"     on public.contact_submissions
  for insert to anon with check (true);
create policy "contact insert auth"     on public.contact_submissions
  for insert to authenticated with check (true);
create policy "contact admin read"      on public.contact_submissions
  for select to authenticated using (true);
create policy "contact admin update"    on public.contact_submissions
  for update to authenticated using (true) with check (true);

-- assessment_results: NO anon access. Inserted by Edge Function (service
-- role bypasses RLS). Admin may read.
create policy "assessment admin read"   on public.assessment_results
  for select to authenticated using (true);

-- ═══════════════════════════════════════════════════════════════
-- STORAGE: public-read "images" bucket, authenticated upload.
-- ═══════════════════════════════════════════════════════════════
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

create policy "images public read"      on storage.objects
  for select to anon using (bucket_id = 'images');
create policy "images auth insert"      on storage.objects
  for insert to authenticated with check (bucket_id = 'images');
create policy "images auth update"      on storage.objects
  for update to authenticated using (bucket_id = 'images');
create policy "images auth delete"      on storage.objects
  for delete to authenticated using (bucket_id = 'images');
