-- ─────────────────────────────────────────────────────────────
-- CMS + CRM expansion:
--   • testimonials, mood_options  (homepage content → DB)
--   • program_events              (show event galleries on programs)
--   • article_tools, article_services (CTAs at the bottom of articles)
--   • CRM fields on contact_submissions & assessment_results
--     (status workflow + remarks + follow-up date)
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

-- ═══ TESTIMONIALS ═════════════════════════════════════════════
create table if not exists public.testimonials (
  id          uuid primary key default gen_random_uuid(),
  quote       text not null,
  author      text not null,
  location    text,
  sort_order  int  not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
drop trigger if exists testimonials_set_updated_at on public.testimonials;
create trigger testimonials_set_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

-- ═══ MOOD OPTIONS (homepage "How are you feeling today?") ═════
create table if not exists public.mood_options (
  id          uuid primary key default gen_random_uuid(),
  emoji       text not null,
  label       text not null,
  response    text not null,
  sort_order  int  not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
drop trigger if exists mood_options_set_updated_at on public.mood_options;
create trigger mood_options_set_updated_at
  before update on public.mood_options
  for each row execute function public.set_updated_at();

-- ═══ RELATION TABLES ══════════════════════════════════════════
create table if not exists public.program_events (
  program_id uuid not null references public.programs(id) on delete cascade,
  event_id   uuid not null references public.events(id)   on delete cascade,
  primary key (program_id, event_id)
);
create table if not exists public.article_tools (
  article_id uuid not null references public.articles(id) on delete cascade,
  tool_id    uuid not null references public.tools(id)    on delete cascade,
  primary key (article_id, tool_id)
);
create table if not exists public.article_services (
  article_id uuid not null references public.articles(id)  on delete cascade,
  service_id uuid not null references public.services(id)  on delete cascade,
  primary key (article_id, service_id)
);

-- ═══ CRM FIELDS ═══════════════════════════════════════════════
-- status workflow used by both leads tables.
do $$ begin
  alter table public.contact_submissions
    add column if not exists status text not null default 'new',
    add column if not exists remarks text,
    add column if not exists follow_up_date date;
  alter table public.assessment_results
    add column if not exists status text not null default 'new',
    add column if not exists remarks text;
end $$;

-- Constrain status to the supported workflow values.
alter table public.contact_submissions drop constraint if exists contact_status_check;
alter table public.contact_submissions add constraint contact_status_check
  check (status in ('new','need_follow_up','followed_up','closed'));
alter table public.assessment_results drop constraint if exists assessment_status_check;
alter table public.assessment_results add constraint assessment_status_check
  check (status in ('new','need_follow_up','followed_up','closed'));

-- ═══ RLS ══════════════════════════════════════════════════════
alter table public.testimonials      enable row level security;
alter table public.mood_options      enable row level security;
alter table public.program_events    enable row level security;
alter table public.article_tools     enable row level security;
alter table public.article_services  enable row level security;

-- testimonials
drop policy if exists "testimonials public read" on public.testimonials;
drop policy if exists "testimonials admin all"   on public.testimonials;
create policy "testimonials public read" on public.testimonials
  for select to anon using (published = true);
create policy "testimonials admin all" on public.testimonials
  for all to authenticated using (true) with check (true);

-- mood_options
drop policy if exists "mood public read" on public.mood_options;
drop policy if exists "mood admin all"   on public.mood_options;
create policy "mood public read" on public.mood_options
  for select to anon using (published = true);
create policy "mood admin all" on public.mood_options
  for all to authenticated using (true) with check (true);

-- join tables (public read, admin write)
drop policy if exists "program_events public read" on public.program_events;
drop policy if exists "program_events admin all"   on public.program_events;
create policy "program_events public read" on public.program_events
  for select to anon using (true);
create policy "program_events admin all" on public.program_events
  for all to authenticated using (true) with check (true);

drop policy if exists "article_tools public read" on public.article_tools;
drop policy if exists "article_tools admin all"   on public.article_tools;
create policy "article_tools public read" on public.article_tools
  for select to anon using (true);
create policy "article_tools admin all" on public.article_tools
  for all to authenticated using (true) with check (true);

drop policy if exists "article_services public read" on public.article_services;
drop policy if exists "article_services admin all"   on public.article_services;
create policy "article_services public read" on public.article_services
  for select to anon using (true);
create policy "article_services admin all" on public.article_services
  for all to authenticated using (true) with check (true);

-- ═══ SEED homepage content (from the old hardcoded values) ════
insert into public.testimonials (quote, author, location, sort_order, published) values
  ('Dr. Timasina provided me with compassionate and effective care that has changed my life for the better. His understanding of my condition was truly remarkable.', 'Patient', 'Pokhara', 1, true),
  ('After years of struggling with anxiety, Dr. Ravi helped me find the right combination of therapy and medication. I finally feel like myself again.', 'Anonymous Patient', null, 2, true),
  ('The level of care and personal attention I received was outstanding. Dr. Timasina truly listens and creates a safe space for healing.', 'Patient', 'Kathmandu', 3, true)
on conflict do nothing;

insert into public.mood_options (emoji, label, response, sort_order, published) values
  ('😢', 'Sad',     'It''s okay to feel this way. You''re not alone — we''re here to help.', 1, true),
  ('😟', 'Down',    'We hear you. Taking the first step matters, and you''ve already done that.', 2, true),
  ('😐', 'Neutral', 'Every day is a new start. Let''s make today a little brighter together.', 3, true),
  ('🙂', 'Good',    'That''s wonderful! Let''s keep that positive energy going.', 4, true),
  ('😄', 'Great',   'Amazing! Your happiness inspires us. Keep shining!', 5, true)
on conflict do nothing;
