/**
 * Estimate reading time (in minutes) from an HTML body string.
 * Strips tags, counts words, divides by an average reading speed.
 */
const WORDS_PER_MINUTE = 200;

export function readingTimeMinutes(html: string | null | undefined): number {
  if (!html) return 1;
  const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!text) return 1;
  const words = text.split(' ').length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
