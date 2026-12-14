import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Lightbulb, RotateCcw } from 'lucide-react';
import { WORD_GUESS_ITEMS } from '../../data/arenaData';
import { soundService } from '../../services/soundService';

const GREEK_ALPHABET = [
  'Α', 'Β', 'Γ', 'Δ', 'Ε', 'Ζ', 'Η', 'Θ', 'Ι', 'Κ', 'Λ', 'Μ',
  'Ν', 'Ξ', 'Ο', 'Π', 'Ρ', 'Σ', 'Τ', 'Υ', 'Φ', 'Χ', 'Ψ', 'Ω',
];
const MAX_MISTAKES = 6;

export function CivicWordGuess({ onEarnXP }: { onEarnXP: (xp: number) => void }) {
  const [index, setIndex] = useState(0);
  const [guessed, setGuessed] = useState<string[]>([]);

  const item = WORD_GUESS_ITEMS[index % WORD_GUESS_ITEMS.length];
  const letters = item.word.split('');
  const mistakes = guessed.filter((ch) => !letters.includes(ch)).length;
  const won = letters.every((ch) => guessed.includes(ch));
  const lost = mistakes >= MAX_MISTAKES;

  const handleGuess = (ch: string) => {
    if (won || lost || guessed.includes(ch)) return;
    const next = [...guessed, ch];
    setGuessed(next);
    if (letters.includes(ch)) {
      soundService.playCorrect();
      if (letters.every((l) => next.includes(l))) {
        soundService.playSuccess();
        confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
        onEarnXP(20);
      }
    } else {
      soundService.playWrong();
    }
  };

  const nextWord = () => {
    setIndex((i) => (i + 1) % WORD_GUESS_ITEMS.length);
    setGuessed([]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            Μάντεψε τον Όρο ({index + 1}/{WORD_GUESS_ITEMS.length})
          </h3>
          <p className="text-xs text-slate-600">
            Λάθη: <strong className={mistakes >= 4 ? 'text-rose-600' : ''}>{mistakes}/{MAX_MISTAKES}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={nextWord}
          className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Επόμενος Όρος</span>
        </button>
      </div>

      <div className="flex items-center gap-2 rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs font-semibold text-sky-900 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200">
        <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
        <span>Στοιχείο: {item.hint}</span>
      </div>

      <div className="flex flex-wrap justify-center gap-2 py-3">
        {letters.map((ch, idx) => {
          const revealed = guessed.includes(ch) || lost;
          return (
            <div
              key={`${idx}-${ch}`}
              className={`flex h-11 w-9 items-center justify-center rounded-xl border-2 text-lg font-black ${
                revealed
                  ? won
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-sky-300 bg-white text-[#0f2b5c] dark:text-sky-200'
                  : 'border-slate-300 bg-slate-100 text-transparent'
              }`}
            >
              {revealed ? ch : '_'}
            </div>
          );
        })}
      </div>

      {(won || lost) && (
        <div
          className={`rounded-2xl p-3 text-center text-sm font-bold ${
            won
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
          }`}
        >
          {won ? `Μπράβο! Βρήκες τον όρο «${item.word}» (+20 XP)` : `Η λέξη ήταν: ${item.word}`}
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-1.5">
        {GREEK_ALPHABET.map((ch) => {
          const used = guessed.includes(ch);
          const isHit = used && letters.includes(ch);
          return (
            <button
              key={ch}
              type="button"
              disabled={used || won || lost}
              onClick={() => handleGuess(ch)}
              className={`h-9 w-9 rounded-xl border text-xs font-extrabold transition ${
                isHit
                  ? 'border-emerald-400 bg-emerald-500 text-white'
                  : used
                  ? 'border-rose-200 bg-rose-100 text-rose-400 opacity-60'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50'
              }`}
            >
              {ch}
            </button>
          );
        })}
      </div>
    </div>
  );
}
