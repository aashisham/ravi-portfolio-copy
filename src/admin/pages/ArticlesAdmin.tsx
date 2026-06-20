import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow, getRelationIds, setRelationIds, uniqueSlug } from '../adminApi';
import { toSlug, type Article, type Tool, type Service } from '../../types/content';
import { RichTextEditor } from '../components/RichTextEditor';
import { ImageField } from '../components/ImageField';
import { TextField, TextArea, TagsField, Checkbox, MultiSelect } from '../components/fields';

function blank(): Partial<Article> {
  return {
    title: '', slug: '', body: '', image: null, description: '', source: '',
    date: '', type: 'blog', original_url: '', tags: [], featured: false, published: false,
    author: '', published_at: null,
  };
}

export function ArticlesAdmin() {
  const [rows, setRows] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Article> | null>(null);
  const [saving, setSaving] = useState(false);
  const [allTools, setAllTools] = useState<Tool[]>([]);
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [relTools, setRelTools] = useState<string[]>([]);
  const [relServices, setRelServices] = useState<string[]>([]);

  const load = () => {
    setLoading(true);
    listAll<Article>('articles').then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const openEditor = async (art: Partial<Article>) => {
    setAllTools(await listAll<Tool>('tools', 'sort_order', true));
    setAllServices(await listAll<Service>('services', 'sort_order', true));
    setRelTools(art.id ? await getRelationIds('article_tools', 'article_id', art.id, 'tool_id') : []);
    setRelServices(art.id ? await getRelationIds('article_services', 'article_id', art.id, 'service_id') : []);
    setEditing(art);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const row = { ...editing };
    row.slug = await uniqueSlug('articles', row.slug || toSlug(row.title || ''), row.id);
    try {
      const saved = await upsertRow('articles', row);
      await setRelationIds('article_tools', 'article_id', saved.id!, 'tool_id', relTools);
      await setRelationIds('article_services', 'article_id', saved.id!, 'service_id', relServices);
      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm('Delete this article?')) return;
    await removeRow('articles', id);
    load();
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<Article>) => setEditing({ ...e, ...patch });
    const isBlog = e.type === 'blog';
    return (
      <form onSubmit={save} className="max-w-3xl">
        <button type="button" onClick={() => setEditing(null)} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Article</h1>
        <div className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <TextField label="Title" value={e.title || ''} onChange={(v) => set({ title: v })} required />
          <TextField label="Slug" value={e.slug || ''} onChange={(v) => set({ slug: v })} placeholder="auto-generated from title if blank" />
          <div>
            <label className="block text-sm font-sans font-medium text-text-heading mb-1">Type</label>
            <select
              value={e.type || 'blog'}
              onChange={(ev) => set({ type: ev.target.value as Article['type'] })}
              className="w-full p-2.5 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
            >
              <option value="blog">Blog (written by you, shown on this site)</option>
              <option value="article">Article (external link)</option>
              <option value="news">News (external link)</option>
              <option value="research">Research (external link)</option>
            </select>
          </div>
          <TextArea label={isBlog ? 'Excerpt (summary + SEO description)' : 'Description'} value={e.description || ''} onChange={(v) => set({ description: v })} />
          <TagsField label="Tags" value={e.tags || []} onChange={(v) => set({ tags: v })} />

          {isBlog ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <TextField label="Author" value={e.author || ''} onChange={(v) => set({ author: v })} placeholder="Dr. Ravi Raj Timasina" />
                <TextField label="Publish date" type="date" value={(e.published_at || '').slice(0, 10)} onChange={(v) => set({ published_at: v || null })} />
              </div>
              <ImageField label="Cover image" value={e.image || null} folder="blog" onChange={(url) => set({ image: url })} />
              <TextField label="Cover alt text" value={e.image_alt || ''} onChange={(v) => set({ image_alt: v })} placeholder="Describe the cover image (accessibility & SEO)" />
              <TextField label="Cover caption" value={e.image_caption || ''} onChange={(v) => set({ image_caption: v })} placeholder="Optional caption shown under the cover" />
              <div>
                <label className="block text-sm font-sans font-medium text-text-heading mb-1">Body</label>
                <RichTextEditor value={e.body || ''} onChange={(html) => set({ body: html })} />
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4">
                <TextField label="Source / publisher" value={e.source || ''} onChange={(v) => set({ source: v })} placeholder="e.g. Kathmandu Post" />
                <TextField label="Date (display)" value={e.date || ''} onChange={(v) => set({ date: v })} placeholder="2024" />
              </div>
              <TextField label="Original URL" value={e.original_url || ''} onChange={(v) => set({ original_url: v })} placeholder="https://…" />
              <ImageField label="Thumbnail image" value={e.image || null} folder="articles" onChange={(url) => set({ image: url })} />
              <TextField label="Image alt text" value={e.image_alt || ''} onChange={(v) => set({ image_alt: v })} placeholder="Describe the image (accessibility & SEO)" />
              <TextField label="Image caption" value={e.image_caption || ''} onChange={(v) => set({ image_caption: v })} placeholder="Optional caption" />
            </>
          )}
          <MultiSelect
            label="Related services (CTA at bottom of article)"
            options={allServices.map((s) => ({ id: s.id, label: s.title }))}
            selected={relServices}
            onChange={setRelServices}
          />
          <MultiSelect
            label="Related tools (CTA at bottom of article)"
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
        <h1 className="text-2xl font-serif font-bold text-text-heading">Articles</h1>
        <Button onClick={() => openEditor(blank())}><Plus className="mr-2 w-4 h-4" /> New Article</Button>
      </div>
      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No articles yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0">
              <div className="min-w-0">
                <p className="text-sm font-sans font-medium text-text-heading truncate">{r.title}</p>
                <p className="text-xs text-text-light font-sans">
                  {r.type} · {r.published ? 'Published' : 'Draft'}
                </p>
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
