/**
 * Image upload field — compresses to WebP and uploads to Storage,
 * then stores the public URL. Shows a preview of the current value.
 */
import { useState } from 'react';
import { Loader2, Upload, X } from 'lucide-react';
import { uploadImage } from '../../lib/imageUpload';

interface Props {
  label: string;
  value: string | null;
  folder: string;
  onChange: (url: string | null) => void;
}

export function ImageField({ label, value, folder, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const url = await uploadImage(file, { folder });
      onChange(url);
    } catch {
      setError('Upload failed. Are you signed in?');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="block text-sm font-sans font-medium text-text-heading mb-1">{label}</label>
      {value ? (
        <div className="relative inline-block">
          <img src={value} alt="preview" className="h-32 rounded-lg object-cover border border-gray-200" />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow border border-gray-200 text-text-light hover:text-red-500"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <label className="flex items-center gap-2 cursor-pointer border-2 border-dashed border-gray-200 rounded-lg p-4 text-sm text-text-light hover:border-accent transition-colors w-fit">
          {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
          {uploading ? 'Uploading…' : 'Upload image (auto-converted to WebP)'}
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
        </label>
      )}
      {error && <p className="text-xs text-red-500 font-sans mt-1">{error}</p>}
    </div>
  );
}
