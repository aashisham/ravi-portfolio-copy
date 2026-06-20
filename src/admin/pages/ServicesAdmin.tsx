import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import {
  listAll, upsertRow, removeRow,
  getServiceRelations, setServiceArticles, setServiceTools, uniqueSlug,
} from '../adminApi';
import { toSlug, type Service, type Article, type Tool } from '../../types/content';
import { RichTextEditor } from '../components/RichTextEditor';
import { ImageField } from '../components/ImageField';
import { TextField, TextArea, Checkbox, MultiSelect } from '../components/fields';

function blank(): Partial<Service> {
  return { title: '', slug: '', summary: '', body: '', hero_image: null, icon: '', featured: false, sort_order: 0, published: false };
}

export function ServicesAdmin() {
  const [rows, setRows] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Service> | null>(null);
  const [saving, setSaving] = useState(false);

  // Relation options + current selections
  const [allArticles, setAllArticles] = useState<Article[]>([]);
  const [allTools, setAllTools] = useState<Tool[]>([]);
  const [relArticles, setRelArticles] = useState<string[]>([]);
  const [relTools, setRelTools] = useState<string[]>([]);

  const load = () => {
    setLoading(true);
    listAll<Service>('services', 'sort_order', true).then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const openEditor = async (svc: Partial<Service>) => {
    setAllArticles(await listAll<Article>('articles'));
    setAllTools(await listAll<Tool>('tools'));
    if (svc.id) {
      const rel = await getServiceRelations(svc.id);
      setRelArticles(rel.articleIds);
      setRelTools(rel.toolIds);
    } else {
      setRelArticles([]);
      setRelTools([]);
    }
    setEditing(svc);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const row = { ...editing };
    row.slug = await uniqueSlug('services', row.slug || toSlug(row.title || ''), row.id);
    try {
      const saved = await upsertRow('services', row);
      await setServiceArticles(saved.id!, relArticles);
      await setServiceTools(saved.id!, relTools);
      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    await removeRow('services', id);
    load();
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<Service>) => setEditing({ ...e, ...patch });
    return (
      <form onSubmit={save} className="max-w-3xl">
        <button type="button" onClick={() => setEditing(null)} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Service</h1>
        <div className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <TextField label="Title" value={e.title || ''} onChange={(v) => set({ title: v })} required />
          <TextField label="Slug" value={e.slug || ''} onChange={(v) => set({ slug: v })} placeholder="auto from title if blank" />
          <TextArea label="Summary" value={e.summary || ''} onChange={(v) => set({ summary: v })} />
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Icon (lucide name)" value={e.icon || ''} onChange={(v) => set({ icon: v })} placeholder="Brain" />
            <TextField label="Sort order" type="number" value={String(e.sort_order ?? 0)} onChange={(v) => set({ sort_order: parseInt(v || '0', 10) })} />
          </div>
          <ImageField label="Hero image" value={e.hero_image || null} folder="services" onChange={(url) => set({ hero_image: url })} />
          <TextField label="Image alt text" value={e.image_alt || ''} onChange={(v) => set({ image_alt: v })} placeholder="Describe the image (accessibility & SEO)" />
          <TextField label="Image caption" value={e.image_caption || ''} onChange={(v) => set({ image_caption: v })} placeholder="Optional caption shown under the image" />
          <div>
            <label className="block text-sm font-sans font-medium text-text-heading mb-1">Body</label>
            <RichTextEditor value={e.body || ''} onChange={(html) => set({ body: html })} />
          </div>
          <MultiSelect
            label="Related articles"
            options={allArticles.map((a) => ({ id: a.id, label: a.title }))}
            selected={relArticles}
            onChange={setRelArticles}
          />
          <MultiSelect
            label="Related tools"
            options={allTools.map((t) => ({ id: t.id, label: t.title }))}
            selected={relTools}
            onChange={setRelTools}
          />
          <Checkbox label="Featured (show on homepage)" checked={!!e.featured} onChange={(v) => set({ featured: v })} />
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
        <h1 className="text-2xl font-serif font-bold text-text-heading">Services</h1>
        <Button onClick={() => openEditor(blank())}><Plus className="mr-2 w-4 h-4" /> New Service</Button>
      </div>
      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No services yet.</p>}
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
