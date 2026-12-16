import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import type { QuizQuestion, SecondLookItem, StudyStyle } from '../../types';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import {
  getDueSecondLookItems,
  recordReviewOutcome,
  resolveSecondLookQuestion,
} from '../../services/secondLookService';
import { soundService } from '../../services/soundService';
import { speechService, useSpeech } from '../../services/speechService';
import { shuffleQuizOptions } from '../../utils/shuffle';

interface SecondLookModalProps {
  isOpen: boolean;
  onClose: () => void;
  studyStyle: StudyStyle;
  onEarnXP: (xp: number) => void;
}

interface ResolvedQueueEntry {
  item: SecondLookItem;
  moduleTitle: string;
  question: QuizQuestion;
}

const REVIEW_XP_REWARD = 15;

export function SecondLookModal({
  isOpen,
  onClose,
  studyStyle,
  onEarnXP,
}: SecondLookModalProps) {
  const [queue, setQueue] = useState<ResolvedQueueEntry[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [masteredCount, setMasteredCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const { speaking, speak, stop } = useSpeech();
  const isCalm = studyStyle === 'calm';
  useFocusTrap(dialogRef, isOpen, () => {
    stop();
    onClose();
  });

  useEffect(() => {
    if (!isOpen) {
      speechService.stop();
      return;
    }

    const dueItems = getDueSecondLookItems(studyStyle);
    const resolved: ResolvedQueueEntry[] = [];
    for (const item of dueItems) {
      const found = resolveSecondLookQuestion(item);
      if (found) {
        resolved.push({
          item,
          moduleTitle: found.moduleTitle,
          question: found.question,
        });
      }
    }

    setQueue(resolved);
    setCurrentIndex(0);
    setSelectedOption(null);
    setReviewedCount(0);
    setCorrectCount(0);
    setMasteredCount(0);
    setFinished(resolved.length === 0);
  }, [isOpen, studyStyle]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        speechService.stop();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const currentEntry = queue[currentIndex];

  const shuffledQuestion = useMemo(() => {
    if (!currentEntry) return null;
    return shuffleQuizOptions(
      currentEntry.question.options,
      currentEntry.question.correctIndex
    );
  }, [currentEntry]);

  if (!isOpen) return null;

  const handleClose = () => {
    speechService.stop();
    onClose();
  };

  const handlePickOption = (optionIndex: number) => {
    if (!currentEntry || !shuffledQuestion || selectedOption !== null) return;

    stop();
    setSelectedOption(optionIndex);
    const isRight = optionIndex === shuffledQuestion.correctIndex;
    recordReviewOutcome(currentEntry.item.key, isRight);

    setReviewedCount((c) => c + 1);
    if (isRight) {
      setCorrectCount((c) => c + 1);
      if (currentEntry.item.box === 3) {
        setMasteredCount((c) => c + 1);
      }
      if (!isCalm) {
        soundService.playCorrect();
        if (currentEntry.item.box === 3) {
          confetti({ particleCount: 45, spread: 55, origin: { y: 0.7 } });
        }
      }
      onEarnXP(REVIEW_XP_REWARD);
    } else if (!isCalm) {
      soundService.playWrong();
    }
  };

  const handleNext = () => {
    stop();
    if (currentIndex + 1 >= queue.length) {
      setFinished(true);
      if (!isCalm && correctCount > 0) {
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
      }
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleSpeakQuestion = () => {
    if (!currentEntry || !shuffledQuestion) return;
    if (speaking) {
      stop();
      return;
    }
    const text = `${currentEntry.question.question}. Επιλογές: ${shuffledQuestion.options.join(', ')}`;
    speak(text);
  };

  const isAnswered = selectedOption !== null;
  const isCurrentRight =
    isAnswered && shuffledQuestion !== null && selectedOption === shuffledQuestion.correctIndex;
  const isCurrentMastered = isCurrentRight && currentEntry?.item.box === 3;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="secondlook-modal-title"
      onClick={handleClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-sky-600" />
            <h2 id="secondlook-modal-title" className="text-base font-extrabold text-slate-900">
              Δεύτερη Ματιά — Έξυπνη Επανάληψη
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Κλείσιμο επανάληψης"
            className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {finished || !currentEntry || !shuffledQuestion ? (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center dark:border-emerald-800 dark:bg-emerald-950/30">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-extrabold text-slate-900">
              Όλες οι ερωτήσεις είναι τακτοποιημένες!
            </h3>
            {reviewedCount > 0 ? (
              <div className="mt-2 space-y-1 text-xs text-slate-700">
                <p>
                  Ολοκλήρωσες {reviewedCount} {reviewedCount === 1 ? 'ερώτηση' : 'ερωτήσεις'} με{' '}
                  <span className="font-extrabold text-emerald-700">
                    {correctCount}/{reviewedCount} σωστές
                  </span>
                  .
                </p>
                {correctCount > 0 && (
                  <p className="font-bold text-sky-700">
                    Κέρδισες +{correctCount * REVIEW_XP_REWARD} XP!
                    {masteredCount > 0 && ` • ${masteredCount} ερωτήσεις κατακτήθηκαν πλήρως!`}
                  </p>
                )}
              </div>
            ) : (
              <p className="mt-1.5 text-xs text-slate-600">
                Δεν υπάρχουν εκκρεμείς ερωτήσεις για επανάληψη σήμερα. Συνέχισε την καλή δουλειά!
              </p>
            )}
            <button
              type="button"
              onClick={handleClose}
              className="mt-5 rounded-xl bg-[#0f2b5c] px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-600"
            >
              Επιστροφή
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {/* Status Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-sky-100 px-2.5 py-1 font-extrabold text-[#0f2b5c] dark:bg-sky-900/60 dark:text-sky-200">
                  Κουτί {currentEntry.item.box}/3
                </span>
                <span className="font-bold text-slate-600">
                  Ερώτηση {currentIndex + 1} από {queue.length}
                </span>
              </div>

              <button
                type="button"
                onClick={handleSpeakQuestion}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                {speaking ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-rose-600" />
                    <span>Διακοπή</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-sky-600" />
                    <span>Ακρόαση</span>
                  </>
                )}
              </button>
            </div>

            {/* Module label & Question */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wide text-sky-700">
                {currentEntry.moduleTitle}
              </div>
              <div className="mt-1.5 text-sm font-extrabold leading-relaxed text-slate-900">
                {currentEntry.question.question}
              </div>

              <div className="mt-4 grid gap-2.5">
                {shuffledQuestion.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isRightOpt = idx === shuffledQuestion.correctIndex;
                  let btnStyle =
                    'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';

                  if (isAnswered) {
                    if (isRightOpt) {
                      btnStyle =
                        'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                    } else if (isPicked) {
                      btnStyle =
                        'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                    } else {
                      btnStyle = 'border-slate-200 bg-white/60 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={`${currentEntry.item.key}-${opt}`}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handlePickOption(idx)}
                      className={`rounded-xl border p-3.5 text-left text-xs font-semibold transition ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feedback & Explanation */}
            {isAnswered && (
              <div className="space-y-3">
                <div
                  className={`rounded-2xl border p-3.5 text-xs ${
                    isCurrentRight
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                      : 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-extrabold">
                    <div className="flex items-center gap-1.5">
                      {isCurrentRight ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-600" />
                      )}
                      <span>
                        {isCurrentRight
                          ? `Σωστά! +${REVIEW_XP_REWARD} XP`
                          : 'Χρειάζεται λίγη ακόμα εξάσκηση — επιστρέφει στο Κουτί 1.'}
                      </span>
                    </div>

                    {isCurrentMastered && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800">
                        <Award className="h-3.5 w-3.5" />
                        <span>Κατακτήθηκε!</span>
                      </span>
                    )}

                    {isCurrentRight && !isCurrentMastered && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>
                          {currentEntry.item.box === 1 ? 'Πέρασε στο Κουτί 2' : 'Πέρασε στο Κουτί 3'}
                        </span>
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 leading-relaxed">{currentEntry.question.explanation}</p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-600"
                  >
                    <span>{currentIndex + 1 >= queue.length ? 'Ολοκλήρωση' : 'Επόμενη →'}</span>
                    {currentIndex + 1 >= queue.length && <ArrowRight className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
