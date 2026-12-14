import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import type { CategorizationTask } from '../../types';
import { shuffleArray } from '../../utils/shuffle';
import { soundService } from '../../services/soundService';

interface StepCategorizationProps {
  task: CategorizationTask;
  onComplete: () => void;
}

export function StepCategorization({ task, onComplete }: StepCategorizationProps) {
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const shuffledItems = useMemo(
    () => shuffleArray(task.items),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [task.items, shuffleSeed]
  );

  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const unassignedItems = shuffledItems.filter((item) => !assignments[item.id]);
  const allSolved = unassignedItems.length === 0;

  const handleAssign = (categoryId: string) => {
    const targetId = selectedItemId ?? unassignedItems[0]?.id;
    if (!targetId) return;

    const item = shuffledItems.find((i) => i.id === targetId);
    if (!item) return;

    if (item.categoryId === categoryId) {
      soundService.playCorrect();
      setAssignments((prev) => ({ ...prev, [item.id]: categoryId }));
      setSelectedItemId(null);
      setFeedback('Σωστή κατάταξη!');
    } else {
      soundService.playWrong();
      setFeedback('Δεν ανήκει σε αυτή την κατηγορία — δοκίμασε ξανά!');
    }
  };

  const handleReset = () => {
    setAssignments({});
    setSelectedItemId(null);
    setFeedback(null);
    setShuffleSeed((s) => s + 1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">
            Βήμα 3: {task.title}
          </h3>
          <p className="text-xs text-slate-600">{task.instructions}</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Επαναφορά</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
            feedback.startsWith('Σωστή')
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
          }`}
        >
          {feedback}
        </div>
      )}

      {/* Unassigned items pool */}
      {!allSolved ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-2 text-xs font-bold text-slate-500">
            Επίλεξε ένα στοιχείο και πάτησε τη σωστή κατηγορία ({unassignedItems.length} απομένουν):
          </div>
          <div className="flex flex-wrap gap-2">
            {unassignedItems.map((item, idx) => {
              const isSelected = selectedItemId === item.id || (!selectedItemId && idx === 0);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItemId(item.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50 text-[#0f2b5c] ring-2 ring-sky-500/20 dark:bg-sky-950/60 dark:text-sky-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {item.text}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
          <CheckCircle2 className="h-5 w-5" />
          <span>Μπράβο! Κατέταξες σωστά όλα τα στοιχεία της ενότητας.</span>
        </div>
      )}

      {/* Category drop/click buckets */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {task.categories.map((cat) => {
          const placed = shuffledItems.filter((i) => assignments[i.id] === cat.id);
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleAssign(cat.id)}
              disabled={allSolved}
              className="flex flex-col rounded-2xl border-2 border-dashed border-sky-300 bg-white p-4 text-left transition hover:border-sky-500 hover:bg-sky-50/40 disabled:cursor-default disabled:border-emerald-300"
            >
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#0f2b5c] dark:text-sky-300">
                {cat.icon && <span>{cat.icon}</span>}
                <span>{cat.label}</span>
              </div>
              <div className="mt-3 space-y-1.5">
                {placed.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                  >
                    ✓ {p.text}
                  </div>
                ))}
                {placed.length === 0 && (
                  <div className="text-xs italic text-slate-400">Πάτησε εδώ για κατάταξη</div>
                )}
              </div>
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
          <span>Συνέχεια στο Δίλημμα</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
