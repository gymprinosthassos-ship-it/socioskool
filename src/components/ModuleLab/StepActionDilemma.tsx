import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Scale } from 'lucide-react';
import type { ActionTask } from '../../types';
import { shuffleArray } from '../../utils/shuffle';
import { soundService } from '../../services/soundService';

interface StepActionDilemmaProps {
  task: ActionTask;
  onComplete: () => void;
}

export function StepActionDilemma({ task, onComplete }: StepActionDilemmaProps) {
  const shuffledOptions = useMemo(() => shuffleArray(task.options), [task.options]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    if (shuffledOptions[idx].isDemocraticOrConstructive) {
      soundService.playCorrect();
    } else {
      soundService.playWrong();
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-extrabold text-slate-900">
          Βήμα 4: Δίλημμα Ενεργού Πολίτη
        </h3>
        <p className="text-xs text-slate-600">
          Ανάλυσε το σενάριο και επίλεξε τη δημοκρατική και υπεύθυνη στάση.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
        <div className="flex items-center gap-2 text-sm font-extrabold text-amber-800 dark:text-amber-300">
          <Scale className="h-4 w-4" />
          <span>{task.title}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-800">{task.scenario}</p>
        <p className="mt-3 text-sm font-bold text-slate-900">{task.question}</p>
      </div>

      <div className="space-y-2.5">
        {shuffledOptions.map((opt, idx) => {
          const isPicked = selectedIdx === idx;
          return (
            <button
              key={opt.text}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`w-full rounded-2xl border p-4 text-left text-sm transition ${
                isPicked
                  ? opt.isDemocraticOrConstructive
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300'
              }`}
            >
              <div className="font-semibold">{opt.text}</div>
              {isPicked && (
                <div className="mt-2 flex items-start gap-1.5 text-xs font-medium">
                  {opt.isDemocraticOrConstructive && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
                  <span>{opt.feedback}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onComplete}
          className="flex items-center gap-2 rounded-xl bg-[#0f2b5c] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700 dark:bg-sky-600"
        >
          <span>Μετάβαση στις 5 Ασκήσεις</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
