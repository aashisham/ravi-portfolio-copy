/**
 * Console Provider (Development/Testing)
 * 
 * Logs form data to console instead of sending anywhere.
 * Useful for local development and testing.
 * 
 * To use: in formService.ts, change the import to:
 *   import { consoleProvider } from './providers/consoleProvider';
 *   const activeProvider = consoleProvider;
 */

import type { FormProvider, ContactFormData, FormSubmitResult } from '../formService';

export const consoleProvider: FormProvider = {
  name: 'Console (Dev)',

  async submit(data: ContactFormData): Promise<FormSubmitResult> {
    console.log('══════════════════════════════════');
    console.log('📨 Contact Form Submission (dev)');
    console.log('══════════════════════════════════');
    console.table(data);
    console.log('══════════════════════════════════');

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    return {
      success: true,
      message: 'Message logged to console (dev mode).',
    };
  },
};
