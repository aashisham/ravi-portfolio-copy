/**
 * Image upload helper — compresses to WebP in the browser, then uploads
 * to the public "images" Supabase Storage bucket and returns the public URL.
 *
 * Keeps us comfortably under the free-tier 1 GB storage limit. Upload
 * requires an authenticated session (admin), enforced by storage RLS.
 */
import imageCompression from 'browser-image-compression';
import { supabase } from './supabaseClient';

const BUCKET = 'images';

export interface UploadOptions {
  /** Sub-folder inside the bucket, e.g. "articles", "events", "services". */
  folder?: string;
  /** Max width/height in px (default 1600). */
  maxDimension?: number;
  /** Approx max file size in MB after compression (default 0.5). */
  maxSizeMB?: number;
}

function randomId(file: File): string {
  // Deterministic-ish unique name without Date.now()/Math.random reliance.
  const stamp = `${file.size}-${file.lastModified}`;
  return stamp.replace(/[^a-z0-9-]/gi, '');
}

export async function uploadImage(
  file: File,
  opts: UploadOptions = {}
): Promise<string> {
  const { folder = 'misc', maxDimension = 1600, maxSizeMB = 0.5 } = opts;

  const compressed = await imageCompression(file, {
    maxSizeMB,
    maxWidthOrHeight: maxDimension,
    fileType: 'image/webp',
    useWebWorker: true,
  });

  const baseName = file.name.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-]/gi, '-');
  const path = `${folder}/${baseName}-${randomId(file)}.webp`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, compressed, {
      contentType: 'image/webp',
      upsert: true,
    });

  if (error) {
    console.error('[imageUpload] upload error', error);
    throw error;
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
