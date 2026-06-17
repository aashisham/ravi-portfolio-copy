import { useEffect, useMemo, useState } from 'react';
import { Loader2, Trash2, Save, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow, removeRow } from '../adminApi';
import { LEAD_STATUS_LABELS, type ContactSubmission, type LeadStatus } from '../../types/content';

const STATUS_STYLES: Record<LeadStatus, string> = {
  new: 'bg-blue-100 text-blue-700',
  need_follow_up: 'bg-amber-100 text-amber-700',
  followed_up: 'bg-green-100 text-green-700',
  closed: 'bg-gray-200 text-gray-600',
};

const STATUSES = Object.keys(LEAD_STATUS_LABELS) as LeadStatus[];

export function SubmissionsAdmin() {
  const [rows, setRows] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
  const [filter, setFilter] = useState<LeadStatus | 'all'>('all');
  const [savingId, setSavingId] = useState<string | null>(null);
  // Local edits keyed by row id, applied on Save.
  const [draft, setDraft] = useState<Record<string, Partial<ContactSubmission>>>({});

  const load = () => {
    setLoading(true);
    listAll<ContactSubmission>('contact_submissions').then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length };
    for (const s of STATUSES) c[s] = rows.filter((r) => r.status === s).length;
    return c;
  }, [rows]);

  const visible = filter === 'all' ? rows : rows.filter((r) => r.status === filter);

  const edit = (id: string, patch: Partial<ContactSubmission>) =>
    setDraft((d) => ({ ...d, [id]: { ...d[id], ...patch } }));

  const fieldOf = <K extends keyof ContactSubmission>(s: ContactSubmission, key: K): ContactSubmission[K] =>
    (draft[s.id]?.[key] ?? s[key]) as ContactSubmission[K];

  const save = async (s: ContactSubmission) => {
    const patch = draft[s.id];
    if (!patch) return;
    setSavingId(s.id);
    try {
      await upsertRow('contact_submissions', { id: s.id, read: true, ...patch });
      setDraft((d) => { const next = { ...d }; delete next[s.id]; return next; });
      load();
    } finally {
      setSavingId(null);
    }
  };

  const del = async (id: string) => {
    if (!confirm('Delete this submission?')) return;
    await removeRow('contact_submissions', id);
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-serif font-bold text-text-heading mb-4">Contact Submissions</h1>

      {/* Status filter tabs */}
      <div className="flex flex-wrap gap-2 mb-5">
        {(['all', ...STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={clsx(
              'px-3 py-1.5 rounded-full text-xs font-sans font-medium transition-colors',
              filter === s ? 'bg-accent text-white' : 'bg-white text-text-body hover:bg-cream border border-gray-100'
            )}
          >
            {s === 'all' ? 'All' : LEAD_STATUS_LABELS[s]} <span className="opacity-60">({counts[s] ?? 0})</span>
          </button>
        ))}
      </div>

      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {visible.length === 0 && <p className="p-6 text-sm text-text-light font-sans">No submissions here.</p>}
          {visible.map((s) => (
            <div key={s.id} className="border-b border-gray-100 last:border-0">
              <button onClick={() => setOpenId(openId === s.id ? null : s.id)} className="w-full flex items-center justify-between px-5 py-3 text-left">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={clsx('px-2 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wide flex-shrink-0', STATUS_STYLES[s.status])}>
                    {LEAD_STATUS_LABELS[s.status]}
                  </span>
                  <div className="min-w-0">
                    <p className={clsx('text-sm font-sans truncate', s.read ? 'text-text-body' : 'font-semibold text-text-heading')}>
                      {s.subject || '(no subject)'} — {s.name}
                    </p>
                    <p className="text-xs text-text-light font-sans">{s.email} · {new Date(s.created_at).toLocaleString()}</p>
                  </div>
                </div>
                <ChevronDown className={clsx('w-4 h-4 text-text-light flex-shrink-0 transition-transform', openId === s.id && 'rotate-180')} />
              </button>

              {openId === s.id && (
                <div className="px-5 pb-5 pl-5 space-y-4">
                  {s.phone && <p className="text-sm font-sans text-text-body"><span className="text-text-light">Phone:</span> {s.phone}</p>}
                  <p className="text-sm font-sans text-text-body whitespace-pre-wrap bg-cream rounded-lg p-3">{s.message}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-sans font-medium text-text-heading mb-1">Status</label>
                      <select
                        value={fieldOf(s, 'status')}
                        onChange={(e) => edit(s.id, { status: e.target.value as LeadStatus })}
                        className="w-full p-2 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
                      >
                        {STATUSES.map((st) => <option key={st} value={st}>{LEAD_STATUS_LABELS[st]}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-sans font-medium text-text-heading mb-1">Follow-up date</label>
                      <input
                        type="date"
                        value={fieldOf(s, 'follow_up_date') || ''}
                        onChange={(e) => edit(s.id, { follow_up_date: e.target.value || null })}
                        className="w-full p-2 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-sans font-medium text-text-heading mb-1">Remarks / internal notes</label>
                    <textarea
                      rows={3}
                      value={fieldOf(s, 'remarks') || ''}
                      onChange={(e) => edit(s.id, { remarks: e.target.value })}
                      placeholder="e.g. Called on 12 Jun, scheduled consult for next week."
                      className="w-full p-2 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm resize-y"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <Button onClick={() => save(s)} disabled={!draft[s.id] || savingId === s.id} className="text-sm">
                      {savingId === s.id ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Saving…</> : <><Save className="mr-2 w-4 h-4" /> Save</>}
                    </Button>
                    <button onClick={() => del(s.id)} className="text-sm text-text-light hover:text-red-500 inline-flex items-center font-sans">
                      <Trash2 size={15} className="mr-1" /> Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
