import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft, X, Star } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow } from '../adminApi';
import { supabase } from '../../lib/supabaseClient';
import type { EventItem, EventPhoto } from '../../types/content';
import { ImageField } from '../components/ImageField';
import { TextField, TextArea, Checkbox } from '../components/fields';

function blank(): Partial<EventItem> {
  return { title: '', event_date: null, description: '', sort_order: 0, published: false };
}

export function EventsAdmin() {
  const [rows, setRows] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<EventItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [photos, setPhotos] = useState<EventPhoto[]>([]);

  const load = () => {
    setLoading(true);
    listAll<EventItem>('events', 'event_date', false).then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const loadPhotos = useCallback(async (eventId: string) => {
    const { data } = await supabase
      .from('event_photos')
      .select('*')
      .eq('event_id', eventId)
      .order('sort_order', { ascending: true });
    setPhotos((data ?? []) as EventPhoto[]);
  }, []);

  const openEditor = async (evt: Partial<EventItem>) => {
    setPhotos([]);
    setEditing(evt);
    if (evt.id) await loadPhotos(evt.id);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const saved = await upsertRow<Partial<EventItem>>('events', { ...editing });
      // Newly created event: switch into edit mode so photos can be added.
      if (!editing.id && saved.id) {
        setEditing(saved);
        await loadPhotos(saved.id);
      } else {
        setEditing(null);
        load();
      }
    } finally {
      setSaving(false);
    }
  };

  const addPhoto = async (url: string | null) => {
    if (!url || !editing?.id) return;
    await upsertRow('event_photos', {
      event_id: editing.id,
      image_url: url,
      caption: '',
      alt_text: '',
      sort_order: photos.length,
    });
    await loadPhotos(editing.id);
  };

  // Update alt text locally as the admin types; persist on blur.
  const setAltLocal = (id: string, alt_text: string) =>
    setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, alt_text } : p)));

  const saveAlt = async (p: EventPhoto) => {
    await upsertRow('event_photos', { id: p.id, alt_text: p.alt_text ?? '' });
  };

  const removePhoto = async (id: string) => {
    await removeRow('event_photos', id);
    if (editing?.id) await loadPhotos(editing.id);
  };

  const toggleFeatured = async (p: EventPhoto) => {
    await upsertRow('event_photos', { id: p.id, featured: !p.featured });
    if (editing?.id) await loadPhotos(editing.id);
  };

  const del = async (id: string) => {
    if (!confirm('Delete this event and its photos?')) return;
    await removeRow('events', id);
    load();
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<EventItem>) => setEditing({ ...e, ...patch });
    return (
      <div className="max-w-3xl">
        <button type="button" onClick={() => { setEditing(null); load(); }} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Event</h1>
        <form onSubmit={save} className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <TextField label="Title" value={e.title || ''} onChange={(v) => set({ title: v })} required />
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Date" type="date" value={e.event_date || ''} onChange={(v) => set({ event_date: v })} />
            <TextField label="Sort order" type="number" value={String(e.sort_order ?? 0)} onChange={(v) => set({ sort_order: parseInt(v || '0', 10) })} />
          </div>
          <TextArea label="Description" value={e.description || ''} onChange={(v) => set({ description: v })} />
          <Checkbox label="Published" checked={!!e.published} onChange={(v) => set({ published: v })} />
          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Saving…</> : 'Save'}
            </Button>
            <Button type="button" variant="ghost" onClick={() => { setEditing(null); load(); }}>Cancel</Button>
          </div>
        </form>

        {/* Photo gallery — only after the event has been saved */}
        {e.id && (
          <div className="bg-white rounded-xl shadow-card p-6 mt-6">
            <h2 className="text-lg font-serif font-bold text-text-heading mb-4">Photos</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
              {photos.map((p) => (
                <div key={p.id}>
                  <div className="relative">
                    <img src={p.image_url} alt={p.alt_text || p.caption || ''} className="w-full h-28 object-cover rounded-lg border border-gray-200" />
                    <button
                      type="button"
                      title={p.featured ? 'Featured on homepage' : 'Feature on homepage'}
                      onClick={() => toggleFeatured(p)}
                      className="absolute top-1 left-1 bg-white/90 rounded-full p-1 shadow border border-gray-200 hover:scale-110 transition-transform"
                    >
                      <Star size={14} className={p.featured ? 'text-amber-500 fill-amber-500' : 'text-text-light'} />
                    </button>
                    <button
                      type="button"
                      onClick={() => removePhoto(p.id)}
                      className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow border border-gray-200 text-text-light hover:text-red-500"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={p.alt_text || ''}
                    onChange={(e) => setAltLocal(p.id, e.target.value)}
                    onBlur={() => saveAlt(p)}
                    placeholder="Alt text (describe the image)"
                    title="Alt text — used for accessibility and SEO"
                    className="mt-1.5 w-full text-xs font-sans px-2 py-1 rounded-md border border-gray-200 focus:border-accent focus:outline-none"
                  />
                </div>
              ))}
            </div>
            <ImageField label="Add photo" value={null} folder="events" onChange={addPhoto} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-bold text-text-heading">Events</h1>
        <Button onClick={() => openEditor(blank())}><Plus className="mr-2 w-4 h-4" /> New Event</Button>
      </div>
      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No events yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0">
              <div className="min-w-0">
                <p className="text-sm font-sans font-medium text-text-heading truncate">{r.title}</p>
                <p className="text-xs text-text-light font-sans">{r.event_date || 'No date'} · {r.published ? 'Published' : 'Draft'}</p>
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
