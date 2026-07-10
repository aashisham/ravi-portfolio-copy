/**
 * Generic questionnaire scoring — shared by the screening runner and the
 * admin builder. A screening sums the points of the selected option for
 * each question, then maps the total onto a result band.
 */
import type { ToolQuestion, ToolResultBand } from '../types/content';

/** Highest possible total: the max-points option of every question, summed. */
export function maxScore(questions: ToolQuestion[]): number {
  return questions.reduce((sum, q) => {
    const best = q.options.reduce((m, o) => Math.max(m, o.points), 0);
    return sum + best;
  }, 0);
}

/**
 * Total score from a map of questionId → selected option points.
 * Unanswered questions contribute 0.
 */
export function totalScore(answers: Record<string, number | null>): number {
  return Object.values(answers).reduce((sum, p) => sum + (p ?? 0), 0);
}

/** The band whose [min,max] contains the total (first match wins), or null. */
export function resolveBand(
  bands: ToolResultBand[],
  total: number
): ToolResultBand | null {
  return bands.find((b) => total >= b.min && total <= b.max) ?? null;
}
