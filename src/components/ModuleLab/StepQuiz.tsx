import { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, RotateCcw, Sparkles, Timer, Volume2, XCircle } from 'lucide-react';
import type { QuizQuestion, StudyStyle } from '../../types';
import { shuffleQuizOptions } from '../../utils/shuffle';
import { soundService } from '../../services/soundService';
import { recordWrongAnswer } from '../../services/secondLookService';
import { useSpeech } from '../../services/speechService';

interface StepQuizProps {
  moduleId: string;
  questions: QuizQuestion[];
  studyStyle?: StudyStyle;
  onFinish: (scorePercent: number, speedrunBonus: boolean) => void;
  onRecordWrong?: (questionId: string) => void;
  onEnableClearStyle?: () => void;
}

export function StepQuiz({
  moduleId,
  questions,
  studyStyle = 'standard',
  onFinish,
  onRecordWrong,
  onEnableClearStyle,
}: StepQuizProps) {
  const { speak } = useSpeech();
  const [seed, setSeed] = useState(0);
  const preparedQuestions = useMemo(
    () =>
      questions.map((q) => {
        const shuffled = shuffleQuizOptions(q.options, q.correctIndex);
        return { ...q, options: shuffled.options, correctIndex: shuffled.correctIndex };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [questions, seed]
  );

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [speedrun, setSpeedrun] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(45);

  useEffect(() => {
    if (!speedrun || submitted) return;
    if (secondsLeft <= 0) {
      setSubmitted(true);
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [speedrun, submitted, secondsLeft]);

  const correctCount = preparedQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
  const scorePercent = Math.round((correctCount / preparedQuestions.length) * 100);
  const allAnswered = preparedQuestions.every((q) => answers[q.id] !== undefined);

  const wrongCount = preparedQuestions.filter(
    (q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex
  ).length;

  const handleSubmit = () => {
    setSubmitted(true);
    for (const q of preparedQuestions) {
      if (answers[q.id] !== q.correctIndex) {
        recordWrongAnswer(moduleId, q.id);
        onRecordWrong?.(q.id);
      }
    }
    if (scorePercent >= 50) {
      if (studyStyle !== 'calm') {
        soundService.playSuccess();
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
      }
      onFinish(scorePercent, speedrun && secondsLeft > 0);
    } else if (studyStyle !== 'calm') {
      soundService.playWrong();
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(45);
    setSeed((s) => s + 1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">
            Βήμα 5: Τελικό Κουίζ Αξιολόγησης
          </h3>
          <p className="text-xs text-slate-600">
            Απάντησε στις ερωτήσεις για να ολοκληρώσεις την ενότητα και να κερδίσεις XP.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!submitted) {
              setSpeedrun((v) => !v);
              setSecondsLeft(45);
            }
          }}
          className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            speedrun
              ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Timer className="h-3.5 w-3.5" />
          <span>{speedrun ? `Speedrun: ${secondsLeft}″` : 'Ενεργοποίηση Speedrun 45″'}</span>
        </button>
      </div>

      <div className="space-y-4">
        {preparedQuestions.map((q, qIdx) => {
          const picked = answers[q.id];
          return (
            <div key={q.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-sm font-extrabold text-slate-900">
                {qIdx + 1}. {q.question}
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRight = oIdx === q.correctIndex;
                  let style = 'border-slate-200 bg-white text-slate-800 hover:border-sky-300';
                  if (submitted) {
                    if (isRight) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                    } else if (isPicked) {
                      style = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                    }
                  } else if (isPicked) {
                    style = 'border-sky-500 bg-sky-50 text-[#0f2b5c] ring-2 ring-sky-500/20 dark:bg-sky-950/50 dark:text-sky-200';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => {
                        soundService.playTick();
                        setAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                      }}
                      className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3 flex items-start justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-700">
                  <div className="flex items-start gap-1.5">
                    {picked === q.correctIndex ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    )}
                    <span>{q.explanation}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(`${q.question} ${q.explanation}`)}
                    aria-label="Ακρόαση εξήγησης"
                    className="shrink-0 rounded-lg p-1 text-sky-600 hover:bg-sky-50"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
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
            className="flex items-center gap-2 rounded-xl bg-[#0f2b5c] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700 disabled:opacity-40 dark:bg-sky-600"
          >
            <Award className="h-4 w-4" />
            <span>Υποβολή Απαντήσεων</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {wrongCount >= 2 && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
              <div className="flex items-center gap-2 font-semibold">
                <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  Δυσκολεύει λίγο αυτή η ενότητα; Οι λάθος ερωτήσεις αποθηκεύτηκαν στη «Δεύτερη Ματιά» — μπορείς να δοκιμάσεις και την Καθαρή Ανάγνωση ή Ακρόαση.
                </span>
              </div>
              {onEnableClearStyle && studyStyle !== 'clear' && (
                <button
                  type="button"
                  onClick={onEnableClearStyle}
                  className="shrink-0 rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-amber-600"
                >
                  Καθαρή Ανάγνωση
                </button>
              )}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 dark:border-sky-800 dark:bg-sky-950/50">
            <div>
              <div className="text-base font-extrabold text-[#0f2b5c] dark:text-sky-200">
                Αποτέλεσμα: {scorePercent}% ({correctCount}/{preparedQuestions.length})
              </div>
              <p className="text-xs text-slate-600">
                {scorePercent >= 50
                  ? 'Συγχαρητήρια! Η ενότητα καταχωρήθηκε ως ολοκληρωμένη.'
                  : 'Χρειάζεσαι τουλάχιστον 50% για να ολοκληρώσεις την ενότητα.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="flex items-center gap-1.5 rounded-xl border border-sky-300 bg-white px-4 py-2 text-xs font-bold text-sky-700 hover:bg-sky-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Νέα Προσπάθεια</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
