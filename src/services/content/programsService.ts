/**
 * Programs data service — the About sub-pages (schools, corporate,
 * public talks, ...).
 */
import { supabase } from '../../lib/supabaseClient';
import type { Program, EventItem, EventPhoto } from '../../types/content';

export async function getPrograms(): Promise<Program[]> {
  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('[programsService] getPrograms', error);
    return [];
  }
  return (data ?? []) as Program[];
}

export async function getProgramBySlug(slug: string): Promise<Program | null> {
  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (error) {
    console.error('[programsService] getProgramBySlug', error);
    return null;
  }
  return (data as Program) ?? null;
}

/**
 * Events mapped to a program (with their photos) — so a program page can
 * show the galleries of related community events. Only published events.
 */
export async function getProgramEvents(programId: string): Promise<EventItem[]> {
  const { data, error } = await supabase
    .from('program_events')
    .select('events!inner(*, event_photos(*))')
    .eq('program_id', programId)
    .eq('events.published', true);

  if (error) {
    console.error('[programsService] getProgramEvents', error);
    return [];
  }

  return (data ?? [])
    .map((r: { events: (EventItem & { event_photos?: EventPhoto[] }) | null }) => r.events)
    .filter((e): e is EventItem & { event_photos?: EventPhoto[] } => Boolean(e))
    .map((e) => ({
      ...e,
      photos: (e.event_photos ?? []).sort((a, b) => a.sort_order - b.sort_order),
    }));
}
