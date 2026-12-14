import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Swords, Trophy } from 'lucide-react';
import { CIVIC_MODULES } from '../../data/modules';
import { MODULE_FINAL_EXERCISES } from '../../data/modules/moduleExercises';
import { shuffleArray, shuffleQuizOptions } from '../../utils/shuffle';
import { soundService } from '../../services/soundService';

const TOTAL_ROUNDS = 8;

export function TwoPlayerDuel({ onEarnXP }: { onEarnXP: (xp: number) => void }) {
  const [seed, setSeed] = useState(0);
  const [round, setRound] = useState(0);
  const [turn, setTurn] = useState<1 | 2>(1);
  const [scores, setScores] = useState<{ p1: number; p2: number }>({ p1: 0, p2: 0 });
  const [roundResult, setRoundResult] = useState<'correct' | 'wrong' | null>(null);

  const questions = useMemo(() => {
    const pool = CIVIC_MODULES.flatMap((m) => MODULE_FINAL_EXERCISES[m.id]?.quiz ?? m.quiz);
    return shuffleArray(pool)
      .slice(0, TOTAL_ROUNDS)
      .map((q) => {
        const shuffled = shuffleQuizOptions(q.options, q.correctIndex);
        return { ...q, options: shuffled.options, correctIndex: shuffled.correctIndex };
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  const finished = round >= TOTAL_ROUNDS;
  const currentQ = questions[round];

  const handleAnswer = (optIdx: number) => {
    if (roundResult || finished || !currentQ) return;
    const isRight = optIdx === currentQ.correctIndex;
    if (isRight) {
      soundService.playCorrect();
      setScores((prev) => ({
        p1: turn === 1 ? prev.p1 + 1 : prev.p1,
        p2: turn === 2 ? prev.p2 + 1 : prev.p2,
      }));
      setRoundResult('correct');
    } else {
      soundService.playWrong();
      setRoundResult('wrong');
    }

    setTimeout(() => {
      setRoundResult(null);
      const nextRound = round + 1;
      setRound(nextRound);
      setTurn((t) => (t === 1 ? 2 : 1));
      if (nextRound >= TOTAL_ROUNDS) {
        soundService.playLevelUp();
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
        onEarnXP(30);
      }
    }, 1000);
  };

  const handleRestart = () => {
    setRound(0);
    setTurn(1);
    setScores({ p1: 0, p2: 0 });
    setRoundResult(null);
    setSeed((s) => s + 1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Swords className="h-5 w-5 text-sky-600" />
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Μονομαχία 2 Παικτών (Στην ίδια οθόνη)
            </h3>
            <p className="text-xs text-slate-600">
              Εναλλάξ ερωτήσεις από όλη την ύλη — ιδανικό για παιχνίδι στην τάξη ή με φίλο!
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleRestart}
          className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Νέα Μονομαχία</span>
        </button>
      </div>

      {/* Live Scoreboard */}
      <div className="grid grid-cols-2 gap-3">
        <div
          className={`rounded-2xl border-2 p-4 text-center transition ${
            !finished && turn === 1
              ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60'
              : 'border-slate-200 bg-slate-50/70'
          }`}
        >
          <div className="text-xs font-extrabold uppercase text-sky-700 dark:text-sky-300">
            Παίκτης 1 {!finished && turn === 1 ? '• Παίζει τώρα' : ''}
          </div>
          <div className="mt-1 text-2xl font-black text-slate-900">{scores.p1}</div>
        </div>
        <div
          className={`rounded-2xl border-2 p-4 text-center transition ${
            !finished && turn === 2
              ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/60'
              : 'border-slate-200 bg-slate-50/70'
          }`}
        >
          <div className="text-xs font-extrabold uppercase text-amber-700 dark:text-amber-300">
            Παίκτης 2 {!finished && turn === 2 ? '• Παίζει τώρα' : ''}
          </div>
          <div className="mt-1 text-2xl font-black text-slate-900">{scores.p2}</div>
        </div>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-6 text-center dark:border-amber-700 dark:bg-amber-950/40">
          <Trophy className="mx-auto h-10 w-10 text-amber-500" />
          <h4 className="mt-2 text-lg font-black text-slate-900">
            {scores.p1 === scores.p2
              ? 'Ισοπαλία!'
              : scores.p1 > scores.p2
              ? 'Νικητής: Παίκτης 1!'
              : 'Νικητής: Παίκτης 2!'}
          </h4>
          <p className="mt-1 text-xs text-slate-600">
            Τελικό σκορ: {scores.p1} - {scores.p2} (+30 XP)
          </p>
        </div>
      ) : (
        currentQ && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="text-xs font-bold text-sky-600">
              Γύρος {round + 1}/{TOTAL_ROUNDS} • Σειρά: Παίκτης {turn}
            </div>
            <h4 className="mt-1 text-base font-extrabold text-slate-900">{currentQ.question}</h4>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  disabled={roundResult !== null}
                  onClick={() => handleAnswer(idx)}
                  className="rounded-xl border border-slate-200 bg-white p-3 text-left text-xs font-bold text-slate-800 transition hover:border-sky-400 hover:bg-sky-50"
                >
                  {opt}
                </button>
              ))}
            </div>

            {roundResult && (
              <div
                className={`mt-3 rounded-xl p-2.5 text-center text-xs font-bold ${
                  roundResult === 'correct'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {roundResult === 'correct' ? '✓ +1 Πόντος!' : '✗ Λάθος απάντηση!'}
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}
