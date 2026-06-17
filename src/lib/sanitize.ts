/**
 * HTML sanitizer for admin-authored rich text rendered via
 * dangerouslySetInnerHTML. Even though authors are trusted, this removes
 * stored-XSS surface (scripts, event handlers, javascript: URLs).
 */
import DOMPurify from 'dompurify';

export function sanitizeHtml(html: string | null | undefined): string {
  if (!html) return '';
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    ADD_ATTR: ['target', 'rel'],
  });
}
