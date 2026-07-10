/**
 * Small homepage content services — testimonials and the mood prompt.
 */
import { supabase } from '../../lib/supabaseClient';
import type { Testimonial, MoodOption, GoogleReviewSummary } from '../../types/content';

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

/** Featured reviews (patient + Google) for the homepage reviews section. */
export async function getFeaturedReviews(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('published', true)
    .eq('featured', true)
    .order('sort_order', { ascending: true });
  if (error) {
    console.error('[miscContentService] getFeaturedReviews', error);
    return [];
  }
  return (data ?? []) as Testimonial[];
}

/** Manually-maintained Google review aggregate for the summary badge. */
export async function getGoogleReviewSummary(): Promise<GoogleReviewSummary | null> {
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'google_reviews')
    .maybeSingle();
  if (error) {
    console.error('[miscContentService] getGoogleReviewSummary', error);
    return null;
  }
  return (data?.value as GoogleReviewSummary) ?? null;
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
