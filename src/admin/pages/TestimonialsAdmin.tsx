import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ArrowLeft, Star } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow } from '../adminApi';
import { supabase } from '../../lib/supabaseClient';
import { getGoogleReviewSummary } from '../../services/content/miscContentService';
import type { Testimonial, GoogleReviewSummary } from '../../types/content';
import { TextField, TextArea, Checkbox } from '../components/fields';

function blank(): Partial<Testimonial> {
  return {
    quote: '', author: '', location: '', source: 'patient', rating: 5,
    review_date: '', avatar_url: '', featured: false, sort_order: 0, published: false,
  };
}

export function TestimonialsAdmin() {
  const [rows, setRows] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Testimonial> | null>(null);
  const [saving, setSaving] = useState(false);

  // Google summary settings
  const [summary, setSummary] = useState<GoogleReviewSummary>({ rating: 5, count: 0, url: '', review_url: '' });
  const [ratingStr, setRatingStr] = useState('5'); // raw string so decimals can be typed
  const [savingSummary, setSavingSummary] = useState(false);
  const [summaryMsg, setSummaryMsg] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    listAll<Testimonial>('testimonials', 'sort_order', true).then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);
  useEffect(() => {
    getGoogleReviewSummary().then((s) => {
      if (s) {
        setSummary(s);
        setRatingStr(String(s.rating));
      }
    });
  }, []);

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
    if (!confirm('Delete this review?')) return;
    await removeRow('testimonials', id);
    load();
  };

  const saveSummary = async () => {
    setSavingSummary(true);
    setSummaryMsg(null);
    const value = { ...summary, rating: parseFloat(ratingStr) || 0 };
    const { error } = await supabase
      .from('site_settings')
      .upsert({ key: 'google_reviews', value }, { onConflict: 'key' });
    setSavingSummary(false);
    setSummaryMsg(error ? 'Could not save.' : 'Saved.');
    setTimeout(() => setSummaryMsg(null), 2500);
  };

  if (editing) {
    const e = editing;
    const set = (patch: Partial<Testimonial>) => setEditing({ ...e, ...patch });
    return (
      <form onSubmit={save} className="max-w-2xl">
        <button type="button" onClick={() => setEditing(null)} className="text-sm text-text-light hover:text-accent inline-flex items-center mb-4 font-sans">
          <ArrowLeft className="mr-1 w-4 h-4" /> Back to list
        </button>
        <h1 className="text-2xl font-serif font-bold text-text-heading mb-6">{e.id ? 'Edit' : 'New'} Review</h1>
        <div className="bg-white rounded-xl shadow-card p-6 space-y-5">
          <TextArea label="Quote" value={e.quote || ''} onChange={(v) => set({ quote: v })} rows={4} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField label="Author" value={e.author || ''} onChange={(v) => set({ author: v })} required />
            <TextField label="Location" value={e.location || ''} onChange={(v) => set({ location: v })} placeholder="Pokhara" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-sans font-medium text-text-heading mb-1">Source</label>
              <select
                value={e.source ?? 'patient'}
                onChange={(ev) => set({ source: ev.target.value as Testimonial['source'] })}
                className="w-full p-2.5 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
              >
                <option value="patient">Patient testimonial</option>
                <option value="google">Google review</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-sans font-medium text-text-heading mb-1">Rating</label>
              <select
                value={e.rating == null ? '' : String(e.rating)}
                onChange={(ev) => set({ rating: ev.target.value === '' ? null : parseInt(ev.target.value, 10) })}
                className="w-full p-2.5 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
              >
                <option value="">No rating</option>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n === 1 ? '' : 's'}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField label="Review date (display)" value={e.review_date || ''} onChange={(v) => set({ review_date: v })} placeholder="2 weeks ago" />
            <TextField label="Avatar URL (optional)" value={e.avatar_url || ''} onChange={(v) => set({ avatar_url: v })} placeholder="https://…" />
          </div>
          <TextField label="Sort order" type="number" value={String(e.sort_order ?? 0)} onChange={(v) => set({ sort_order: parseInt(v || '0', 10) })} />
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Checkbox label="Featured (show on homepage)" checked={!!e.featured} onChange={(v) => set({ featured: v })} />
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
        <h1 className="text-2xl font-serif font-bold text-text-heading">Reviews</h1>
        <Button onClick={() => setEditing(blank())}><Plus className="mr-2 w-4 h-4" /> New Review</Button>
      </div>

      {/* Google summary settings */}
      <div className="bg-white rounded-xl shadow-card p-6 mb-6">
        <h2 className="text-lg font-serif font-bold text-text-heading mb-1">Google reviews summary</h2>
        <p className="text-xs text-text-light font-sans mb-4">Shown as the badge above the homepage reviews. Update these to match your Google profile.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Rating (e.g. 4.9)" value={ratingStr} onChange={setRatingStr} placeholder="4.9" />
          <TextField label="Total reviews" type="number" value={String(summary.count)} onChange={(v) => setSummary({ ...summary, count: parseInt(v || '0', 10) })} />
          <TextField label="Google profile URL (read all reviews)" value={summary.url} onChange={(v) => setSummary({ ...summary, url: v })} />
          <TextField label="Leave-a-review URL (write dialog)" value={summary.review_url || ''} onChange={(v) => setSummary({ ...summary, review_url: v })} />
        </div>
        <div className="flex items-center gap-3 mt-4">
          <Button type="button" onClick={saveSummary} disabled={savingSummary} className="text-sm">
            {savingSummary ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Saving…</> : 'Save summary'}
          </Button>
          {summaryMsg && <span className="text-xs text-sage-dark font-sans">{summaryMsg}</span>}
        </div>
      </div>

      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No reviews yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0">
              <div className="min-w-0">
                <p className="text-sm font-sans text-text-heading truncate">“{r.quote}”</p>
                <p className="text-xs text-text-light font-sans flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  {r.author}{r.location ? `, ${r.location}` : ''}
                  <span>·</span>
                  <span className="capitalize">{r.source}</span>
                  {r.rating != null && <span className="inline-flex items-center gap-0.5 text-amber-500"><Star size={11} className="fill-amber-500" />{r.rating}</span>}
                  <span>·</span>
                  {r.featured ? 'Featured' : 'Not featured'}
                  <span>·</span>
                  {r.published ? 'Published' : 'Draft'}
                </p>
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
