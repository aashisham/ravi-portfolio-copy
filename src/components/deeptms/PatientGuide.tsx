import { useState } from 'react';
import clsx from 'clsx';
import { Printer, ShieldAlert, ShieldCheck, Check } from 'lucide-react';
import { CLINIC, NEED, PREP_CHECKLIST, SAFETY, SESSION_TIMELINE } from './content';

const TABS = [
  { id: 'need', label: 'Understanding the need' },
  { id: 'prep', label: 'Pre-procedure checklist' },
  { id: 'safety', label: 'Safety & contraindications' },
  { id: 'session', label: 'Session-by-session guide' },
] as const;
type TabId = (typeof TABS)[number]['id'];

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

/** Opens a clean, printable copy of the checklist in a new window. */
function printChecklist() {
  const w = window.open('', '_blank', 'width=720,height=900');
  if (!w) return;
  const items = PREP_CHECKLIST.map(
    (i) => `<li><span class="box"></span><div><strong>${escapeHtml(i.title)}</strong><p>${escapeHtml(i.body)}</p></div></li>`
  ).join('');
  w.document.write(`<!DOCTYPE html><html><head><title>Deep TMS preparation checklist</title>
<style>
  body{font-family:Inter,Arial,sans-serif;color:#4A3B32;padding:32px;max-width:640px;margin:auto}
  h1{font-size:20px;margin:0 0 4px} .sub{color:#6B5A4E;font-size:13px;margin:0 0 24px}
  ul{list-style:none;padding:0} li{display:flex;gap:12px;margin-bottom:16px}
  .box{flex:none;width:16px;height:16px;border:2px solid #bd4488;border-radius:3px;margin-top:2px}
  p{margin:4px 0 0;font-size:13px;color:#6B5A4E;line-height:1.5} strong{font-size:14px}
  footer{margin-top:24px;font-size:12px;color:#A39183;border-top:1px solid #eee;padding-top:12px}
</style></head><body>
<h1>Deep TMS pre-procedure preparation checklist</h1>
<p class="sub">Review and check off each item before arriving at ${escapeHtml(CLINIC.name)}.</p>
<ul>${items}</ul>
<footer>${escapeHtml(CLINIC.name)} · ${escapeHtml(CLINIC.address)} · ${escapeHtml(CLINIC.phoneDisplay)}</footer>
</body></html>`);
  w.document.close();
  w.focus();
  w.print();
}

export function PatientGuide() {
  const [tab, setTab] = useState<TabId>('need');
  const [checked, setChecked] = useState<boolean[]>(() => PREP_CHECKLIST.map(() => false));
  const done = checked.filter(Boolean).length;

  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden">
      <div role="tablist" aria-label="Patient guide" className="grid grid-cols-2 lg:grid-cols-4 border-b border-gray-100">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={clsx(
              'px-4 py-3.5 text-xs sm:text-sm font-sans font-semibold text-left transition-colors border-b-2',
              tab === t.id ? 'border-accent text-accent bg-accent/5' : 'border-transparent text-text-body hover:bg-cream'
            )}
          >
            <span className="text-text-light mr-1">{i + 1}.</span> {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="p-6 md:p-8">
        {tab === 'need' && (
          <div>
            <h3 className="text-xl font-serif font-bold text-text-heading mb-4">{NEED.title}</h3>
            {NEED.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="text-sm text-text-body font-sans leading-relaxed mb-3">{p}</p>
            ))}
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              {NEED.cards.map((c) => (
                <div key={c.title} className="bg-cream rounded-xl p-5">
                  <h4 className="text-sm font-serif font-bold text-accent mb-2">{c.title}</h4>
                  <p className="text-xs text-text-body font-sans leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'prep' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-xl font-serif font-bold text-text-heading mb-1">Pre-procedure patient preparation checklist</h3>
                <p className="text-sm text-text-body font-sans">Review and check off each preparation item before arriving at Index Speciality Clinic, Pokhara.</p>
              </div>
              <button
                type="button"
                onClick={printChecklist}
                className="inline-flex items-center gap-2 text-xs font-sans font-semibold text-accent border border-accent/40 rounded-lg px-3 py-2 hover:bg-accent/5 flex-shrink-0"
              >
                <Printer className="w-4 h-4" /> Print checklist
              </button>
            </div>
            <ul className="space-y-3">
              {PREP_CHECKLIST.map((item, i) => (
                <li key={item.title}>
                  <label className={clsx(
                    'flex items-start gap-3 rounded-xl p-4 cursor-pointer transition-colors border',
                    checked[i] ? 'bg-svc-green/60 border-svc-green-icon/30' : 'bg-cream border-transparent hover:border-accent/20'
                  )}>
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={checked[i]}
                      onChange={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
                    />
                    <span className={clsx(
                      'mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 peer-focus-visible:ring-2 peer-focus-visible:ring-accent',
                      checked[i] ? 'bg-svc-green-icon border-svc-green-icon text-white' : 'border-accent/50 bg-white'
                    )}>
                      {checked[i] && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span>
                      <span className="block text-sm font-sans font-semibold text-text-heading">{item.title}</span>
                      <span className="block text-xs text-text-body font-sans leading-relaxed mt-1">{item.body}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-sans text-text-light" aria-live="polite">
              Completed: <span className="font-semibold text-accent">{done}</span> of {PREP_CHECKLIST.length} preparation steps
            </p>
          </div>
        )}

        {tab === 'safety' && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-svc-green-icon" />
                <h3 className="text-lg font-serif font-bold text-text-heading">{SAFETY.title}</h3>
              </div>
              <p className="text-sm text-text-body font-sans leading-relaxed mb-4">{SAFETY.intro}</p>
              <ul className="space-y-3">
                {SAFETY.sensations.map((s) => (
                  <li key={s.label} className="text-sm font-sans text-text-body leading-relaxed">
                    <strong className="text-text-heading">{s.label}:</strong> {s.body}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-svc-pink/60 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="w-5 h-5 text-svc-pink-icon" />
                <h3 className="text-lg font-serif font-bold text-text-heading">Absolute contraindications</h3>
              </div>
              <p className="text-sm text-text-body font-sans leading-relaxed mb-4">{SAFETY.contraIntro}</p>
              <ul className="space-y-2">
                {SAFETY.contraindications.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm font-sans text-text-body">
                    <span className="w-1.5 h-1.5 rounded-full bg-svc-pink-icon mt-2 flex-shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tab === 'session' && (
          <ol className="relative border-l-2 border-accent/20 ml-4 space-y-8">
            {SESSION_TIMELINE.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.title} className="pl-8 relative">
                  <span className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-white border-2 border-accent/40 flex items-center justify-center text-accent">
                    <Icon className="w-4 h-4" />
                  </span>
                  <p className="text-[11px] uppercase tracking-widest text-accent font-sans font-semibold">{s.when}</p>
                  <h4 className="text-base font-serif font-bold text-text-heading mt-1 mb-1.5">{s.title}</h4>
                  <p className="text-sm text-text-body font-sans leading-relaxed">{s.body}</p>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
