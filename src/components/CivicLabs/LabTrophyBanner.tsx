import { BookOpen, CheckCircle2, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import type { AppLanguage } from '../../types';
import type { CivicLabMeta } from '../../types/civicLabs';

interface LabTrophyBannerProps {
  meta: CivicLabMeta;
  lang: AppLanguage;
  xpEarned: number;
  scoreLabel: string;
  onReplay: () => void;
}

export function LabTrophyBanner({
  meta,
  lang,
  xpEarned,
  scoreLabel,
  onReplay,
}: LabTrophyBannerProps) {
  const isEn = lang === 'en';
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-5 shadow-lg dark:border-amber-700/70 dark:from-amber-950/40 dark:via-slate-900 dark:to-sky-950/30 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <div
            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${meta.color} text-3xl text-white shadow-md`}
          >
            {meta.icon}
          </div>
          <div className="min-w-0 space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <Trophy className="h-3.5 w-3.5 shrink-0" />
              <span>
                {isEn
                  ? 'Interactive Lab Achievement Unlocked!'
                  : 'Νέα Κατάκτηση Ειδικού Εργαστηρίου!'}
              </span>
            </div>
            <h2 className="text-lg font-black text-slate-900 sm:text-2xl dark:text-white">
              🏆 {meta.trophyTitle}
            </h2>
            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span className="min-w-0 break-words">{meta.moduleLabel}</span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-black text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>+{xpEarned} XP • {scoreLabel}</span>
          </span>
        </div>
      </div>

      <div className="mt-4 border-t border-amber-200/70 pt-3.5 dark:border-amber-800/50">
        <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          {isEn ? 'Civic Skills Cultivated' : 'Δεξιότητες που Καλλιεργήθηκαν'}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {meta.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{skill}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2 text-xs font-extrabold text-white shadow hover:bg-sky-700 dark:bg-sky-600"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{isEn ? 'Play Again' : 'Νέα Προσπάθεια'}</span>
        </button>
      </div>
    </div>
  );
}
