import { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Scale,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type { AppLanguage, StudyStyle } from '../../types';
import { getCivicLabsMeta, type CivicLabId } from '../../types/civicLabs';
import { RIGHTS_ADVISORS, RIGHTS_DESK_CASES, pickLang } from '../../data/civicLabsData';
import { soundService } from '../../services/soundService';
import { useSpeech } from '../../services/speechService';
import { LabTrophyBanner } from './LabTrophyBanner';

interface RightsDeskLabProps {
  language: AppLanguage;
  studyStyle?: StudyStyle;
  onEarnXP: (xp: number) => void;
  onCompleteLab: (labId: CivicLabId) => void;
}

const XP_REWARD = 60;

export function RightsDeskLab({
  language,
  studyStyle = 'standard',
  onEarnXP,
  onCompleteLab,
}: RightsDeskLabProps) {
  const isEn = language === 'en';
  const meta = getCivicLabsMeta(language).find((m) => m.id === 'lab-rights-desk')!;
  const [caseIdx, setCaseIdx] = useState(0);
  const [triageAnswer, setTriageAnswer] = useState<'yes' | 'no' | null>(null);
  const [pickedAdvisorId, setPickedAdvisorId] = useState<string | null>(null);
  const [resolvedCorrect, setResolvedCorrect] = useState(false);
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [missedThisCase, setMissedThisCase] = useState(false);
  const [finished, setFinished] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(false);
  const { speaking, speak, stop } = useSpeech();

  const currentCase = RIGHTS_DESK_CASES[caseIdx];

  const handleTriage = (choice: 'yes' | 'no') => {
    if (resolvedCorrect) return;
    stop();
    if (choice === 'yes' && currentCase.isConstitutionalRight) {
      soundService.playPop();
      setTriageAnswer('yes');
    } else if (choice === 'no' && !currentCase.isConstitutionalRight) {
      soundService.playCorrect();
      setTriageAnswer('no');
      setResolvedCorrect(true);
      if (!missedThisCase) setFirstTryCount((c) => c + 1);
    } else {
      soundService.playWrong();
      setTriageAnswer(choice);
      setMissedThisCase(true);
    }
  };

  const handlePickAdvisor = (advisorId: string) => {
    if (resolvedCorrect || triageAnswer !== 'yes' || !currentCase.isConstitutionalRight) return;
    stop();
    setPickedAdvisorId(advisorId);
    if (advisorId === currentCase.advisorId) {
      soundService.playCorrect();
      setResolvedCorrect(true);
      if (!missedThisCase) setFirstTryCount((c) => c + 1);
    } else {
      soundService.playWrong();
      setMissedThisCase(true);
    }
  };

  const handleNext = () => {
    stop();
    if (caseIdx + 1 < RIGHTS_DESK_CASES.length) {
      soundService.playPop();
      setCaseIdx((i) => i + 1);
      setTriageAnswer(null);
      setPickedAdvisorId(null);
      setResolvedCorrect(false);
      setMissedThisCase(false);
    } else {
      soundService.playLevelUp();
      if (studyStyle !== 'calm') {
        confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 } });
      }
      if (!xpAwarded) {
        onEarnXP(XP_REWARD);
        onCompleteLab('lab-rights-desk');
        setXpAwarded(true);
      }
      setFinished(true);
    }
  };

  const handleReplay = () => {
    stop();
    soundService.playPop();
    setCaseIdx(0);
    setTriageAnswer(null);
    setPickedAdvisorId(null);
    setResolvedCorrect(false);
    setMissedThisCase(false);
    setFirstTryCount(0);
    setFinished(false);
    setXpAwarded(false);
  };

  if (finished) {
    return (
      <LabTrophyBanner
        meta={meta}
        lang={language}
        xpEarned={XP_REWARD}
        scoreLabel={`${firstTryCount}/${RIGHTS_DESK_CASES.length} ${isEn ? '1st-try accuracy' : 'με την 1η'}`}
        onReplay={handleReplay}
      />
    );
  }

  return (
    <div className="w-full min-w-0 space-y-4 overflow-hidden">
      {/* Lab Header */}
      <div className="rounded-3xl border border-emerald-300/40 bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900 p-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-200">
            <Scale className="h-4 w-4 shrink-0" />
            <span>{meta.axisLabel}</span>
          </div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-black">
            {isEn ? `Case ${caseIdx + 1} / ${RIGHTS_DESK_CASES.length}` : `Υπόθεση ${caseIdx + 1} / ${RIGHTS_DESK_CASES.length}`}
          </span>
        </div>
        <h2 className="mt-2 text-xl font-black sm:text-2xl">{meta.title}</h2>
        <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-100">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>{meta.moduleLabel}</span>
        </div>
      </div>

      {/* Client Case Intake Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-2xl dark:bg-emerald-950/60">
              {currentCase.clientEmoji}
            </span>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                {isEn ? 'Incoming Citizen Claim' : 'Εισερχόμενη Υπόθεση Πολίτη'}
              </div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                {pickLang(currentCase.clientName, language)}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              speaking ? stop() : speak(pickLang(currentCase.complaint, language))
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
          >
            {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span>{speaking ? (isEn ? 'Stop' : 'Σίγαση') : (isEn ? 'Listen' : 'Ακρόαση')}</span>
          </button>
        </div>

        <p className="mt-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 text-sm font-semibold leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">
          {pickLang(currentCase.complaint, language)}
        </p>

        {/* Step 1: Is this a Constitutional Right? */}
        <div className="mt-4 space-y-2">
          <div className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {isEn
              ? 'Step 1: Does this case involve a Constitutional Right?'
              : 'Βήμα 1: Αφορά όντως Συνταγματικό Δικαίωμα;'}
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              disabled={resolvedCorrect}
              onClick={() => handleTriage('yes')}
              className={`rounded-2xl border-2 p-3 text-left text-xs font-extrabold transition ${
                triageAnswer === 'yes' && currentCase.isConstitutionalRight
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : triageAnswer === 'yes' && !currentCase.isConstitutionalRight
                  ? 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              ✅ {isEn ? 'Yes — Route to a Constitutional Article Advisor' : 'Ναι — Παραβιάζεται Συνταγματικό Δικαίωμα'}
            </button>
            <button
              type="button"
              disabled={resolvedCorrect}
              onClick={() => handleTriage('no')}
              className={`rounded-2xl border-2 p-3 text-left text-xs font-extrabold transition ${
                triageAnswer === 'no' && !currentCase.isConstitutionalRight
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : triageAnswer === 'no' && currentCase.isConstitutionalRight
                  ? 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              🚫 {isEn ? 'No — Everyday Private Dispute (No Constitutional Claim)' : 'Όχι — Είναι απλή προσωπική διαφωνία'}
            </button>
          </div>
        </div>

        {/* Triage Mistake Hint */}
        {!resolvedCorrect &&
          ((triageAnswer === 'yes' && !currentCase.isConstitutionalRight) ||
            (triageAnswer === 'no' && currentCase.isConstitutionalRight)) && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs font-semibold text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200">
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>
                {currentCase.isConstitutionalRight
                  ? isEn
                    ? 'Look closer: a public rule, privacy guarantee, or equality principle is at stake!'
                    : 'Κοίτα ξανά: θίγεται δημόσιος κανόνας, ιδιωτικότητα ή συνταγματική ισότητα! Διάλεξε «Ναι».'
                  : isEn
                  ? 'Think twice: is this a state/constitutional rule, or a personal annoyance between friends/canteens?'
                  : 'Σκέψου ξανά: είναι παραβίαση συνταγματικού άρθρου από εξουσία, ή μια απλή καθημερινή διαφωνία;'}
              </span>
            </div>
          )}

        {/* Step 2: Pick Matching Constitutional Article Advisor */}
        {triageAnswer === 'yes' && currentCase.isConstitutionalRight && !resolvedCorrect && (
          <div className="mt-4 space-y-2.5">
            <div className="text-xs font-black uppercase tracking-wider text-sky-700 dark:text-sky-300">
              {isEn
                ? 'Step 2: Assign the case to the right Constitutional Article Advisor'
                : 'Βήμα 2: Ποιο Άρθρο του Συντάγματος προστατεύει αυτή την υπόθεση;'}
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {RIGHTS_ADVISORS.map((adv) => {
                const wrongPick = pickedAdvisorId === adv.id && adv.id !== currentCase.advisorId;
                return (
                  <button
                    key={adv.id}
                    type="button"
                    onClick={() => handlePickAdvisor(adv.id)}
                    className={`flex flex-col gap-1 rounded-2xl border-2 p-3 text-left transition ${
                      wrongPick
                        ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/40'
                        : 'border-slate-200 bg-slate-50/70 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-sky-500'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-black text-[#0f2b5c] dark:text-sky-300">
                      <span>{adv.icon}</span>
                      <span>{pickLang(adv.articleLabel, language)}</span>
                    </div>
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {pickLang(adv.title, language)}
                    </div>
                    <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                      {pickLang(adv.summary, language)}
                    </p>
                  </button>
                );
              })}
            </div>
            {pickedAdvisorId && pickedAdvisorId !== currentCase.advisorId && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
                {isEn
                  ? 'Not that article — match the exact freedom or protection harmed in the complaint!'
                  : 'Δεν είναι αυτό το άρθρο — πρόσεξε ποια ακριβώς ελευθερία ή προστασία θίγεται!'}
              </div>
            )}
          </div>
        )}

        {/* Resolved Explanation */}
        {resolvedCorrect && (
          <div className="mt-4 space-y-3 rounded-2xl border-2 border-emerald-300 bg-emerald-50/80 p-4 dark:border-emerald-700 dark:bg-emerald-950/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>{pickLang(currentCase.constitutionalRef, language)}</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-800 sm:text-sm dark:text-slate-100">
              {pickLang(currentCase.explanation, language)}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2 text-xs font-extrabold text-white shadow hover:bg-sky-700 dark:bg-sky-600"
              >
                <span>
                  {caseIdx + 1 < RIGHTS_DESK_CASES.length
                    ? isEn
                      ? 'Next Claim'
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
