import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft, Star } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow } from '../adminApi';
import type { Video } from '../../types/content';
import { parseYouTubeId } from '../../services/content/videosService';
import { TextField, TextArea, Checkbox } from '../components/fields';

function blank(): Partial<Video> {
  return { title: '', youtube_id: '', description: '', featured: false, sort_order: 0, published: false };
}

export function VideosAdmin() {
  const [rows, setRows] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Video> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    listAll<Video>('videos', 'sort_order', true).then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const row = { ...editing, youtube_id: parseYouTubeId(editing.youtube_id || '') };
    try {
      await upsertRow('videos', row);
      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm('Delete this video?')) return;
    await removeRow('videos', id);
    load();
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<Video>) => setEditing({ ...e, ...patch });
    const previewId = parseYouTubeId(e.youtube_id || '');
    return (
      <form onSubmit={save} className="max-w-3xl">
        <button type="button" onClick={() => setEditing(null)} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Video</h1>
        <div className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <TextField label="Title" value={e.title || ''} onChange={(v) => set({ title: v })} required />
          <TextField
            label="YouTube URL or ID"
            value={e.youtube_id || ''}
            onChange={(v) => set({ youtube_id: v })}
            required
            placeholder="https://youtube.com/watch?v=… or dQw4w9WgXcQ"
          />
          {previewId && (
            <div className="aspect-video max-w-sm rounded-lg overflow-hidden border border-gray-100">
              <iframe src={`https://www.youtube.com/embed/${previewId}`} title="preview" className="w-full h-full border-0" allowFullScreen />
            </div>
          )}
          <TextArea label="Description" value={e.description || ''} onChange={(v) => set({ description: v })} />
          <TextField label="Sort order" type="number" value={String(e.sort_order ?? 0)} onChange={(v) => set({ sort_order: parseInt(v || '0', 10) })} />
          <div className="flex gap-6">
            <Checkbox label="Featured" checked={!!e.featured} onChange={(v) => set({ featured: v })} />
            <Checkbox label="Published" checked={!!e.published} onChange={(v) => set({ published: v })} />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Saving…</> : 'Save'}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
          </div>
        </div>
      </form>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-bold text-text-heading">Videos</h1>
        <Button onClick={() => setEditing(blank())}><Plus className="mr-2 w-4 h-4" /> New Video</Button>
      </div>
      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No videos yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3 min-w-0">
                {r.featured && <Star size={14} className="text-amber-500 fill-amber-500 flex-shrink-0" />}
                <div className="min-w-0">
                  <p className="text-sm font-sans font-medium text-text-heading truncate">{r.title}</p>
                  <p className="text-xs text-text-light font-sans">{r.published ? 'Published' : 'Draft'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => setEditing(r)} className="p-2 text-text-light hover:text-accent"><Pencil size={16} /></button>
                <button onClick={() => del(r.id)} className="p-2 text-text-light hover:text-red-500"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
