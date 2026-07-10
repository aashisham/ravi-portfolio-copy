/**
 * Admin data access — authenticated CRUD. Writes are allowed by RLS only
 * for authenticated sessions, so these run inside the admin panel.
 *
 * Admin reads bypass the "published = true" filter that the public
 * services use, so editors can see drafts too.
 */
import { supabase } from '../lib/supabaseClient';

export type TableName =
  | 'services'
  | 'programs'
  | 'articles'
  | 'tools'
  | 'events'
  | 'event_photos'
  | 'videos'
  | 'testimonials'
  | 'mood_options'
  | 'resources'
  | 'site_settings'
  | 'contact_submissions'
  | 'assessment_results';

/** List all rows (admin view — includes unpublished). */
export async function listAll<T = Record<string, unknown>>(
  table: TableName,
  orderBy = 'created_at',
  ascending = false
): Promise<T[]> {
  const { data, error } = await supabase
    .from(table)
    .select('*')
    .order(orderBy, { ascending });
  if (error) {
    console.error(`[adminApi] listAll ${table}`, error);
    throw error;
  }
  return (data ?? []) as T[];
}

export async function getById<T = Record<string, unknown>>(
  table: TableName,
  id: string
): Promise<T | null> {
  const { data, error } = await supabase
    .from(table)
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) {
    console.error(`[adminApi] getById ${table}`, error);
    throw error;
  }
  return (data as T) ?? null;
}

/** Insert (no id) or update (with id). Returns the saved row. */
export async function upsertRow<T extends { id?: string }>(
  table: TableName,
  row: T
): Promise<T> {
  const query = row.id
    ? supabase.from(table).update(row).eq('id', row.id).select().single()
    : supabase.from(table).insert(row).select().single();
  const { data, error } = await query;
  if (error) {
    console.error(`[adminApi] upsertRow ${table}`, error);
    throw error;
  }
  return data as T;
}

/**
 * Ensure a slug is unique within a table, appending -2, -3, … if needed.
 * Pass the current row id when editing so a row doesn't collide with itself.
 */
export async function uniqueSlug(
  table: TableName,
  base: string,
  currentId?: string
): Promise<string> {
  let candidate = base || 'item';
  let n = 1;
  // Loop until we find a slug not used by a *different* row.
  // (Small content volume — a handful of round-trips at most.)
  for (;;) {
    const { data } = await supabase.from(table).select('id').eq('slug', candidate).maybeSingle();
    if (!data || data.id === currentId) return candidate;
    n += 1;
    candidate = `${base}-${n}`;
  }
}

export async function removeRow(table: TableName, id: string): Promise<void> {
  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) {
    console.error(`[adminApi] removeRow ${table}`, error);
    throw error;
  }
}

// ─── Relation helpers (service ↔ articles / tools) ───

export async function getServiceRelations(serviceId: string): Promise<{
  articleIds: string[];
  toolIds: string[];
}> {
  const [{ data: arts }, { data: tls }] = await Promise.all([
    supabase.from('service_articles').select('article_id').eq('service_id', serviceId),
    supabase.from('service_tools').select('tool_id').eq('service_id', serviceId),
  ]);
  return {
    articleIds: (arts ?? []).map((r: { article_id: string }) => r.article_id),
    toolIds: (tls ?? []).map((r: { tool_id: string }) => r.tool_id),
  };
}

/** Replace the full set of related articles for a service. */
export async function setServiceArticles(serviceId: string, articleIds: string[]) {
  await supabase.from('service_articles').delete().eq('service_id', serviceId);
  if (articleIds.length) {
    await supabase
      .from('service_articles')
      .insert(articleIds.map((article_id) => ({ service_id: serviceId, article_id })));
  }
}

/** Replace the full set of related tools for a service. */
export async function setServiceTools(serviceId: string, toolIds: string[]) {
  await supabase.from('service_tools').delete().eq('service_id', serviceId);
  if (toolIds.length) {
    await supabase
      .from('service_tools')
      .insert(toolIds.map((tool_id) => ({ service_id: serviceId, tool_id })));
  }
}

// ─── Generic many-to-many helpers (article↔tool/service, program↔event) ───

/** Read the related ids on one side of a join table. */
export async function getRelationIds(
  table: 'article_tools' | 'article_services' | 'program_events',
  ownerColumn: string,
  ownerId: string,
  targetColumn: string
): Promise<string[]> {
  const { data } = await supabase.from(table).select(targetColumn).eq(ownerColumn, ownerId);
  return (data ?? []).map((r: Record<string, string>) => r[targetColumn]);
}

/** Replace the full set of related ids on one side of a join table. */
export async function setRelationIds(
  table: 'article_tools' | 'article_services' | 'program_events',
  ownerColumn: string,
  ownerId: string,
  targetColumn: string,
  targetIds: string[]
) {
  await supabase.from(table).delete().eq(ownerColumn, ownerId);
  if (targetIds.length) {
    await supabase
      .from(table)
      .insert(targetIds.map((id) => ({ [ownerColumn]: ownerId, [targetColumn]: id })));
  }
}
