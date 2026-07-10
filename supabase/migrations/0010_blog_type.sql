-- ─────────────────────────────────────────────────────────────
-- Blogs (owned content) as a first-class article type.
--   • articles.type now allows 'blog' (own writing, rendered on-site)
--     alongside 'article' (external news) and 'research' (external paper).
--   • author       — byline for blog posts.
--   • published_at — real publish timestamp (sortable; powers BlogPosting
--     JSON-LD datePublished). The legacy `date` text stays for display.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

alter table public.articles
  drop constraint if exists articles_type_check;

alter table public.articles
  add constraint articles_type_check
  check (type in ('blog', 'article', 'research'));

alter table public.articles
  add column if not exists author       text,
  add column if not exists published_at timestamptz;

create index if not exists articles_published_at_idx
  on public.articles (published_at desc);
