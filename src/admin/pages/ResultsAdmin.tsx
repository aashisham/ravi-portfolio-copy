import { useEffect, useMemo, useState } from 'react';
import { Loader2, Download } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../../components/ui/Button';
import { listAll, upsertRow } from '../adminApi';
import { LEAD_STATUS_LABELS, type AssessmentResult, type LeadStatus } from '../../types/content';

const STATUSES = Object.keys(LEAD_STATUS_LABELS) as LeadStatus[];

const GENDER_LABEL: Record<string, string> = { male: 'Male', female: 'Female', other: 'Others' };
const genderLabel = (g: string | null) => (g ? GENDER_LABEL[g] ?? g : '');

function toCsv(rows: AssessmentResult[]): string {
  const header = ['created_at', 'tool_slug', 'email', 'age', 'gender', 'score', 'risk_level', 'status', 'remarks', 'answers'];
  const lines = rows.map((r) =>
    [r.created_at, r.tool_slug, r.email ?? '', r.age ?? '', genderLabel(r.gender), r.score ?? '', r.risk_level ?? '', r.status, r.remarks ?? '', JSON.stringify(r.answers)]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(',')
  );
  return [header.join(','), ...lines].join('\n');
}

export function ResultsAdmin() {
  const [rows, setRows] = useState<AssessmentResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
  const [remarkDraft, setRemarkDraft] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    listAll<AssessmentResult>('assessment_results').then((r) => { setRows(r); setLoading(false); });
  };
  useEffect(load, []);

  const exportCsv = () => {
    const blob = new Blob([toCsv(rows)], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'assessment-results.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const setStatus = async (r: AssessmentResult, status: LeadStatus) => {
    await upsertRow('assessment_results', { id: r.id, status });
    setRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, status } : x)));
  };

  const saveRemarks = async (r: AssessmentResult) => {
    setSavingId(r.id);
    try {
      const remarks = remarkDraft[r.id] ?? r.remarks ?? '';
      await upsertRow('assessment_results', { id: r.id, remarks });
      setRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, remarks } : x)));
    } finally {
      setSavingId(null);
    }
  };

  const highRisk = useMemo(() => rows.filter((r) => (r.score ?? 0) >= 3).length, [rows]);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-serif font-bold text-text-heading">Assessment Results</h1>
        {rows.length > 0 && (
          <Button variant="outline" onClick={exportCsv}><Download className="mr-2 w-4 h-4" /> Export CSV</Button>
        )}
      </div>
      <p className="text-sm text-text-light font-sans mb-6">{rows.length} total · {highRisk} flagged as probable anxiety (score ≥ 3)</p>

      {loading ? (
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      ) : rows.length === 0 ? (
        <div className="bg-white rounded-xl shadow-card p-6 text-sm text-text-light font-sans">No results yet.</div>
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          {rows.map((r) => (
            <div key={r.id} className="border-b border-gray-100 last:border-0">
              <div className="flex items-center justify-between px-5 py-3 gap-4">
                <button onClick={() => setOpenId(openId === r.id ? null : r.id)} className="min-w-0 text-left flex-grow">
                  <p className="text-sm font-sans font-medium text-text-heading truncate">
                    {r.email || '(no email)'}
                    <span className={clsx('ml-2 text-xs font-bold', (r.score ?? 0) >= 3 ? 'text-amber-600' : 'text-green-600')}>
                      {r.tool_slug} · {r.score ?? '—'} · {r.risk_level}
                    </span>
                  </p>
                  <p className="text-xs text-text-light font-sans">{[r.age ? `Age ${r.age}` : null, genderLabel(r.gender) || null].filter(Boolean).join(' · ')}{(r.age || r.gender) ? ' · ' : ''}{new Date(r.created_at).toLocaleString()}</p>
                </button>
                <select
                  value={r.status}
                  onChange={(e) => setStatus(r, e.target.value as LeadStatus)}
                  className="p-1.5 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-xs flex-shrink-0"
                >
                  {STATUSES.map((st) => <option key={st} value={st}>{LEAD_STATUS_LABELS[st]}</option>)}
                </select>
              </div>
              {openId === r.id && (
                <div className="px-5 pb-5 space-y-3">
                  <p className="text-xs font-sans text-text-light">Answers: <code className="text-text-body">{JSON.stringify(r.answers)}</code></p>
                  <div>
                    <label className="block text-xs font-sans font-medium text-text-heading mb-1">Remarks / internal notes</label>
                    <textarea
                      rows={3}
                      value={remarkDraft[r.id] ?? r.remarks ?? ''}
                      onChange={(e) => setRemarkDraft((d) => ({ ...d, [r.id]: e.target.value }))}
                      className="w-full p-2 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm resize-y"
                    />
                  </div>
                  <Button onClick={() => saveRemarks(r)} disabled={savingId === r.id} className="text-sm">
                    {savingId === r.id ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Saving…</> : 'Save notes'}
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
