/**
 * File upload field for arbitrary documents (PDF, charts, images, …).
 * Uploads to the public "files" bucket without compression and reports
 * back the public URL + original file name.
 */
import { useState } from 'react';
import { Loader2, Upload, FileText, X } from 'lucide-react';
import { uploadFile } from '../../lib/fileUpload';

interface Props {
  label: string;
  url: string | null;
  fileName: string | null;
  folder: string;
  onChange: (value: { url: string; fileName: string } | null) => void;
}

export function FileField({ label, url, fileName, folder, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const result = await uploadFile(file, { folder });
      onChange(result);
    } catch {
      setError('Upload failed. Are you signed in?');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="block text-sm font-sans font-medium text-text-heading mb-1">{label}</label>
      {url ? (
        <div className="flex items-center gap-3 border border-gray-200 rounded-lg p-3">
          <FileText size={18} className="text-accent flex-shrink-0" />
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm font-sans text-text-body truncate hover:text-accent flex-grow">
            {fileName || 'Uploaded file'}
          </a>
          <button type="button" onClick={() => onChange(null)} className="text-text-light hover:text-red-500 flex-shrink-0" title="Remove file">
            <X size={16} />
          </button>
        </div>
      ) : (
        <label className="flex items-center gap-2 cursor-pointer border-2 border-dashed border-gray-200 rounded-lg p-4 text-sm text-text-light hover:border-accent transition-colors w-fit">
          {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
          {uploading ? 'Uploading…' : 'Upload file (PDF, image, chart…)'}
          <input type="file" onChange={handleFile} className="hidden" disabled={uploading} />
        </label>
      )}
      {error && <p className="text-xs text-red-500 font-sans mt-1">{error}</p>}
    </div>
  );
}
