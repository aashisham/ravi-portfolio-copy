/**
 * Services data service — list + detail with related articles & tools.
 */
import { supabase } from '../../lib/supabaseClient';
import type { Service, Article, Tool } from '../../types/content';

export async function getServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('[servicesService] getServices', error);
    return [];
  }
  return (data ?? []) as Service[];
}

/** Featured services only — for the homepage Clinical Services section. */
export async function getFeaturedServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('published', true)
    .eq('featured', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('[servicesService] getFeaturedServices', error);
    return [];
  }
  return (data ?? []) as Service[];
}

export interface ServiceDetail {
  service: Service;
  articles: Article[];
  tools: Tool[];
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceDetail | null> {
  const { data: service, error } = await supabase
    .from('services')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (error || !service) {
    if (error) console.error('[servicesService] getServiceBySlug', error);
    return null;
  }

  // Related articles & tools via the join tables. Embedded selects keep
  // this to two round-trips and let RLS filter unpublished rows.
  const [{ data: artRows }, { data: toolRows }] = await Promise.all([
    supabase
      .from('service_articles')
      .select('articles(*)')
      .eq('service_id', service.id),
    supabase
      .from('service_tools')
      .select('tools(*)')
      .eq('service_id', service.id),
  ]);

  const articles = (artRows ?? [])
    .map((r: { articles: Article | null }) => r.articles)
    .filter((a): a is Article => Boolean(a) && a!.published);
  const tools = (toolRows ?? [])
    .map((r: { tools: Tool | null }) => r.tools)
    .filter((t): t is Tool => Boolean(t) && t!.published);

  return { service: service as Service, articles, tools };
}
