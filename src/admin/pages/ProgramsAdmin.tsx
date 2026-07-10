import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow, getRelationIds, setRelationIds, uniqueSlug } from '../adminApi';
import { toSlug, type Program, type EventItem } from '../../types/content';
import { RichTextEditor } from '../components/RichTextEditor';
import { ImageField } from '../components/ImageField';
import { TextField, TextArea, Checkbox, MultiSelect } from '../components/fields';

function blank(): Partial<Program> {
  return { title: '', slug: '', summary: '', body: '', image: null, sort_order: 0, published: false };
}

export function ProgramsAdmin() {
  const [rows, setRows] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Program> | null>(null);
  const [saving, setSaving] = useState(false);
  const [allEvents, setAllEvents] = useState<EventItem[]>([]);
  const [relEvents, setRelEvents] = useState<string[]>([]);

  const load = () => {
    setLoading(true);
    listAll<Program>('programs', 'sort_order', true).then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const openEditor = async (prog: Partial<Program>) => {
    setAllEvents(await listAll<EventItem>('events', 'event_date', false));
    setRelEvents(prog.id ? await getRelationIds('program_events', 'program_id', prog.id, 'event_id') : []);
    setEditing(prog);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const row = { ...editing };
    row.slug = await uniqueSlug('programs', row.slug || toSlug(row.title || ''), row.id);
    try {
      const saved = await upsertRow('programs', row);
      await setRelationIds('program_events', 'program_id', saved.id!, 'event_id', relEvents);
      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm('Delete this program?')) return;
    await removeRow('programs', id);
    load();
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<Program>) => setEditing({ ...e, ...patch });
    return (
      <form onSubmit={save} className="max-w-3xl">
        <button type="button" onClick={() => setEditing(null)} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Program</h1>
        <div className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <TextField label="Title" value={e.title || ''} onChange={(v) => set({ title: v })} required />
          <TextField label="Slug" value={e.slug || ''} onChange={(v) => set({ slug: v })} placeholder="auto from title if blank" />
          <TextArea label="Summary" value={e.summary || ''} onChange={(v) => set({ summary: v })} />
          <TextField label="Sort order" type="number" value={String(e.sort_order ?? 0)} onChange={(v) => set({ sort_order: parseInt(v || '0', 10) })} />
          <ImageField label="Image" value={e.image || null} folder="programs" onChange={(url) => set({ image: url })} />
          <TextField label="Image alt text" value={e.image_alt || ''} onChange={(v) => set({ image_alt: v })} placeholder="Describe the image (accessibility & SEO)" />
          <TextField label="Image caption" value={e.image_caption || ''} onChange={(v) => set({ image_caption: v })} placeholder="Optional caption shown under the image" />
          <div>
            <label className="block text-sm font-sans font-medium text-text-heading mb-1">Body</label>
            <RichTextEditor value={e.body || ''} onChange={(html) => set({ body: html })} />
          </div>
          <MultiSelect
            label="Mapped events (their photo galleries show on this program)"
            options={allEvents.map((ev) => ({ id: ev.id, label: ev.title }))}
            selected={relEvents}
            onChange={setRelEvents}
          />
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
        <h1 className="text-2xl font-serif font-bold text-text-heading">Programs</h1>
        <Button onClick={() => openEditor(blank())}><Plus className="mr-2 w-4 h-4" /> New Program</Button>
      </div>
      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No programs yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0">
              <div className="min-w-0">
                <p className="text-sm font-sans font-medium text-text-heading truncate">{r.title}</p>
                <p className="text-xs text-text-light font-sans">{r.published ? 'Published' : 'Draft'}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => openEditor(r)} className="p-2 text-text-light hover:text-accent"><Pencil size={16} /></button>
                <button onClick={() => del(r.id)} className="p-2 text-text-light hover:text-red-500"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
