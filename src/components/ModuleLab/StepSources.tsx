import { useState } from 'react';
import { ArrowRight, BookOpen, Eye, HelpCircle, Lightbulb, Volume2 } from 'lucide-react';
import type { CivicSource } from '../../types';
import { useSpeech } from '../../services/speechService';

interface StepSourcesProps {
  sources: CivicSource[];
  onComplete: () => void;
}

export function StepSources({ sources, onComplete }: StepSourcesProps) {
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const { speak } = useSpeech();

  const toggleQuestion = (key: string) => {
    setCheckedQuestions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">
            Βήμα 1: Μελέτη Πρωτογενούς Πηγής
          </h3>
          <p className="text-xs text-slate-600">
            Διάβασε προσεκτικά την πηγή και προβληματίσου πάνω στα 3 ερωτήματα κριτικής σκέψης.
          </p>
        </div>
      </div>

      {sources.map((src) => (
        <article
          key={src.id}
          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:bg-sky-900/50 dark:text-sky-300">
                <BookOpen className="h-3 w-3" />
                <span>{src.dateOrEra}</span>
              </span>
              <h4 className="mt-1.5 text-base font-extrabold text-[#0f2b5c] dark:text-sky-300">
                {src.title}
              </h4>
              <p className="text-xs font-medium text-slate-500">{src.institutionOrAuthor}</p>
            </div>
            <button
              type="button"
              onClick={() => speak(`${src.title}. ${src.snippet}`)}
              className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-50 dark:border-sky-800 dark:text-sky-300"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>Ακρόαση</span>
            </button>
          </div>

          <blockquote className="rounded-xl border-l-4 border-[#0f2b5c] bg-white p-4 text-sm leading-relaxed text-slate-800 dark:border-sky-400">
            {src.snippet}
          </blockquote>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { key: 'observe', label: 'Παρατηρώ', text: src.criticalQuestions.observe, icon: Eye },
              { key: 'analyze', label: 'Αναλύω', text: src.criticalQuestions.analyze, icon: HelpCircle },
              { key: 'deduce', label: 'Συμπεραίνω', text: src.criticalQuestions.deduce, icon: Lightbulb },
            ].map(({ key, label, text, icon: Icon }) => {
              const qKey = `${src.id}-${key}`;
              const checked = Boolean(checkedQuestions[qKey]);
              return (
                <button
                  key={qKey}
                  type="button"
                  onClick={() => toggleQuestion(qKey)}
                  className={`rounded-xl border p-3 text-left transition ${
                    checked
                      ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/40'
                      : 'border-slate-200 bg-white hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-sky-700 dark:text-sky-300">
                    <span className="flex items-center gap-1">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{label}</span>
                    </span>
                    {checked && <span className="text-emerald-600">✓</span>}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-700">{text}</p>
                </button>
              );
            })}
          </div>
        </article>
      ))}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onComplete}
          className="flex items-center gap-2 rounded-xl bg-[#0f2b5c] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700 dark:bg-sky-600"
        >
          <span>Συνέχεια στις Έννοιες</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
