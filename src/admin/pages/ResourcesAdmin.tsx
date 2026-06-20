import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft, FileText, Link2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow } from '../adminApi';
import type { Resource } from '../../types/content';
import { TextField, TextArea, Checkbox } from '../components/fields';
import { FileField } from '../components/FileField';

const CATEGORIES: Resource['category'][] = ['pdf', 'image', 'chart', 'document', 'other'];

function blank(): Partial<Resource> {
  return {
    title: '', description: '', category: 'document', source: 'upload',
    url: '', file_name: '', sort_order: 0, published: false,
  };
}

export function ResourcesAdmin() {
  const [rows, setRows] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Resource> | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    listAll<Resource>('resources', 'sort_order', true).then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.url) {
      setError(editing.source === 'link' ? 'Please enter a link URL.' : 'Please upload a file.');
      return;
    }
    setError(null);
    setSaving(true);
    try {
      await upsertRow('resources', { ...editing });
      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm('Delete this resource?')) return;
    await removeRow('resources', id);
    load();
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<Resource>) => setEditing({ ...e, ...patch });
    const isUpload = (e.source ?? 'upload') === 'upload';
    return (
      <form onSubmit={save} className="max-w-3xl">
        <button type="button" onClick={() => setEditing(null)} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Resource</h1>
        <div className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <TextField label="Title" value={e.title || ''} onChange={(v) => set({ title: v })} required />
          <TextArea label="Description" value={e.description || ''} onChange={(v) => set({ description: v })} />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-sans font-medium text-text-heading mb-1">Category</label>
              <select
                value={e.category ?? 'document'}
                onChange={(ev) => set({ category: ev.target.value as Resource['category'] })}
                className="w-full p-2.5 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm capitalize"
              >
                {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </div>
            <TextField label="Sort order" type="number" value={String(e.sort_order ?? 0)} onChange={(v) => set({ sort_order: parseInt(v || '0', 10) })} />
          </div>

          {/* Source toggle */}
          <div>
            <label className="block text-sm font-sans font-medium text-text-heading mb-1">Source</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => set({ source: 'upload', url: '', file_name: '' })}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-sans border-2 transition-colors ${isUpload ? 'border-accent bg-accent/5 text-accent' : 'border-gray-100 text-text-body'}`}
              >
                <FileText size={16} /> Upload file
              </button>
              <button
                type="button"
                onClick={() => set({ source: 'link', url: '', file_name: '' })}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-sans border-2 transition-colors ${!isUpload ? 'border-accent bg-accent/5 text-accent' : 'border-gray-100 text-text-body'}`}
              >
                <Link2 size={16} /> External link
              </button>
            </div>
          </div>

          {isUpload ? (
            <FileField
              label="File"
              url={e.url || null}
              fileName={e.file_name || null}
              folder="resources"
              onChange={(v) => set({ url: v?.url ?? '', file_name: v?.fileName ?? '' })}
            />
          ) : (
            <TextField label="Link URL" value={e.url || ''} onChange={(v) => set({ url: v })} placeholder="https://drive.google.com/…" />
          )}

          {error && <p className="text-sm text-red-500 font-sans">{error}</p>}

          <Checkbox label="Published" checked={!!e.published} onChange={(v) => set({ published: v })} />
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
        <h1 className="text-2xl font-serif font-bold text-text-heading">Resources</h1>
        <Button onClick={() => setEditing(blank())}><Plus className="mr-2 w-4 h-4" /> New Resource</Button>
      </div>
      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No resources yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0">
              <div className="min-w-0 flex items-center gap-3">
                {r.source === 'link' ? <Link2 size={16} className="text-text-light flex-shrink-0" /> : <FileText size={16} className="text-text-light flex-shrink-0" />}
                <div className="min-w-0">
                  <p className="text-sm font-sans font-medium text-text-heading truncate">{r.title}</p>
                  <p className="text-xs text-text-light font-sans capitalize">{r.category} · {r.source} · {r.published ? 'Published' : 'Draft'}</p>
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
