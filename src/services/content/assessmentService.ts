/**
 * Assessment service — submits a completed screening to the backend.
 *
 * The actual insert + emails happen inside the `send-assessment-result`
 * Edge Function (so the Resend API key stays server-side and the
 * assessment_results table needs no anon-insert policy).
 */
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';

export interface AssessmentSubmission {
  tool_slug: string;
  /** Optional — only collected if the user wants the result emailed. */
  email?: string;
  age: number | null;
  gender: string | null;
  answers: Record<string, number | null>;
  score: number;
  risk_level: string;
  consent_given: boolean;
}

export async function submitAssessment(
  payload: AssessmentSubmission
): Promise<{ success: boolean }> {
  if (!isSupabaseConfigured) {
    console.warn('[assessmentService] Supabase not configured — skipping submit.');
    return { success: false };
  }

  const { error } = await supabase.functions.invoke('send-assessment-result', {
    body: payload,
  });

  if (error) {
    console.error('[assessmentService] submit error', error);
    return { success: false };
  }
  return { success: true };
}
