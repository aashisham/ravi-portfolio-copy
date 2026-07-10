/**
 * Where an article "Read More" should point, given the unified content model:
 *   • blog      → owned content, internal page at /blog/:slug
 *   • article   → external news/press, links out to the original
 *   • research  → external paper, links out to the original
 *
 * Keeps Home, Research, ServiceDetail and WellnessCheck in agreement.
 */
import type { Article } from '../types/content';

type ArticleLinkInput = Pick<Article, 'type' | 'slug' | 'original_url'>;

export interface ArticleLink {
  /** True → render an <a> that opens the external source in a new tab. */
  external: boolean;
  /** Destination: an internal route, or the external URL. */
  href: string;
}

export function articleLink(a: ArticleLinkInput): ArticleLink {
  if (a.type === 'blog') {
    return { external: false, href: `/blog/${a.slug}` };
  }
  // News articles and research papers are references — link out to the source.
  return { external: true, href: a.original_url || '#' };
}
