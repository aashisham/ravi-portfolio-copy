/**
 * Videos data service — backend-managed YouTube links.
 */
import { supabase } from '../../lib/supabaseClient';
import type { Video } from '../../types/content';

export async function getVideos(featuredOnly = false): Promise<Video[]> {
  let query = supabase
    .from('videos')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (featuredOnly) query = query.eq('featured', true);

  const { data, error } = await query;
  if (error) {
    console.error('[videosService] getVideos', error);
    return [];
  }
  return (data ?? []) as Video[];
}

/**
 * Accepts a full YouTube URL or a bare id and returns the 11-char id.
 * Used by the admin form so editors can paste either.
 */
export function parseYouTubeId(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  return match ? match[1] : trimmed;
}
