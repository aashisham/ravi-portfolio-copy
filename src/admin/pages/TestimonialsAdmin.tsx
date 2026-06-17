import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow } from '../adminApi';
import type { Testimonial } from '../../types/content';
import { TextField, TextArea, Checkbox } from '../components/fields';

function blank(): Partial<Testimonial> {
  return { quote: '', author: '', location: '', sort_order: 0, published: false };
}

export function TestimonialsAdmin() {
  const [rows, setRows] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Testimonial> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    listAll<Testimonial>('testimonials', 'sort_order', true).then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await upsertRow('testimonials', { ...editing });
      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return;
    await removeRow('testimonials', id);
    load();
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<Testimonial>) => setEditing({ ...e, ...patch });
    return (
      <form onSubmit={save} className="max-w-2xl">
        <button type="button" onClick={() => setEditing(null)} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Testimonial</h1>
        <div className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <TextArea label="Quote" value={e.quote || ''} onChange={(v) => set({ quote: v })} rows={4} />
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Author" value={e.author || ''} onChange={(v) => set({ author: v })} required />
            <TextField label="Location" value={e.location || ''} onChange={(v) => set({ location: v })} placeholder="Pokhara" />
          </div>
          <TextField label="Sort order" type="number" value={String(e.sort_order ?? 0)} onChange={(v) => set({ sort_order: parseInt(v || '0', 10) })} />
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
        <h1 className="text-2xl font-serif font-bold text-text-heading">Testimonials</h1>
        <Button onClick={() => setEditing(blank())}><Plus className="mr-2 w-4 h-4" /> New Testimonial</Button>
      </div>
      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No testimonials yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0">
              <div className="min-w-0">
                <p className="text-sm font-sans text-text-heading truncate">“{r.quote}”</p>
                <p className="text-xs text-text-light font-sans">{r.author}{r.location ? `, ${r.location}` : ''} · {r.published ? 'Published' : 'Draft'}</p>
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
