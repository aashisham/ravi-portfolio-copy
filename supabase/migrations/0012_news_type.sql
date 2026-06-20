-- ─────────────────────────────────────────────────────────────
-- Distinguish external "news" from external "articles".
--   articles.type now allows:
--     • blog     — owned content, on-site
--     • research — external paper (link out)
--     • article  — external article (link out)
--     • news     — external news/press (link out)
--   'article' and 'news' behave identically (both link out); the split
--   only drives the badge shown on the card.
--
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

alter table public.articles
  drop constraint if exists articles_type_check;

alter table public.articles
  add constraint articles_type_check
  check (type in ('blog', 'article', 'news', 'research'));
