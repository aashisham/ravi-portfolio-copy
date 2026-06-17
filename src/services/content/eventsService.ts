/**
 * Events data service — events with their photo galleries.
 */
import { supabase } from '../../lib/supabaseClient';
import type { EventItem, EventPhoto, FeaturedPhoto } from '../../types/content';

export async function getEvents(): Promise<EventItem[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*, event_photos(*)')
    .eq('published', true)
    .order('event_date', { ascending: false });

  if (error) {
    console.error('[eventsService] getEvents', error);
    return [];
  }

  return (data ?? []).map((e: EventItem & { event_photos?: EventPhoto[] }) => ({
    ...e,
    photos: (e.event_photos ?? []).sort(
      (a, b) => a.sort_order - b.sort_order
    ),
  }));
}

/**
 * Featured photos for the homepage "Social Events" strip — only photos
 * flagged `featured` whose parent event is published. The inner join on
 * events enforces the published filter (RLS also blocks unpublished).
 */
export async function getFeaturedPhotos(limit = 12): Promise<FeaturedPhoto[]> {
  const { data, error } = await supabase
    .from('event_photos')
    .select('*, events!inner(title, published)')
    .eq('featured', true)
    .eq('events.published', true)
    .order('sort_order', { ascending: true })
    .limit(limit);

  if (error) {
    console.error('[eventsService] getFeaturedPhotos', error);
    return [];
  }

  return (data ?? []).map(
    (p: EventPhoto & { events?: { title: string } }) => ({
      ...p,
      event_title: p.events?.title,
    })
  );
}
