/**
 * Generic file upload — for documents/resources (PDF, charts, images, …).
 * Unlike imageUpload, this does NOT compress or re-encode: the original
 * file and its type are preserved. Uploads go to the public "files"
 * Storage bucket; upload requires an authenticated (admin) session.
 */
import { supabase } from './supabaseClient';

const BUCKET = 'files';

export interface FileUploadResult {
  url: string;
  fileName: string;
}

export async function uploadFile(
  file: File,
  opts: { folder?: string } = {}
): Promise<FileUploadResult> {
  const { folder = 'resources' } = opts;

  const ext = (file.name.match(/\.[^.]+$/)?.[0] || '').toLowerCase();
  const base = file.name.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-]/gi, '-');
  // Unique-ish without Date.now()/Math.random.
  const stamp = `${file.size}-${file.lastModified}`.replace(/[^a-z0-9-]/gi, '');
  const path = `${folder}/${base}-${stamp}${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    contentType: file.type || 'application/octet-stream',
    upsert: true,
  });

  if (error) {
    console.error('[fileUpload] upload error', error);
    throw error;
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return { url: data.publicUrl, fileName: file.name };
}
