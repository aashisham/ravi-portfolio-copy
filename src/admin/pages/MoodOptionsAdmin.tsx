import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow } from '../adminApi';
import type { MoodOption } from '../../types/content';
import { TextField, TextArea, Checkbox } from '../components/fields';

function blank(): Partial<MoodOption> {
  return { emoji: '', label: '', response: '', sort_order: 0, published: true };
}

export function MoodOptionsAdmin() {
  const [rows, setRows] = useState<MoodOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<MoodOption> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    listAll<MoodOption>('mood_options', 'sort_order', true).then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await upsertRow('mood_options', { ...editing });
      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm('Delete this mood option?')) return;
    await removeRow('mood_options', id);
    load();
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<MoodOption>) => setEditing({ ...e, ...patch });
    return (
      <form onSubmit={save} className="max-w-2xl">
        <button type="button" onClick={() => setEditing(null)} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Mood Option</h1>
        <div className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Emoji" value={e.emoji || ''} onChange={(v) => set({ emoji: v })} required placeholder="🙂" />
            <TextField label="Label" value={e.label || ''} onChange={(v) => set({ label: v })} required placeholder="Good" />
          </div>
          <TextArea label="Response message" value={e.response || ''} onChange={(v) => set({ response: v })} rows={3} />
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
        <div>
          <h1 className="text-2xl font-serif font-bold text-text-heading">Mood Prompt</h1>
          <p className="text-sm text-text-light font-sans">The "How are you feeling today?" options on the homepage.</p>
        </div>
        <Button onClick={() => setEditing(blank())}><Plus className="mr-2 w-4 h-4" /> New Option</Button>
      </div>
      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No mood options yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl">{r.emoji}</span>
                <div className="min-w-0">
                  <p className="text-sm font-sans font-medium text-text-heading">{r.label}</p>
                  <p className="text-xs text-text-light font-sans truncate">{r.response}</p>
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
