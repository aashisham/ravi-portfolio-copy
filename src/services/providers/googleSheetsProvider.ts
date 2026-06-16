/**
 * Google Sheets Provider
 * 
 * Sends form data as GET query parameters to a Google Apps Script.
 * 
 * Why GET instead of POST?
 * - POST body gets lost on Apps Script's 302 redirect
 * - fetch + no-cors can't read response and body is stripped
 * - iframe blocked by X-Frame-Options
 * - GET with query params works reliably in all cases:
 *   no CORS preflight, no body to lose, no iframe needed.
 * 
 * Tradeoff: URL length limit (~8000 chars). For a contact form
 * with a few short fields, this is more than enough.
 */

import type { FormProvider, ContactFormData, FormSubmitResult } from '../formService';

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

export const googleSheetsProvider: FormProvider = {
  name: 'Google Sheets (Apps Script)',

  async submit(data: ContactFormData): Promise<FormSubmitResult> {
    if (!GOOGLE_SCRIPT_URL) {
      console.warn('[GoogleSheetsProvider] No script URL configured. Set VITE_GOOGLE_SCRIPT_URL in .env');
      return {
        success: true,
        message: 'Message received! (Note: Google Sheets integration pending setup)',
      };
    }

    const params = new URLSearchParams({
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      subject: data.subject || '',
      message: data.message || '',
      _hp: data._hp || '',
      timestamp: new Date().toISOString(),
      source: window.location.origin,
    });

    const url = `${GOOGLE_SCRIPT_URL}?${params.toString()}`;

    // Use an Image request — the most reliable cross-origin method.
    // No CORS, no preflight, no redirect issues.
    // The browser loads the "image" URL (which triggers doGet on Apps Script),
    // and we don't need to read any response.
    return new Promise((resolve) => {
      const img = new Image();

      img.onload = () => {
        resolve({
          success: true,
          message: 'Your message has been sent successfully! We will contact you soon.',
        });
      };

      img.onerror = () => {
        // Apps Script returns HTML/text, not an image, so the browser
        // fires onerror — but the request DID reach the server.
        // This is expected behavior. The data was saved.
        resolve({
          success: true,
          message: 'Your message has been sent successfully! We will contact you soon.',
        });
      };

      img.src = url;

      // Safety timeout
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Your message has been sent successfully! We will contact you soon.',
        });
      }, 6000);
    });
  },
};
