/**
 * Admin editor for a questionnaire screening: per-question options (each
 * carrying points) and the result bands that map a total score to a result.
 */
import { Plus, Trash2, Copy } from 'lucide-react';
import { maxScore } from '../../lib/screening';
import type { ToolQuestion, ToolOption, ToolResultBand } from '../../types/content';

const newId = () => crypto.randomUUID();
const input =
  'w-full p-2 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm';

interface Props {
  questions: ToolQuestion[];
  onQuestions: (q: ToolQuestion[]) => void;
  bands: ToolResultBand[];
  onBands: (b: ToolResultBand[]) => void;
}

export function QuestionnaireBuilder({ questions, onQuestions, bands, onBands }: Props) {
  const max = maxScore(questions);

  // ── Question helpers ──
  const addQuestion = () =>
    onQuestions([
      ...questions,
      { id: newId(), text: '', options: [{ id: newId(), label: '', points: 0 }] },
    ]);

  const updateQuestion = (qid: string, patch: Partial<ToolQuestion>) =>
    onQuestions(questions.map((q) => (q.id === qid ? { ...q, ...patch } : q)));

  const removeQuestion = (qid: string) => onQuestions(questions.filter((q) => q.id !== qid));

  const addOption = (qid: string) =>
    onQuestions(
      questions.map((q) =>
        q.id === qid ? { ...q, options: [...q.options, { id: newId(), label: '', points: 0 }] } : q
      )
    );

  const updateOption = (qid: string, oid: string, patch: Partial<ToolOption>) =>
    onQuestions(
      questions.map((q) =>
        q.id === qid
          ? { ...q, options: q.options.map((o) => (o.id === oid ? { ...o, ...patch } : o)) }
          : q
      )
    );

  const removeOption = (qid: string, oid: string) =>
    onQuestions(
      questions.map((q) =>
        q.id === qid ? { ...q, options: q.options.filter((o) => o.id !== oid) } : q
      )
    );

  // Copy one question's options (with fresh ids) onto every question.
  const applyOptionsToAll = (qid: string) => {
    const source = questions.find((q) => q.id === qid);
    if (!source) return;
    onQuestions(
      questions.map((q) => ({
        ...q,
        options: source.options.map((o) => ({ id: newId(), label: o.label, points: o.points })),
      }))
    );
  };

  // ── Band helpers ──
  const addBand = () =>
    onBands([...bands, { min: 0, max: 0, label: '', suggestion: '' }]);
  const updateBand = (i: number, patch: Partial<ToolResultBand>) =>
    onBands(bands.map((b, idx) => (idx === i ? { ...b, ...patch } : b)));
  const removeBand = (i: number) => onBands(bands.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-8">
      {/* Questions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-sans font-bold text-text-heading">Questions</h3>
          <span className="text-xs text-text-light font-sans">Max possible score: <strong>{max}</strong></span>
        </div>

        <div className="space-y-4">
          {questions.map((q, qi) => (
            <div key={q.id} className="border-2 border-gray-100 rounded-xl p-4 bg-cream/30">
              <div className="flex items-start gap-2 mb-3">
                <span className="text-xs font-sans font-bold text-text-light mt-2.5 w-5">{qi + 1}.</span>
                <textarea
                  value={q.text}
                  onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                  placeholder="Question text"
                  rows={2}
                  className={`${input} resize-y`}
                />
                <button type="button" onClick={() => removeQuestion(q.id)} className="text-text-light hover:text-red-500 mt-2 flex-shrink-0" title="Remove question">
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Options */}
              <div className="pl-7 space-y-2">
                {q.options.map((o) => (
                  <div key={o.id} className="flex items-center gap-2">
                    <input
                      value={o.label}
                      onChange={(e) => updateOption(q.id, o.id, { label: e.target.value })}
                      placeholder="Option label"
                      className={input}
                    />
                    <input
                      type="number"
                      value={String(o.points)}
                      onChange={(e) => updateOption(q.id, o.id, { points: parseInt(e.target.value || '0', 10) })}
                      title="Points"
                      className="w-20 p-2 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm text-center flex-shrink-0"
                    />
                    <button type="button" onClick={() => removeOption(q.id, o.id)} className="text-text-light hover:text-red-500 flex-shrink-0" title="Remove option">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <div className="flex items-center gap-3 pt-1">
                  <button type="button" onClick={() => addOption(q.id)} className="text-xs text-accent font-sans font-medium inline-flex items-center hover:underline">
                    <Plus size={14} className="mr-1" /> Add option
                  </button>
                  {questions.length > 1 && (
                    <button type="button" onClick={() => applyOptionsToAll(q.id)} className="text-xs text-text-light font-sans inline-flex items-center hover:text-accent" title="Copy these options to every question">
                      <Copy size={13} className="mr-1" /> Apply to all questions
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={addQuestion} className="mt-3 text-sm text-accent font-sans font-medium inline-flex items-center hover:underline">
          <Plus size={16} className="mr-1" /> Add question
        </button>
      </div>

      {/* Result bands */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-sans font-bold text-text-heading">Result bands</h3>
        </div>
        <p className="text-xs text-text-light font-sans mb-3">
          Map a total score range to a result. Cover 0–{max}. <strong>Label</strong> is the exact result case; <strong>suggestion</strong> is the brief advice shown with it.
        </p>

        <div className="space-y-3">
          {bands.map((b, i) => (
            <div key={i} className="border-2 border-gray-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <input type="number" value={String(b.min)} onChange={(e) => updateBand(i, { min: parseInt(e.target.value || '0', 10) })} placeholder="Min" className="w-20 p-2 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm text-center" />
                <span className="text-text-light text-sm">to</span>
                <input type="number" value={String(b.max)} onChange={(e) => updateBand(i, { max: parseInt(e.target.value || '0', 10) })} placeholder="Max" className="w-20 p-2 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm text-center" />
                <input value={b.label} onChange={(e) => updateBand(i, { label: e.target.value })} placeholder="Result label (e.g. Moderate anxiety)" className={input} />
                <button type="button" onClick={() => removeBand(i)} className="text-text-light hover:text-red-500 flex-shrink-0" title="Remove band">
                  <Trash2 size={16} />
                </button>
              </div>
              <textarea value={b.suggestion} onChange={(e) => updateBand(i, { suggestion: e.target.value })} placeholder="Brief suggestion / recommendation" rows={2} className={`${input} resize-y`} />
            </div>
          ))}
        </div>

        <button type="button" onClick={addBand} className="mt-3 text-sm text-accent font-sans font-medium inline-flex items-center hover:underline">
          <Plus size={16} className="mr-1" /> Add result band
        </button>
      </div>
    </div>
  );
}
