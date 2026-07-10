-- ─────────────────────────────────────────────────────────────
-- Featured articles:
--   • articles.featured — when true, the article is highlighted in the
--     homepage "Latest Articles" section. Unfeatured articles still
--     appear on the /research listing and their dedicated article page.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

alter table public.articles
  add column if not exists featured boolean not null default false;

create index if not exists articles_featured_idx
  on public.articles (featured) where featured = true;
