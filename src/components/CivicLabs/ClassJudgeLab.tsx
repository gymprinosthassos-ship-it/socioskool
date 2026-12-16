import { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileSearch,
  Gavel,
  Scale,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AppLanguage, StudyStyle } from '../../types';
import { getCivicLabsMeta, type CivicLabId } from '../../types/civicLabs';
import { COURTROOM_CASES, pickLang } from '../../data/civicLabsData';
import { soundService } from '../../services/soundService';
import { useSpeech } from '../../services/speechService';
import { LabTrophyBanner } from './LabTrophyBanner';

interface ClassJudgeLabProps {
  language: AppLanguage;
  studyStyle?: StudyStyle;
  onEarnXP: (xp: number) => void;
  onCompleteLab: (labId: CivicLabId) => void;
}

const XP_REWARD = 60;

export function ClassJudgeLab({
  language,
  studyStyle = 'standard',
  onEarnXP,
  onCompleteLab,
}: ClassJudgeLabProps) {
  const isEn = language === 'en';
  const meta = getCivicLabsMeta(language).find((m) => m.id === 'lab-class-judge')!;

  const [caseIdx, setCaseIdx] = useState(0);
  const [openedEvidence, setOpenedEvidence] = useState<Record<string, boolean>>({});
  const [pickedRulingId, setPickedRulingId] = useState<string | null>(null);
  const [pickedRationaleId, setPickedRationaleId] = useState<string | null>(null);
  const [balancedCount, setBalancedCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(false);
  const { speaking, speak, stop } = useSpeech();

  const current = COURTROOM_CASES[caseIdx];
  const verdictReady = pickedRulingId !== null && pickedRationaleId !== null;
  const matchedJurisprudence =
    pickedRulingId === current.recommendedRulingId &&
    pickedRationaleId === current.recommendedRationaleId;

  const toggleEvidence = (evId: string) => {
    soundService.playPop();
    setOpenedEvidence((prev) => ({ ...prev, [evId]: true }));
  };

  const handleSelectRuling = (id: string) => {
    if (verdictReady) return;
    soundService.playPop();
    setPickedRulingId(id);
  };

  const handleSelectRationale = (id: string) => {
    if (!pickedRulingId || verdictReady) return;
    stop();
    setPickedRationaleId(id);
    if (
      pickedRulingId === current.recommendedRulingId &&
      id === current.recommendedRationaleId
    ) {
      soundService.playCorrect();
      setBalancedCount((c) => c + 1);
    } else {
      soundService.playPop();
    }
  };

  const handleNext = () => {
    stop();
    if (caseIdx + 1 < COURTROOM_CASES.length) {
      soundService.playPop();
      setCaseIdx((i) => i + 1);
      setOpenedEvidence({});
      setPickedRulingId(null);
      setPickedRationaleId(null);
    } else {
      soundService.playLevelUp();
      if (studyStyle !== 'calm') {
        confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 } });
      }
      if (!xpAwarded) {
        onEarnXP(XP_REWARD);
        onCompleteLab('lab-class-judge');
        setXpAwarded(true);
      }
      setFinished(true);
    }
  };

  const handleReplay = () => {
    stop();
    soundService.playPop();
    setCaseIdx(0);
    setOpenedEvidence({});
    setPickedRulingId(null);
    setPickedRationaleId(null);
    setBalancedCount(0);
    setFinished(false);
    setXpAwarded(false);
  };

  if (finished) {
    return (
      <LabTrophyBanner
        meta={meta}
        lang={language}
        xpEarned={XP_REWARD}
        scoreLabel={`${balancedCount}/${COURTROOM_CASES.length} ${isEn ? 'balanced rulings' : 'ισορροπημένες αποφάσεις'}`}
        onReplay={handleReplay}
      />
    );
  }

  return (
    <div className="w-full min-w-0 space-y-4 overflow-hidden">
      {/* Header */}
      <div className="rounded-3xl border border-indigo-400/30 bg-gradient-to-r from-indigo-700 via-purple-700 to-slate-900 p-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-200">
            <Gavel className="h-4 w-4 shrink-0" />
            <span>{meta.axisLabel}</span>
          </div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-black">
            {isEn ? `Docket ${caseIdx + 1}/${COURTROOM_CASES.length}` : `Υπόθεση ${caseIdx + 1}/${COURTROOM_CASES.length}`}
          </span>
        </div>
        <h2 className="mt-2 text-xl font-black sm:text-2xl">{meta.title}</h2>
        <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-indigo-100">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>{meta.moduleLabel}</span>
        </div>
      </div>

      {/* Case Docket */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-black text-slate-900 sm:text-lg dark:text-white">
            {pickLang(current.title, language)}
          </h3>
          <button
            type="button"
            onClick={() =>
              speaking ? stop() : speak(pickLang(current.caseSummary, language))
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
          >
            {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span>{speaking ? (isEn ? 'Stop' : 'Σίγαση') : (isEn ? 'Listen' : 'Ακρόαση')}</span>
          </button>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
          {pickLang(current.caseSummary, language)}
        </p>

        {/* Two Opposing Constitutional Briefs */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5 dark:border-sky-800 dark:bg-sky-950/40">
            <div className="text-[11px] font-black uppercase tracking-wider text-sky-800 dark:text-sky-300">
              ⚖️ {pickLang(current.rightA, language)}
            </div>
            <p className="mt-1.5 text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-100">
              {pickLang(current.briefA, language)}
            </p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-800 dark:bg-amber-950/40">
            <div className="text-[11px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
              ⚖️ {pickLang(current.rightB, language)}
            </div>
            <p className="mt-1.5 text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-100">
              {pickLang(current.briefB, language)}
            </p>
          </div>
        </div>

        {/* 2 Evidence Cards */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            <FileSearch className="h-3.5 w-3.5" />
            <span>{isEn ? 'Evidence Cards (Inspect Facts)' : 'Κάρτες Αποδείξεων (Άνοιξε τα Στοιχεία)'}</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {current.evidenceCards.map((ev) => {
              const open = Boolean(openedEvidence[ev.id]);
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => toggleEvidence(ev.id)}
                  className={`rounded-2xl border p-3 text-left text-xs transition ${
                    open
                      ? 'border-indigo-300 bg-indigo-50/70 dark:border-indigo-700 dark:bg-indigo-950/40'
                      : 'border-slate-200 bg-slate-50/80 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/60'
                  }`}
                >
                  <div className="font-black text-indigo-800 dark:text-indigo-300">
                    {pickLang(ev.title, language)}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-slate-700 dark:text-slate-200">
                    {open
                      ? pickLang(ev.content, language)
                      : isEn
                      ? 'Tap to unseal courtroom exhibit...'
                      : 'Πάτησε για να ανοίξεις το αποδεικτικό στοιχείο...'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 1: Select Verdict */}
        <div className="mt-4 space-y-2">
          <div className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {isEn ? '1. Issue Your Verdict' : '1. Επίλεξε την Ετυμηγορία σου'}
          </div>
          <div className="space-y-2">
            {current.rulings.map((r) => {
              const selected = pickedRulingId === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  disabled={verdictReady}
                  onClick={() => handleSelectRuling(r.id)}
                  className={`w-full rounded-2xl border-2 p-3 text-left text-xs font-bold transition ${
                    selected
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-950 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-100'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                  }`}
                >
                  {pickLang(r.label, language)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Pick Legal Rationale */}
        {pickedRulingId && (
          <div className="mt-4 space-y-2">
            <div className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {isEn ? '2. Justify with Constitutional Reasoning' : '2. Διάλεξε τη Συνταγματική Αιτιολόγηση'}
            </div>
            <div className="space-y-2">
              {current.rationales.map((rat) => {
                const selected = pickedRationaleId === rat.id;
                return (
                  <button
                    key={rat.id}
                    type="button"
                    disabled={verdictReady}
                    onClick={() => handleSelectRationale(rat.id)}
                    className={`w-full rounded-2xl border-2 p-3 text-left text-xs font-bold transition ${
                      selected
                        ? 'border-purple-500 bg-purple-50 text-purple-950 dark:border-purple-400 dark:bg-purple-950/50 dark:text-purple-100'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-purple-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {pickLang(rat.label, language)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Jurisprudence Comparison */}
        {verdictReady && (
          <div className="mt-4 space-y-3 rounded-2xl border-2 border-indigo-300 bg-indigo-50/70 p-4 dark:border-indigo-700 dark:bg-indigo-950/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-800 dark:text-indigo-200">
                <Scale className="h-4 w-4" />
                <span>
                  {matchedJurisprudence
                    ? isEn
                      ? 'Aligned with Constitutional Proportionality!'
                      : 'Συμφωνία με την Αρχή Αναλογικότητας!'
                    : isEn
                    ? 'Compare With Real Courts:'
                    : 'Σύγκρινε με Πραγματικά Δικαστήρια:'}
                </span>
              </span>
              {matchedJurisprudence && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
            </div>
            <p className="text-xs leading-relaxed text-slate-800 sm:text-sm dark:text-slate-100">
              {pickLang(current.realJurisprudence, language)}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2 text-xs font-extrabold text-white shadow hover:bg-sky-700 dark:bg-sky-600"
              >
                <span>
                  {caseIdx + 1 < COURTROOM_CASES.length
                    ? isEn
                      ? 'Next Case'
                      : 'Επόμενη Υπόθεση'
                    : isEn
                    ? 'Claim Trophy'
                    : 'Ολοκλήρωση & Τρόπαιο'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
