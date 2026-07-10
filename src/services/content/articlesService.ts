/**
 * Articles data service — replaces the hardcoded src/data/articles.ts.
 * All reads go through the Supabase client and respect RLS (anon only
 * sees published rows).
 */
import { supabase } from '../../lib/supabaseClient';
import type { Article, ArticleType, Tool, Service } from '../../types/content';

export async function getArticles(type?: ArticleType): Promise<Article[]> {
  let query = supabase
    .from('articles')
    .select('*')
    .eq('published', true)
    .order('date', { ascending: false });

  if (type) query = query.eq('type', type);

  const { data, error } = await query;
  if (error) {
    console.error('[articlesService] getArticles', error);
    return [];
  }
  return (data ?? []) as Article[];
}

/** Featured articles only — for the homepage "Latest Articles" section. */
export async function getFeaturedArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('published', true)
    .eq('featured', true)
    .order('date', { ascending: false });

  if (error) {
    console.error('[articlesService] getFeaturedArticles', error);
    return [];
  }
  return (data ?? []) as Article[];
}

/** External articles + news (both link out), newest first. */
export async function getNewsAndArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('published', true)
    .in('type', ['article', 'news'])
    .order('date', { ascending: false });

  if (error) {
    console.error('[articlesService] getNewsAndArticles', error);
    return [];
  }
  return (data ?? []) as Article[];
}

/** Published blog posts (own writing), newest first — for /blog. */
export async function getBlogPosts(): Promise<Article[]> {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('published', true)
    .eq('type', 'blog')
    .order('published_at', { ascending: false, nullsFirst: false })
    .order('date', { ascending: false });

  if (error) {
    console.error('[articlesService] getBlogPosts', error);
    return [];
  }
  return (data ?? []) as Article[];
}

/** A single published blog post by slug (returns null if it isn't a blog). */
export async function getBlogBySlug(slug: string): Promise<Article | null> {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('type', 'blog')
    .eq('published', true)
    .maybeSingle();

  if (error) {
    console.error('[articlesService] getBlogBySlug', error);
    return null;
  }
  return (data as Article) ?? null;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (error) {
    console.error('[articlesService] getArticleBySlug', error);
    return null;
  }
  return (data as Article) ?? null;
}

/**
 * Tools and services explicitly mapped to an article in the admin panel —
 * rendered as CTAs at the bottom of the article page.
 */
export async function getArticleRelations(
  articleId: string
): Promise<{ tools: Tool[]; services: Service[] }> {
  const [{ data: toolRows }, { data: svcRows }] = await Promise.all([
    supabase.from('article_tools').select('tools(*)').eq('article_id', articleId),
    supabase.from('article_services').select('services(*)').eq('article_id', articleId),
  ]);

  const tools = (toolRows ?? [])
    .map((r: { tools: Tool | null }) => r.tools)
    .filter((t): t is Tool => Boolean(t) && t!.published);
  const services = (svcRows ?? [])
    .map((r: { services: Service | null }) => r.services)
    .filter((s): s is Service => Boolean(s) && s!.published);

  return { tools, services };
}

/**
 * Articles whose tags overlap any of the given tags — powers the
 * "suggested articles" after an assessment and on service pages.
 */
export async function getArticlesByTags(
  tags: string[],
  limit = 4
): Promise<Article[]> {
  if (tags.length === 0) return [];
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('published', true)
    .overlaps('tags', tags)
    .limit(limit);

  if (error) {
    console.error('[articlesService] getArticlesByTags', error);
    return [];
  }
  return (data ?? []) as Article[];
}
