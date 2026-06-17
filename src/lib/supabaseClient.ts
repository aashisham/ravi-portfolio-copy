/**
 * Supabase client — single shared instance.
 *
 * Reads VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY from the environment.
 * The anon key is safe to ship to the browser; Row Level Security on the
 * database is what actually protects the data (see supabase/migrations).
 *
 * `isSupabaseConfigured` lets the UI degrade gracefully (and lets the
 * legacy form provider stay usable) before the project is wired up.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL || '';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(url && anonKey);

if (!isSupabaseConfigured) {
  console.warn(
    '[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set. ' +
      'Backend features are disabled until you configure .env'
  );
}

export const supabase: SupabaseClient = createClient(
  url || 'http://localhost:54321',
  anonKey || 'public-anon-key'
);
