/**
 * Shared content types — mirror the Supabase tables (snake_case columns
 * are mapped to camelCase here where it reads better; services do the
 * mapping). Keep these in sync with supabase/migrations/0001_init_schema.sql.
 */

export interface Service {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  body: string | null;
  hero_image: string | null;
  image_alt: string | null;
  image_caption: string | null;
  icon: string | null;
  featured: boolean;
  sort_order: number;
  published: boolean;
}

export interface Program {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  body: string | null;
  image: string | null;
  image_alt: string | null;
  image_caption: string | null;
  sort_order: number;
  published: boolean;
}

export type ArticleType = 'blog' | 'article' | 'news' | 'research';

export interface Article {
  id: string;
  slug: string;
  title: string;
  body: string | null;
  image: string | null;
  image_alt: string | null;
  image_caption: string | null;
  description: string | null;
  source: string | null;
  date: string | null;
  type: ArticleType;
  original_url: string | null;
  tags: string[];
  featured: boolean;
  published: boolean;
  /** Blog byline (own writing). */
  author: string | null;
  /** Real publish timestamp — sortable; powers BlogPosting JSON-LD. */
  published_at: string | null;
}

export type ToolKind = 'link' | 'questionnaire';

/** One selectable answer within a question, carrying its score. */
export interface ToolOption {
  id: string;
  label: string;
  points: number;
}

/** A single screening question with its own answer scale (per-question options). */
export interface ToolQuestion {
  id: string;
  text: string;
  options: ToolOption[];
}

/** A scoring band: [min,max] total → an exact result case + brief suggestion. */
export interface ToolResultBand {
  min: number;
  max: number;
  /** The exact result case, e.g. "Moderate anxiety". */
  label: string;
  /** Brief recommendation shown alongside the result. */
  suggestion: string;
}

export interface Tool {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  route: string | null;
  tags: string[];
  sort_order: number;
  published: boolean;
  /** 'link' = plain link tool; 'questionnaire' = scored screening. */
  kind: ToolKind;
  /** Intro/instructions shown before a questionnaire starts. */
  intro: string | null;
  disclaimer: string | null;
  questions: ToolQuestion[];
  result_bands: ToolResultBand[];
}

export interface EventPhoto {
  id: string;
  event_id: string;
  image_url: string;
  caption: string | null;
  alt_text: string | null;
  sort_order: number;
  featured: boolean;
}

export interface Video {
  id: string;
  title: string;
  youtube_id: string;
  description: string | null;
  featured: boolean;
  sort_order: number;
  published: boolean;
}

/** A featured photo joined with its event title, for the homepage strip. */
export interface FeaturedPhoto extends EventPhoto {
  event_title?: string;
}

export interface EventItem {
  id: string;
  title: string;
  event_date: string | null;
  description: string | null;
  sort_order: number;
  published: boolean;
  photos?: EventPhoto[];
}

export type ResourceCategory = 'pdf' | 'image' | 'chart' | 'document' | 'other';
export type ResourceSource = 'upload' | 'link';

/** A downloadable resource — an uploaded file or an external link. */
export interface Resource {
  id: string;
  title: string;
  description: string | null;
  category: ResourceCategory;
  source: ResourceSource;
  /** Storage public URL (uploads) or external link. */
  url: string;
  file_name: string | null;
  sort_order: number;
  published: boolean;
}

export type LeadStatus = 'new' | 'need_follow_up' | 'followed_up' | 'closed';

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: 'New',
  need_follow_up: 'Need follow-up',
  followed_up: 'Followed up',
  closed: 'Closed',
};

export interface ContactSubmission {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string | null;
  read: boolean;
  status: LeadStatus;
  remarks: string | null;
  follow_up_date: string | null;
  created_at: string;
}

export interface AssessmentResult {
  id: string;
  tool_slug: string;
  email: string | null;
  age: number | null;
  gender: string | null;
  answers: Record<string, unknown>;
  score: number | null;
  risk_level: string | null;
  status: LeadStatus;
  remarks: string | null;
  created_at: string;
}

export type ReviewSource = 'patient' | 'google';

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string | null;
  source: ReviewSource;
  /** 1–5 stars, or null for a text-only quote. */
  rating: number | null;
  review_date: string | null;
  avatar_url: string | null;
  featured: boolean;
  sort_order: number;
  published: boolean;
}

/** Manually-maintained Google review aggregate for the summary badge. */
export interface GoogleReviewSummary {
  rating: number;
  count: number;
  /** Profile / read-all-reviews link. */
  url: string;
  /** Direct "leave a review" link (opens Google's write dialog). */
  review_url?: string;
}

export interface MoodOption {
  id: string;
  emoji: string;
  label: string;
  response: string;
  sort_order: number;
  published: boolean;
}

/** Convert a title to a URL-safe slug (kept identical to the old data layer). */
export function toSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
