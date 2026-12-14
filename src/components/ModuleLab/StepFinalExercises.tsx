import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  HelpCircle,
  ListChecks,
  RotateCcw,
  Search,
} from 'lucide-react';
import type { ModuleFinalExercises, StudyStyle } from '../../types';
import { shuffleArray } from '../../utils/shuffle';
import { generateModuleWordSearch } from '../../utils/wordSearchGenerator';
import { soundService } from '../../services/soundService';
import { StepQuiz } from './StepQuiz';

interface StepFinalExercisesProps {
  moduleId: string;
  exercises: ModuleFinalExercises;
  studyStyle?: StudyStyle;
  onCompleteModule: (scorePercent: number, speedrunBonus: boolean) => void;
  onRecordWrong?: (questionId: string) => void;
  onEnableClearStyle?: () => void;
}

type ExerciseTab = 'comprehension' | 'quiz' | 'wordsearch' | 'fillBlanks' | 'trueFalse';

const EXERCISE_TABS: { id: ExerciseTab; label: string; icon: typeof Award }[] = [
  { id: 'comprehension', label: '1. Κατανόηση (5)', icon: BookOpenCheck },
  { id: 'quiz', label: '2. Κουίζ (5)', icon: Award },
  { id: 'wordsearch', label: '3. Κρυπτόλεξο (5)', icon: Search },
  { id: 'fillBlanks', label: '4. Κενά (5)', icon: HelpCircle },
  { id: 'trueFalse', label: '5. Σωστό/Λάθος (5)', icon: ListChecks },
];

