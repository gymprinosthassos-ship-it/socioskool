import { useState } from 'react';
import { ArrowRight, GitBranch, Layers, LayoutGrid, RotateCw, Volume2 } from 'lucide-react';
import type { CoreConcept } from '../../types';
import { useSpeech } from '../../services/speechService';

interface StepConceptsProps {
  moduleTitle: string;
  concepts: CoreConcept[];
  onComplete: () => void;
}

type ConceptMode = 'grid' | 'flashcards' | 'diagram';

export function StepConcepts({ moduleTitle, concepts, onComplete }: StepConceptsProps) {
  const [mode, setMode] = useState<ConceptMode>('grid');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const { speak } = useSpeech();

  const currentCard = concepts[cardIndex] ?? concepts[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">
            Βήμα 2: Βασικές Έννοιες
          </h3>
          <p className="text-xs text-slate-600">
            Επίλεξε τον τρόπο μελέτης που σου ταιριάζει καλύτερα.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          {(
            [
              { id: 'grid', label: 'Πλέγμα', icon: LayoutGrid },
              { id: 'flashcards', label: 'Κάρτες', icon: Layers },
              { id: 'diagram', label: 'Διάγραμμα', icon: GitBranch },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                mode === id
                  ? 'bg-white text-[#0f2b5c] shadow-sm dark:text-sky-300'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {mode === 'grid' && (
        <div className="grid gap-4 sm:grid-cols-3">
          {concepts.map((c) => (
            <div
              key={c.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-base font-extrabold text-[#0f2b5c] dark:text-sky-300">
                    {c.term}
                  </h4>
                  <button
                    type="button"
                    onClick={() => speak(`${c.term}. ${c.detailedExplanation}`)}
                    aria-label={`Ακρόαση ${c.term}`}
                    className="rounded-lg p-1.5 text-sky-600 hover:bg-sky-100"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-slate-700">{c.shortDef}</p>
                <p className="mt-2 text-xs text-slate-600">{c.detailedExplanation}</p>
              </div>
              <div className="mt-3 rounded-xl bg-white p-2.5 text-[11px] text-slate-700 border border-slate-200">
                <span className="font-bold text-sky-700 dark:text-sky-300">Παράδειγμα: </span>
                {c.civicExample}
              </div>
            </div>
          ))}
        </div>
      )}

      {mode === 'flashcards' && currentCard && (
        <div className="mx-auto max-w-lg space-y-4">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="flex min-h-56 w-full flex-col items-center justify-center rounded-3xl border-2 border-sky-200 bg-gradient-to-br from-white to-sky-50 p-6 text-center shadow-md transition hover:border-sky-400 dark:border-sky-800 dark:from-slate-900 dark:to-slate-800"
          >
            <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
              <RotateCw className="h-3 w-3" />
              <span>{flipped ? 'Εξήγηση & Παράδειγμα' : 'Πάτησε για αναστροφή'}</span>
            </span>
            {!flipped ? (
              <>
                <h4 className="text-2xl font-extrabold text-[#0f2b5c] dark:text-sky-300">
                  {currentCard.term}
                </h4>
                <p className="mt-2 text-sm text-slate-600">{currentCard.shortDef}</p>
              </>
            ) : (
              <div className="space-y-2 text-sm text-slate-700">
                <p className="font-medium">{currentCard.detailedExplanation}</p>
                <p className="rounded-xl bg-white/80 p-2.5 text-xs text-sky-800 dark:bg-slate-900/80 dark:text-sky-300">
                  <strong>Παράδειγμα:</strong> {currentCard.civicExample}
                </p>
              </div>
            )}
          </button>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i - 1 + concepts.length) % concepts.length);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Προηγούμενη
            </button>
            <span className="text-xs font-bold text-slate-500">
              {cardIndex + 1} / {concepts.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i + 1) % concepts.length);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Επόμενη
            </button>
          </div>
        </div>
      )}

      {mode === 'diagram' && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="mx-auto max-w-md rounded-2xl bg-[#0f2b5c] p-3 text-center text-sm font-extrabold text-white shadow">
            {moduleTitle}
          </div>
          <div className="mx-auto h-6 w-0.5 bg-sky-400" />
          <div className="grid gap-4 sm:grid-cols-3">
            {concepts.map((c, idx) => (
              <div
                key={c.id}
                className="rounded-2xl border border-sky-200 bg-white p-4 text-center shadow-sm dark:border-sky-800"
              >
                <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-sky-100 text-xs font-extrabold text-sky-700 dark:bg-sky-900 dark:text-sky-300">
                  {idx + 1}
                </div>
                <div className="text-sm font-extrabold text-slate-900">{c.term}</div>
                <p className="mt-1 text-xs text-slate-600">{c.shortDef}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onComplete}
          className="flex items-center gap-2 rounded-xl bg-[#0f2b5c] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700 dark:bg-sky-600"
        >
          <span>Συνέχεια στην Κατηγοριοποίηση</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
