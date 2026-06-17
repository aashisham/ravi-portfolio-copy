/**
 * Supabase Provider — submits the contact form through the `submit-contact`
 * Edge Function, which verifies the Turnstile token, inserts the row with the
 * service role, and emails the clinic.
 *
 * Routing through the function (rather than a direct anon INSERT) is what lets
 * us close the public write endpoint: migration 0005 removes the anon INSERT
 * policy on contact_submissions.
 */
import type { FormProvider, ContactFormData, FormSubmitResult } from '../formService';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';

export const supabaseProvider: FormProvider = {
  name: 'Supabase (submit-contact function)',

  async submit(data: ContactFormData): Promise<FormSubmitResult> {
    // Honeypot — silently accept bots without storing anything.
    if (data._hp) {
      return { success: true, message: 'Thank you! Your message has been sent.' };
    }

    if (!isSupabaseConfigured) {
      console.warn('[supabaseProvider] Supabase not configured.');
      return {
        success: true,
        message: 'Message received! (Note: backend integration pending setup)',
      };
    }

    const { data: res, error } = await supabase.functions.invoke('submit-contact', {
      body: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
        token: data.token ?? '',
      },
    });

    if (error || (res && res.error)) {
      console.error('[supabaseProvider] submit error', error || res?.error);
      return {
        success: false,
        message: 'Something went wrong. Please try again or contact us directly.',
      };
    }

    return {
      success: true,
      message: 'Your message has been sent successfully! We will contact you soon.',
    };
  },
};