export function StepFinalExercises({
  moduleId,
  exercises,
  studyStyle = 'standard',
  onCompleteModule,
  onRecordWrong,
  onEnableClearStyle,
}: StepFinalExercisesProps) {
  const [activeTab, setActiveTab] = useState<ExerciseTab>('comprehension');

  // 1. Comprehension state
  const [revealedComp, setRevealedComp] = useState<Record<string, boolean>>({});

  // 3. Wordsearch state
  const generatedWS = useMemo(() => generateModuleWordSearch(exercises.wordSearch), [exercises.wordSearch]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<string[]>([]);

  // 4. Fill-blanks state
  const [blankAnswers, setBlankAnswers] = useState<Record<string, string>>({});
  const shuffledBank = useMemo(
    () => shuffleArray(exercises.fillBlanks.map((i) => i.answer)),
    [exercises.fillBlanks]
  );
  const correctBlanksCount = exercises.fillBlanks.filter(
    (item) => blankAnswers[item.id] === item.answer
  ).length;

  // 5. True/False state
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});

  const keyOf = (r: number, c: number) => `${r}-${c}`;
  const foundCellSet = new Set<string>();
  for (const entry of generatedWS.placed) {
    if (foundWords.includes(entry.word)) {
      for (const [r, c] of entry.cells) {
        foundCellSet.add(keyOf(r, c));
      }
    }
  }

  const handleWsCellClick = (r: number, c: number) => {
    const k = keyOf(r, c);
    soundService.playTick();
    const nextSel = selectedCells.includes(k)
      ? selectedCells.filter((x) => x !== k)
      : [...selectedCells, k];

    const matched = generatedWS.placed.find((entry) => {
      if (foundWords.includes(entry.word)) return false;
      if (entry.cells.length !== nextSel.length) return false;
      return entry.cells.every(([er, ec]) => nextSel.includes(keyOf(er, ec)));
    });

    if (matched) {
      soundService.playSuccess();
      const updated = [...foundWords, matched.word];
      setFoundWords(updated);
      setSelectedCells([]);
      if (updated.length === generatedWS.placed.length) {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
      }
    } else {
      setSelectedCells(nextSel);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-extrabold text-slate-900">
          Βήμα 5: Τελικές Ασκήσεις Ενότητας (5 × 5)
        </h3>
        <p className="text-xs text-slate-600">
          Ολοκλήρωσε τις 5 θεματικές ασκήσεις της ενότητας (από 5 ερωτήματα η καθεμία).
        </p>
      </div>

      {/* 5 Exercise Tabs */}
      <div className="flex flex-wrap gap-2">
        {EXERCISE_TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
              activeTab === id
                ? 'bg-gradient-to-r from-[#0284c7] via-[#0c4a6e] to-[#081c34] text-white shadow-sm'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* 1. Comprehension (5) */}
      {activeTab === 'comprehension' && (
        <div className="space-y-3">
          {exercises.comprehension.map((item, idx) => {
            const shown = Boolean(revealedComp[item.id]);
            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="flex-1 text-sm font-extrabold text-slate-900">
                    {idx + 1}. {item.question}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedComp((p) => ({ ...p, [item.id]: !p[item.id] }))
                    }
                    className="flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-50 dark:border-sky-800 dark:text-sky-300"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{shown ? 'Απόκρυψη' : 'Ενδεικτική Απάντηση'}</span>
                  </button>
                </div>
                {shown && (
                  <p className="mt-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
                    {item.modelAnswer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 2. Quiz (5) */}
      {activeTab === 'quiz' && (
        <StepQuiz
          moduleId={moduleId}
          questions={exercises.quiz}
          studyStyle={studyStyle}
          onFinish={onCompleteModule}
          onRecordWrong={onRecordWrong}
          onEnableClearStyle={onEnableClearStyle}
        />
      )}

      {/* 3. Wordsearch (5) */}
      {activeTab === 'wordsearch' && (
        <div className="space-y-4">
          <p className="text-xs font-medium text-slate-600">
            Οδηγία: Πάτησε διαδοχικά ένα-ένα τα γράμματα κάθε λέξης στο πλέγμα (οριζόντια ή κάθετα).
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-600">
              Εντοπίστηκαν: {foundWords.length}/{generatedWS.placed.length} λέξεις
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedCells([])}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600"
              >
                Καθαρισμός
              </button>
              <button
                type="button"
                onClick={() => {
                  setFoundWords([]);
                  setSelectedCells([]);
                }}
                className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Επαναφορά</span>
              </button>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[auto_1fr]">
            <div className="inline-grid grid-cols-12 gap-1 rounded-2xl border border-slate-200 bg-slate-50 p-2.5">
              {generatedWS.grid.map((row, r) =>
                row.map((letter, c) => {
                  const k = keyOf(r, c);
                  const isFound = foundCellSet.has(k);
                  const isSel = selectedCells.includes(k);
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => handleWsCellClick(r, c)}
                      className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold transition sm:h-8 sm:w-8 ${
                        isFound
                          ? 'bg-emerald-500 text-white'
                          : isSel
                          ? 'bg-sky-500 text-white'
                          : 'border border-slate-200/70 bg-white text-slate-800 hover:bg-sky-50'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })
              )}
            </div>

            <div className="space-y-2">
              {generatedWS.placed.map((entry) => {
                const done = foundWords.includes(entry.word);
                return (
                  <div
                    key={entry.word}
                    className={`rounded-xl border p-3 text-xs ${
                      done
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'border-slate-200 bg-slate-50/70 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between font-extrabold">
                      <span className={done ? 'line-through' : ''}>{entry.word}</span>
                      {done && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">{entry.hint}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 4. Fill Blanks (5) */}
      {activeTab === 'fillBlanks' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-800 dark:bg-sky-950/40">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-bold text-sky-700 dark:text-sky-300">Λέξεις:</span>
              {shuffledBank.map((w) => (
                <span
                  key={w}
                  className="rounded-lg bg-white px-2.5 py-0.5 text-xs font-bold text-[#0f2b5c] dark:text-sky-200"
                >
                  {w}
                </span>
              ))}
            </div>
            <span className="text-xs font-extrabold text-sky-700 dark:text-sky-300">
              Σωστά: {correctBlanksCount}/{exercises.fillBlanks.length}
            </span>
          </div>
          {exercises.fillBlanks.map((item, idx) => {
            const val = blankAnswers[item.id] ?? '';
            const correct = val === item.answer;
            const wrong = val !== '' && !correct;
            return (
              <div
                key={item.id}
                className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs font-semibold text-slate-800"
              >
                <span>
                  {idx + 1}. {item.before}
                </span>
                <select
                  value={val}
                  aria-label={`Κενό ενότητας ${idx + 1}`}
                  onChange={(e) => {
                    const chosen = e.target.value;
                    if (chosen === item.answer) soundService.playCorrect();
                    else if (chosen) soundService.playWrong();
                    setBlankAnswers((p) => ({ ...p, [item.id]: chosen }));
                  }}
                  className={`rounded-lg border px-2 py-1 text-xs font-bold ${
                    correct
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : wrong
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-slate-300 bg-white text-slate-900'
                  }`}
                >
                  <option value="">— επίλεξε —</option>
                  {shuffledBank.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
                <span>{item.after}</span>
                {correct && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                {wrong && (
                  <span className="text-xs font-bold text-rose-600">✗ Δοκίμασε ξανά</span>
                )}
              </div>
            );
          })}
          {exercises.fillBlanks.length > 0 && correctBlanksCount === exercises.fillBlanks.length && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-center text-xs font-extrabold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
              ✓ Μπράβο! Συμπλήρωσες σωστά όλα τα κενά ({correctBlanksCount}/{exercises.fillBlanks.length})!
            </div>
          )}
        </div>
      )}

      {/* 5. True / False (5) */}
      {activeTab === 'trueFalse' && (
        <div className="space-y-3">
          {exercises.trueFalse.map((item, idx) => {
            const picked = tfAnswers[item.id];
            const hasPicked = picked !== undefined;
            const isRight = picked === item.isTrue;
            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="flex-1 text-sm font-bold text-slate-900">
                    {idx + 1}. {item.statement}
                  </p>
                  <div className="flex gap-2">
                    {[
                      { val: true, label: 'Σωστό' },
                      { val: false, label: 'Λάθος' },
                    ].map((btn) => (
                      <button
                        key={String(btn.val)}
                        type="button"
                        onClick={() => {
                          if (btn.val === item.isTrue) soundService.playCorrect();
                          else soundService.playWrong();
                          setTfAnswers((p) => ({ ...p, [item.id]: btn.val }));
                        }}
                        className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                          picked === btn.val
                            ? isRight
                              ? 'border-emerald-500 bg-emerald-500 text-white'
                              : 'border-rose-500 bg-rose-500 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
                {hasPicked && (
                  <p className="mt-2 text-xs text-slate-600">
                    <strong>{isRight ? '✓ Σωστά!' : '✗ Προσοχή:'}</strong> {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
