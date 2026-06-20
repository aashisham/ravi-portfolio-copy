import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow, uniqueSlug } from '../adminApi';
import { toSlug, type Tool } from '../../types/content';
import { TextField, TextArea, TagsField, Checkbox } from '../components/fields';
import { QuestionnaireBuilder } from '../components/QuestionnaireBuilder';

function blank(): Partial<Tool> {
  return {
    title: '', slug: '', description: '', route: '', tags: [], sort_order: 0, published: false,
    kind: 'questionnaire', intro: '', disclaimer: '', questions: [], result_bands: [],
  };
}

export function ToolsAdmin() {
  const [rows, setRows] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Tool> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    listAll<Tool>('tools', 'sort_order', true).then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const row = { ...editing };
    row.slug = await uniqueSlug('tools', row.slug || toSlug(row.title || ''), row.id);
    // Questionnaires are served at /selfhelp/:slug — keep route in sync so
    // anything linking via tool.route resolves correctly.
    if ((row.kind ?? 'questionnaire') === 'questionnaire') {
      row.route = `/selfhelp/${row.slug}`;
    }
    try {
      await upsertRow('tools', row);
      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm('Delete this tool?')) return;
    await removeRow('tools', id);
    load();
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<Tool>) => setEditing({ ...e, ...patch });
    const isQuestionnaire = (e.kind ?? 'questionnaire') === 'questionnaire';
    return (
      <form onSubmit={save} className="max-w-3xl">
        <button type="button" onClick={() => setEditing(null)} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Tool</h1>
        <div className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <TextField label="Title" value={e.title || ''} onChange={(v) => set({ title: v })} required />
          <TextField label="Slug" value={e.slug || ''} onChange={(v) => set({ slug: v })} placeholder="auto from title if blank" />
          <div>
            <label className="block text-sm font-sans font-medium text-text-heading mb-1">Type</label>
            <select
              value={e.kind ?? 'questionnaire'}
              onChange={(ev) => set({ kind: ev.target.value as Tool['kind'] })}
              className="w-full p-2.5 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
            >
              <option value="questionnaire">Questionnaire (scored screening at /selfhelp/:slug)</option>
              <option value="link">Link (points to a route)</option>
            </select>
          </div>
          <TextArea label="Description (shown on the toolkit card)" value={e.description || ''} onChange={(v) => set({ description: v })} />
          <div className="grid grid-cols-2 gap-4">
            {!isQuestionnaire && (
              <TextField label="Route (in-app path)" value={e.route || ''} onChange={(v) => set({ route: v })} placeholder="/selfhelp" />
            )}
            <TextField label="Sort order" type="number" value={String(e.sort_order ?? 0)} onChange={(v) => set({ sort_order: parseInt(v || '0', 10) })} />
          </div>
          <TagsField label="Tags (drive related articles & assessments)" value={e.tags || []} onChange={(v) => set({ tags: v })} />

          {isQuestionnaire && (
            <>
              <TextArea label="Intro (shown before starting)" value={e.intro || ''} onChange={(v) => set({ intro: v })} />
              <TextArea label="Disclaimer" value={e.disclaimer || ''} onChange={(v) => set({ disclaimer: v })} />
              <QuestionnaireBuilder
                questions={e.questions || []}
                onQuestions={(q) => set({ questions: q })}
                bands={e.result_bands || []}
                onBands={(b) => set({ result_bands: b })}
              />
            </>
          )}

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
        <h1 className="text-2xl font-serif font-bold text-text-heading">Tools</h1>
        <Button onClick={() => setEditing(blank())}><Plus className="mr-2 w-4 h-4" /> New Tool</Button>
      </div>
      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No tools yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0">
              <div className="min-w-0">
                <p className="text-sm font-sans font-medium text-text-heading truncate">{r.title}</p>
                <p className="text-xs text-text-light font-sans">{r.route} · {r.published ? 'Published' : 'Draft'}</p>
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
