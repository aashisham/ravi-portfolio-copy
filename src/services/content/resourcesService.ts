/**
 * Resources data service — downloadable PDFs, photos, charts, and links.
 */
import { supabase } from '../../lib/supabaseClient';
import type { Resource } from '../../types/content';

/**
 * The href for a resource's action link.
 *   • link uploads → the Supabase public URL with `?download=<filename>`,
 *     which forces a download (Content-Disposition: attachment) instead of
 *     opening/previewing the file in the browser.
 *   • external links → returned as-is (opened in a new tab).
 */
export function resourceHref(r: Resource): string {
  if (r.source !== 'upload') return r.url;
  const sep = r.url.includes('?') ? '&' : '?';
  const name = (r.file_name || '').trim();
  return name ? `${r.url}${sep}download=${encodeURIComponent(name)}` : `${r.url}${sep}download`;
}

export async function getResources(): Promise<Resource[]> {
  const { data, error } = await supabase
    .from('resources')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('[resourcesService] getResources', error);
    return [];
  }
  return (data ?? []) as Resource[];
}
