-- ─────────────────────────────────────────────────────────────
-- Featured services:
--   • services.featured — when true, the service is highlighted on the
--     homepage Clinical Services section. Unfeatured services still
--     appear on the /services page and their dedicated detail page.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

alter table public.services
  add column if not exists featured boolean not null default false;

create index if not exists services_featured_idx
  on public.services (featured) where featured = true;
