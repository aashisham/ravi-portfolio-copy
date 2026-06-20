/**
 * Tools data service — assessment / self-help tools, plus tag-based
 * suggestions ("do more assessments related to anxiety").
 */
import { supabase } from '../../lib/supabaseClient';
import type { Tool } from '../../types/content';

export async function getTools(): Promise<Tool[]> {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('[toolsService] getTools', error);
    return [];
  }
  return (data ?? []) as Tool[];
}

/** Published questionnaire screenings — for the /selfhelp toolkit index. */
export async function getScreeningTools(): Promise<Tool[]> {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('published', true)
    .eq('kind', 'questionnaire')
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('[toolsService] getScreeningTools', error);
    return [];
  }
  return (data ?? []) as Tool[];
}

export async function getToolBySlug(slug: string): Promise<Tool | null> {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (error) {
    console.error('[toolsService] getToolBySlug', error);
    return null;
  }
  return (data as Tool) ?? null;
}

/**
 * Tools whose tags overlap the given tags, excluding one slug (so a tool
 * doesn't suggest itself). Powers post-assessment "related tools".
 */
export async function getToolsByTags(
  tags: string[],
  excludeSlug?: string,
  limit = 4
): Promise<Tool[]> {
  if (tags.length === 0) return [];
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('published', true)
    .overlaps('tags', tags)
    .limit(limit + 1);

  if (error) {
    console.error('[toolsService] getToolsByTags', error);
    return [];
  }
  return ((data ?? []) as Tool[])
    .filter((t) => t.slug !== excludeSlug)
    .slice(0, limit);
}
