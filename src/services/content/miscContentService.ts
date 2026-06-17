/**
 * Small homepage content services — testimonials and the mood prompt.
 */
import { supabase } from '../../lib/supabaseClient';
import type { Testimonial, MoodOption } from '../../types/content';

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });
  if (error) {
    console.error('[miscContentService] getTestimonials', error);
    return [];
  }
  return (data ?? []) as Testimonial[];
}

export async function getMoodOptions(): Promise<MoodOption[]> {
  const { data, error } = await supabase
    .from('mood_options')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });
  if (error) {
    console.error('[miscContentService] getMoodOptions', error);
    return [];
  }
  return (data ?? []) as MoodOption[];
}
