import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  PieChart,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AppLanguage, StudyStyle } from '../../types';
import {
  getCivicLabsMeta,
  type BudgetCategoryId,
  type CivicLabId,
  type MunicipalBudgetAllocations,
  type MunicipalEvaluationResult,
} from '../../types/civicLabs';
import {
  BUDGET_CATEGORIES,
  CITIZEN_FACTIONS,
  DEFAULT_MUNICIPAL_ALLOCATIONS,
  MUNICIPAL_SHOCK_EVENTS,
  computeFactionScores,
  evaluateMunicipalBudget,
  pickLang,
} from '../../data/civicLabsData';
import { soundService } from '../../services/soundService';
import { useSpeech } from '../../services/speechService';
import { LabTrophyBanner } from './LabTrophyBanner';

interface MunicipalPieLabProps {
  language: AppLanguage;
  studyStyle?: StudyStyle;
  onEarnXP: (xp: number) => void;
  onCompleteLab: (labId: CivicLabId) => void;
}

const XP_REWARD = 60;
const SVG_RADIUS = 56;
const SVG_CIRCUMFERENCE = 2 * Math.PI * SVG_RADIUS;

export function MunicipalPieLab({
  language,
  studyStyle = 'standard',
  onEarnXP,
  onCompleteLab,
}: MunicipalPieLabProps) {
  const isEn = language === 'en';
  const meta = getCivicLabsMeta(language).find((m) => m.id === 'lab-municipal-pie')!;

  const [allocations, setAllocations] = useState<MunicipalBudgetAllocations>(
    DEFAULT_MUNICIPAL_ALLOCATIONS
  );
  const [shockIndex, setShockIndex] = useState(0);
  const [evaluation, setEvaluation] = useState<MunicipalEvaluationResult | null>(null);
  const [showTrophy, setShowTrophy] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(false);
  const { speaking, speak, stop } = useSpeech();

  const totalAllocated = useMemo(
    () => Object.values(allocations).reduce((acc, v) => acc + v, 0),
    [allocations]
  );
  const remaining = 100 - totalAllocated;
  const factionScores = useMemo(() => computeFactionScores(allocations), [allocations]);
  const activeEvent = MUNICIPAL_SHOCK_EVENTS[shockIndex % MUNICIPAL_SHOCK_EVENTS.length];

  const handleSetValue = (catId: BudgetCategoryId, nextVal: number) => {
    const clamped = Math.max(0, Math.min(50, Math.round(nextVal / 5) * 5));
    soundService.playPop();
    setEvaluation(null);
    setAllocations((prev) => ({ ...prev, [catId]: clamped }));
  };

  const handleReset = () => {
    soundService.playPop();
    setAllocations(DEFAULT_MUNICIPAL_ALLOCATIONS);
    setEvaluation(null);
    setShowTrophy(false);
  };

  const handleRunYear = () => {
    if (totalAllocated !== 100) return;
    stop();
    const res = evaluateMunicipalBudget(allocations, activeEvent.id);
    setEvaluation(res);
    if (res.survivedCrisis) {
      soundService.playLevelUp();
      if (studyStyle !== 'calm') {
        confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 } });
      }
    } else {
      soundService.playPop();
    }
    if (!xpAwarded) {
      onEarnXP(XP_REWARD);
      onCompleteLab('lab-municipal-pie');
      setXpAwarded(true);
    }
  };

  const segments = useMemo(() => {
    let offset = 0;
    const denominator = Math.max(1, totalAllocated);
    return BUDGET_CATEGORIES.map((cat) => {
      const pct = allocations[cat.id];
      const len = (pct / denominator) * SVG_CIRCUMFERENCE;
      const dashOffset = -offset;
      offset += len;
      return {
        ...cat,
        pct,
        strokeDasharray: `${len} ${SVG_CIRCUMFERENCE}`,
        strokeDashoffset: dashOffset,
      };
    });
  }, [allocations, totalAllocated]);

  if (showTrophy && evaluation) {
    return (
      <LabTrophyBanner
        meta={meta}
        lang={language}
        xpEarned={XP_REWARD}
        scoreLabel={`${isEn ? 'Grade' : 'Βαθμός'}: ${evaluation.ratingGrade} • ${evaluation.resilienceScore}%`}
        onReplay={() => {
          setShowTrophy(false);
          setEvaluation(null);
          setShockIndex((i) => (i + 1) % MUNICIPAL_SHOCK_EVENTS.length);
        }}
      />
    );
  }

  return (
    <div className="w-full min-w-0 space-y-4 overflow-hidden">
      {/* Header */}
      <div className="rounded-3xl border border-amber-300/40 bg-gradient-to-r from-amber-600 via-orange-600 to-slate-900 p-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-100">
            <PieChart className="h-4 w-4 shrink-0" />
            <span>{meta.axisLabel}</span>
          </div>
          <button
            type="button"
            onClick={() =>
              speaking
                ? stop()
                : speak(
                    isEn
                      ? 'Allocate 100 thousand euros across 6 municipal categories, balance all 4 citizen groups, and test your budget against an annual shock.'
                      : 'Μοίρασε εκατό χιλιάδες ευρώ σε έξι δημοτικά κονδύλια, ισορρόπησε τις τέσσερις ομάδες πολιτών και δοκίμασε τον προϋπολογισμό σου σε ένα απρόοπτο του έτους.'
                  )
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1 text-xs font-bold text-white hover:bg-white/25"
          >
            {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span>{speaking ? (isEn ? 'Stop' : 'Σίγαση') : (isEn ? 'Listen' : 'Ακρόαση')}</span>
          </button>
        </div>
        <h2 className="mt-2 text-xl font-black sm:text-2xl">{meta.title}</h2>
        <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-amber-100">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>{meta.moduleLabel}</span>
        </div>
      </div>

      {/* Main Split: SVG Pie + Citizen Factions | 6 Budget Sliders */}
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        {/* Left: SVG Pie Chart & Citizen Satisfaction */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col items-center text-center">
            <div className="relative h-40 w-40">
              <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle
                  cx="80"
                  cy="80"
                  r={SVG_RADIUS}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="24"
                />
                {segments.map((seg) =>
                  seg.pct > 0 ? (
                    <circle
                      key={seg.id}
                      cx="80"
                      cy="80"
                      r={SVG_RADIUS}
                      fill="none"
                      stroke={seg.hex}
                      strokeWidth="24"
                      strokeDasharray={seg.strokeDasharray}
                      strokeDashoffset={seg.strokeDashoffset}
                      className="transition-all duration-300"
                    />
                  ) : null
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[11px] font-bold text-slate-500">
                  {isEn ? 'Allocated' : 'Κατανομή'}
                </span>
                <span
                  className={`text-xl font-black ${
                    totalAllocated === 100
                      ? 'text-emerald-600'
                      : totalAllocated > 100
                      ? 'text-rose-600'
                      : 'text-amber-600'
                  }`}
                >
                  {totalAllocated}.000€
                </span>
                <span className="text-[10px] font-bold text-slate-500">/ 100.000€</span>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {BUDGET_CATEGORIES.map((c) => (
                <span
                  key={c.id}
                  className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{pickLang(c.shortLabel, language)}</span>
                </span>
              ))}
            </div>
          </div>

          {/* 4 Live Citizen Factions */}
          <div className="space-y-2.5 border-t border-slate-100 pt-3 dark:border-slate-800">
            <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
              {isEn ? 'Live Community Approval' : 'Αντίδραση Πολιτών (Live)'}
            </div>
            {CITIZEN_FACTIONS.map((fac) => {
              const score = factionScores[fac.id];
              const barCls =
                score >= 70 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-500' : 'bg-rose-500';
              return (
                <div key={fac.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                    <span>
                      {fac.emoji} {pickLang(fac.label, language)}
                    </span>
                    <span>{score}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barCls}`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: 6 Interactive Sliders + Shock Test */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {remaining === 0
                ? isEn
                  ? '✅ Ready: €100,000 balanced'
                  : '✅ Έτοιμος: Κατανεμήθηκαν ακριβώς 100.000€'
                : remaining > 0
                ? isEn
                  ? `Remaining to allocate: €${remaining},000`
                  : `Απομένουν για διάθεση: ${remaining}.000€`
                : isEn
                ? `Over budget by €${Math.abs(remaining)},000 — reduce sliders`
                : `Υπέρβαση κατά ${Math.abs(remaining)}.000€ — μείωσε κονδύλια`}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{isEn ? 'Reset' : 'Επαναφορά'}</span>
            </button>
          </div>

          <div className="space-y-3">
            {BUDGET_CATEGORIES.map((cat) => {
              const val = allocations[cat.id];
              return (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{cat.icon}</span>
                      <div>
                        <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                          {pickLang(cat.label, language)}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-300">
                          {pickLang(cat.description, language)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={`-5% ${pickLang(cat.shortLabel, language)}`}
                        onClick={() => handleSetValue(cat.id, val - 5)}
                        className="h-7 w-7 rounded-lg border border-slate-300 bg-white text-xs font-black text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                      >
                        -
                      </button>
                      <span
                        className="min-w-[66px] text-center text-xs font-black"
                        style={{ color: cat.hex }}
                      >
                        {val}.000€
                      </span>
                      <button
                        type="button"
                        aria-label={`+5% ${pickLang(cat.shortLabel, language)}`}
                        onClick={() => handleSetValue(cat.id, val + 5)}
                        className="h-7 w-7 rounded-lg border border-slate-300 bg-white text-xs font-black text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={50}
                    step={5}
                    value={val}
                    aria-label={pickLang(cat.label, language)}
                    onChange={(e) => handleSetValue(cat.id, Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer accent-[#0f2b5c]"
                  />
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="text-[11px] font-bold text-slate-500">
              {activeEvent.icon} {isEn ? 'Next Stress Test:' : 'Απρόοπτο Δοκιμής:'}{' '}
              <span className="text-slate-800 dark:text-slate-200">
                {pickLang(activeEvent.title, language).split(':')[1]?.trim()}
              </span>
            </div>
            <button
              type="button"
              disabled={totalAllocated !== 100}
              onClick={handleRunYear}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-black shadow transition ${
                totalAllocated === 100
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                  : 'cursor-not-allowed bg-slate-200 text-slate-500'
              }`}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>
                {isEn ? 'Run Fiscal Year Stress Test' : 'Εφαρμογή Προϋπολογισμού Έτους'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Annual Shock Evaluation Panel */}
      {evaluation && (
        <div
          className={`rounded-3xl border-2 p-5 shadow-md ${
            evaluation.survivedCrisis
              ? 'border-emerald-300 bg-emerald-50/90 dark:border-emerald-700 dark:bg-emerald-950/40'
              : 'border-amber-300 bg-amber-50/90 dark:border-amber-700 dark:bg-amber-950/40'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {evaluation.survivedCrisis ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-amber-600" />
              )}
              <h3 className="text-sm font-black text-slate-900 dark:text-white">
                {pickLang(activeEvent.title, language)}
              </h3>
            </div>
            <span className="rounded-full bg-[#0f2b5c] px-3 py-1 text-xs font-black text-white">
              {isEn ? 'Grade' : 'Βαθμός'}: {evaluation.ratingGrade} • {evaluation.resilienceScore}%
            </span>
          </div>
          <p className="mt-2 text-xs font-bold text-slate-800 sm:text-sm dark:text-slate-100">
            {isEn ? evaluation.summaryEn : evaluation.summaryEl}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            {isEn ? evaluation.lessonEn : evaluation.lessonEl}
          </p>
          <div className="mt-3 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowTrophy(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2 text-xs font-extrabold text-white shadow hover:bg-sky-700"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>{isEn ? 'View Earned Trophy' : 'Δες το Τρόπαιό σου'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
