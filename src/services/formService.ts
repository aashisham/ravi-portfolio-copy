/**
 * Form Submission Service
 * 
 * Modular adapter pattern — swap providers without changing the UI.
 * 
 * To switch providers, just change the import in this file.
 * The Contact page only calls `submitContactForm()` — it doesn't
 * know or care which provider handles the submission.
 * 
 * Available providers:
 *   - googleSheetsProvider  (Google Apps Script → Google Sheets)
 *   - web3FormsProvider     (Web3Forms → email)
 *   - consoleProvider       (dev/testing — logs to console)
 */

export interface ContactFormData {
  name: string;
  /** Required on the main Contact form; optional for Deep TMS requests (phone-first). */
  email: string;
  phone: string;
  subject: string;
  message: string;
  _hp?: string; // honeypot — hidden field for bot detection
  token?: string; // Cloudflare Turnstile token (verified server-side)
}

export interface FormSubmitResult {
  success: boolean;
  message: string;
}

export interface FormProvider {
  submit: (data: ContactFormData) => Promise<FormSubmitResult>;
  name: string;
}

// ─── Active Provider ───
// Change this import to switch providers:
import { supabaseProvider } from './providers/supabaseProvider';

const activeProvider: FormProvider = supabaseProvider;

/**
 * Submit contact form data using the active provider.
 * This is the only function the UI needs to call.
 */
export async function submitContactForm(data: ContactFormData): Promise<FormSubmitResult> {
  try {
    console.log(`[FormService] Submitting via: ${activeProvider.name}`);
    const result = await activeProvider.submit(data);
    console.log(`[FormService] Result:`, result);
    return result;
  } catch (error) {
    console.error(`[FormService] Error:`, error);
    return {
      success: false,
      message: 'Something went wrong. Please try again or contact us directly.',
    };
  }
}
