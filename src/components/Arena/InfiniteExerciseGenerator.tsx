import { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, RefreshCw, Timer, Volume2 } from 'lucide-react';
import { CIVIC_MODULES } from '../../data/modules';
import { MODULE_FINAL_EXERCISES } from '../../data/modules/moduleExercises';
import { shuffleArray, shuffleQuizOptions } from '../../utils/shuffle';
import { soundService } from '../../services/soundService';
import { useSpeech } from '../../services/speechService';

type Scope = 'all' | 'term1' | 'term2' | 'weak';

export function InfiniteExerciseGenerator({
  onEarnXP,
  onRecordWrong,
  missedQuestionIds = [],
}: {
  onEarnXP: (xp: number) => void;
  onRecordWrong?: (questionId: string) => void;
  missedQuestionIds?: string[];
}) {
  const [scope, setScope] = useState<Scope>('all');
  const [questionCount, setQuestionCount] = useState<10 | 15 | 20>(10);
  const [timedMode, setTimedMode] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [seed, setSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const { speak } = useSpeech();

  const questions = useMemo(() => {
    const filteredMods = CIVIC_MODULES.filter((m) => {
      if (scope === 'term1') return m.axisId === 'AXIS-1' || m.axisId === 'AXIS-2';
      if (scope === 'term2') return m.axisId === 'AXIS-3' || m.axisId === 'AXIS-4';
      return true;
    });

    const pool = filteredMods.flatMap((m) => {
      const bank = MODULE_FINAL_EXERCISES[m.id]?.quiz ?? m.quiz;
      return bank.map((q) => ({ ...q, moduleTitle: m.title }));
    });

    const missedSet = new Set(missedQuestionIds);
    const orderedPool =
      scope === 'weak' && missedSet.size > 0
        ? [
            ...shuffleArray(pool.filter((q) => missedSet.has(q.id))),
            ...shuffleArray(pool.filter((q) => !missedSet.has(q.id))),
          ]
        : shuffleArray(pool);

    return orderedPool
      .slice(0, questionCount)
      .map((q) => {
        const shuffled = shuffleQuizOptions(q.options, q.correctIndex);
        return { ...q, options: shuffled.options, correctIndex: shuffled.correctIndex };
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, questionCount, seed, missedQuestionIds]);

  const recordWrongAnswers = () => {
    if (!onRecordWrong) return;
    for (const q of questions) {
      if (answers[q.id] !== q.correctIndex) {
        onRecordWrong(q.id);
      }
    }
  };

  useEffect(() => {
    if (!timedMode || submitted) return;
    if (secondsLeft <= 0) {
      setSubmitted(true);
      recordWrongAnswers();
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timedMode, submitted, secondsLeft]);

  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const allAnswered = questions.every((q) => answers[q.id] !== undefined);
  const gradeOutOf20 = Math.round((correctCount / questions.length) * 200) / 10;

  const handleSubmit = () => {
    setSubmitted(true);
    recordWrongAnswers();
    const xp = correctCount * 6;
    if (xp > 0) onEarnXP(xp);
    if (gradeOutOf20 >= 10) {
      soundService.playSuccess();
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    } else {
      soundService.playWrong();
    }
  };

  const handleRegenerate = () => {
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(600);
    setSeed((s) => s + 1);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            Προσομοιωτής Διαγωνίσματος (Τράπεζα 60 Ερωτήσεων)
          </h3>
          <p className="text-xs text-slate-600">
            Επίλεξε ύλη, πλήθος ερωτήσεων και δες τον βαθμό σου στα 20.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRegenerate}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0284c7] via-[#0c4a6e] to-[#081c34] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:brightness-110"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Νέο Διαγώνισμα</span>
        </button>
      </div>

      {/* Exam Config Controls */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
        <select
          value={scope}
          aria-label="Επιλογή ύλης διαγωνίσματος"
          onChange={(e) => {
            setScope(e.target.value as Scope);
            setAnswers({});
            setSubmitted(false);
          }}
          className="max-w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="all">Όλη η Ύλη (12 Ενότητες)</option>
          <option value="term1">Α΄ Τετράμηνο (Άξονες 1–2)</option>
          <option value="term2">Β΄ Τετράμηνο (Άξονες 3–4)</option>
          {missedQuestionIds.length > 0 && (
            <option value="weak">
              🎯 Αδύναμα Σημεία μου ({missedQuestionIds.length} καταγεγραμμένα λάθη)
            </option>
          )}
        </select>

        <div className="flex flex-wrap items-center gap-1.5">
          {([10, 15, 20] as const).map((cnt) => (
            <button
              key={cnt}
              type="button"
              onClick={() => {
                setQuestionCount(cnt);
                setAnswers({});
                setSubmitted(false);
              }}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                questionCount === cnt
                  ? 'bg-[#0f2b5c] text-white dark:bg-sky-600'
                  : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {cnt} ερωτήσεις
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            if (!submitted) {
              setTimedMode((v) => !v);
              setSecondsLeft(600);
            }
          }}
          className={`ml-auto flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${
            timedMode
              ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
              : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          <Timer className="h-3.5 w-3.5" />
          <span>{timedMode ? `Χρόνος: ${mins}:${secs}` : 'Χρονόμετρο 10′'}</span>
        </button>
      </div>

      <div className="space-y-3">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          return (
            <div key={q.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold text-sky-600">{q.moduleTitle}</span>
                  <div className="text-sm font-extrabold text-slate-900">
                    {idx + 1}. {q.question}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speak(q.question)}
                  aria-label="Ακρόαση ερώτησης"
                  className="rounded-lg p-1.5 text-sky-600 hover:bg-sky-100"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRight = oIdx === q.correctIndex;
                  let cls = 'border-slate-200 bg-white text-slate-800 hover:border-sky-300';
                  if (submitted) {
                    if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                    else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                  } else if (isPicked) {
                    cls = 'border-sky-500 bg-sky-50 text-[#0f2b5c] dark:bg-sky-950/50 dark:text-sky-200';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                      className={`rounded-xl border p-2.5 text-left text-xs font-semibold transition ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="mt-2 text-xs text-slate-600">
                  <strong>Επεξήγηση:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="flex items-center gap-2 rounded-xl bg-[#0f2b5c] px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-700 disabled:opacity-40 dark:bg-sky-600"
          >
            <Award className="h-4 w-4" />
            <span>Υποβολή Διαγωνίσματος</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm font-extrabold text-[#0f2b5c] dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200">
          <span>
            Βαθμός: {gradeOutOf20} / 20 ({correctCount}/{questions.length} σωστές • +{correctCount * 6} XP)
          </span>
          <button
            type="button"
            onClick={handleRegenerate}
            className="rounded-xl border border-sky-300 bg-white px-3.5 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100"
          >
            Νέα Προσπάθεια
          </button>
        </div>
      )}
    </div>
  );
}
