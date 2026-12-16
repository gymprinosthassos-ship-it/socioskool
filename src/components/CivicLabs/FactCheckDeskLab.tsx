import { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  Newspaper,
  Search,
  ShieldAlert,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type { AppLanguage, StudyStyle } from '../../types';
import { getCivicLabsMeta, type CivicLabId, type FactCheckAction } from '../../types/civicLabs';
import { FACT_CHECK_POSTS, pickLang } from '../../data/civicLabsData';
import { soundService } from '../../services/soundService';
import { useSpeech } from '../../services/speechService';
import { LabTrophyBanner } from './LabTrophyBanner';

interface FactCheckDeskLabProps {
  language: AppLanguage;
  studyStyle?: StudyStyle;
  onEarnXP: (xp: number) => void;
  onCompleteLab: (labId: CivicLabId) => void;
}

const XP_REWARD = 60;

export function FactCheckDeskLab({
  language,
  studyStyle = 'standard',
  onEarnXP,
  onCompleteLab,
}: FactCheckDeskLabProps) {
  const isEn = language === 'en';
  const meta = getCivicLabsMeta(language).find((m) => m.id === 'lab-fact-check')!;

  const [postIdx, setPostIdx] = useState(0);
  const [credibility, setCredibility] = useState(75);
  const [revealedClues, setRevealedClues] = useState<{
    source: boolean;
    manipulation: boolean;
    crossCheck: boolean;
  }>({ source: false, manipulation: false, crossCheck: false });
  const [pickedAction, setPickedAction] = useState<FactCheckAction | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(false);
  const { speaking, speak, stop } = useSpeech();

  const post = FACT_CHECK_POSTS[postIdx];
  const isAnswered = pickedAction !== null;
  const isRight = pickedAction === post.correctAction;

  const revealClue = (kind: 'source' | 'manipulation' | 'crossCheck') => {
    soundService.playPop();
    setRevealedClues((prev) => ({ ...prev, [kind]: true }));
  };

  const handleAction = (action: FactCheckAction) => {
    if (isAnswered) return;
    stop();
    setPickedAction(action);
    if (action === post.correctAction) {
      soundService.playCorrect();
      setCorrectCount((c) => c + 1);
      setCredibility((v) => Math.min(100, v + 6));
    } else {
      soundService.playWrong();
      setCredibility((v) => Math.max(0, v - 12));
    }
  };

  const handleNext = () => {
    stop();
    if (postIdx + 1 < FACT_CHECK_POSTS.length) {
      soundService.playPop();
      setPostIdx((i) => i + 1);
      setRevealedClues({ source: false, manipulation: false, crossCheck: false });
      setPickedAction(null);
    } else {
      soundService.playLevelUp();
      if (studyStyle !== 'calm') {
        confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 } });
      }
      if (!xpAwarded) {
        onEarnXP(XP_REWARD);
        onCompleteLab('lab-fact-check');
        setXpAwarded(true);
      }
      setFinished(true);
    }
  };

  const handleReplay = () => {
    stop();
    soundService.playPop();
    setPostIdx(0);
    setCredibility(75);
    setRevealedClues({ source: false, manipulation: false, crossCheck: false });
    setPickedAction(null);
    setCorrectCount(0);
    setFinished(false);
    setXpAwarded(false);
  };

  if (finished) {
    return (
      <LabTrophyBanner
        meta={meta}
        lang={language}
        xpEarned={XP_REWARD}
        scoreLabel={`${correctCount}/${FACT_CHECK_POSTS.length} • ${isEn ? 'Trust' : 'Αξιοπιστία'} ${credibility}%`}
        onReplay={handleReplay}
      />
    );
  }

  return (
    <div className="w-full min-w-0 space-y-4 overflow-hidden">
      {/* Header + Credibility Gauge */}
      <div className="rounded-3xl border border-sky-400/30 bg-gradient-to-r from-[#0f2b5c] via-sky-800 to-slate-900 p-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-200">
            <Newspaper className="h-4 w-4 shrink-0" />
            <span>{meta.axisLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-black text-emerald-200">
              {isEn ? `Credibility: ${credibility}%` : `Αξιοπιστία Ροής: ${credibility}%`}
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-black">
              {postIdx + 1}/{FACT_CHECK_POSTS.length}
            </span>
          </div>
        </div>
        <h2 className="mt-2 text-xl font-black sm:text-2xl">{meta.title}</h2>
        <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-sky-100">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>{meta.moduleLabel}</span>
        </div>
      </div>

      {/* Simulated Social Feed Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-black text-slate-900 dark:text-white">
                {post.handle}
              </span>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {pickLang(post.authorLabel, language)}
              </span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">
              {pickLang(post.timestamp, language)} • {post.sharesLabel}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              speaking
                ? stop()
                : speak(`${pickLang(post.headline, language)}. ${pickLang(post.body, language)}`)
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
          >
            {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span>{speaking ? (isEn ? 'Stop' : 'Σίγαση') : (isEn ? 'Listen' : 'Ακρόαση')}</span>
          </button>
        </div>

        <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <h3 className="text-base font-black leading-snug text-slate-900 dark:text-white">
            {pickLang(post.headline, language)}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
            {pickLang(post.body, language)}
          </p>
        </div>

        {/* 3 Verification Lenses */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-sky-700 dark:text-sky-300">
            <Search className="h-3.5 w-3.5" />
            <span>
              {isEn
                ? 'Investigation Lenses (Inspect clues before moderating)'
                : 'Εργαλεία Ελέγχου (Άνοιξε στοιχεία πριν αποφασίσεις)'}
            </span>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => revealClue('source')}
              className={`rounded-2xl border p-3 text-left text-xs transition ${
                revealedClues.source
                  ? 'border-sky-300 bg-sky-50 dark:border-sky-700 dark:bg-sky-950/40'
                  : 'border-slate-200 bg-white hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-1 font-black text-sky-700 dark:text-sky-300">
                <Eye className="h-3.5 w-3.5" />
                <span>{isEn ? '1. Check Source' : '1. Έλεγχος Πηγής'}</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-slate-700 dark:text-slate-200">
                {revealedClues.source
                  ? pickLang(post.sourceClue, language)
                  : isEn
                  ? 'Tap to inspect domain & author...'
                  : 'Πάτησε για έλεγχο προφίλ & συνδέσμου...'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => revealClue('manipulation')}
              className={`rounded-2xl border p-3 text-left text-xs transition ${
                revealedClues.manipulation
                  ? 'border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/40'
                  : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-1 font-black text-amber-700 dark:text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{isEn ? '2. Manipulation Lens' : '2. Φακός Χειραγώγησης'}</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-slate-700 dark:text-slate-200">
                {revealedClues.manipulation
                  ? pickLang(post.manipulationClue, language)
                  : isEn
                  ? 'Tap to check bias or clickbait...'
                  : 'Πάτησε για έλεγχο τεχνικών πανικού/κλικ...'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => revealClue('crossCheck')}
              className={`rounded-2xl border p-3 text-left text-xs transition ${
                revealedClues.crossCheck
                  ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/40'
                  : 'border-slate-200 bg-white hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-1 font-black text-emerald-700 dark:text-emerald-300">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>{isEn ? '3. Cross-Check' : '3. Διασταύρωση'}</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-slate-700 dark:text-slate-200">
                {revealedClues.crossCheck
                  ? pickLang(post.crossCheckClue, language)
                  : isEn
                  ? 'Tap to cross-verify records...'
                  : 'Πάτησε για διασταύρωση στοιχείων...'}
              </p>
            </button>
          </div>
        </div>

        {/* 3 Editorial Moderation Actions */}
        <div className="mt-4 space-y-2">
          <div className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {isEn ? 'Your Editorial Decision' : 'Η Απόφαση Αρχισυντάκτη'}
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            <button
              type="button"
              disabled={isAnswered}
              onClick={() => handleAction('publish')}
              className={`rounded-2xl border-2 p-3 text-left text-xs font-extrabold transition ${
                pickedAction === 'publish'
                  ? post.correctAction === 'publish'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : 'border-rose-400 bg-rose-50 text-rose-900'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              ✅ {isEn ? 'Publish (Verified)' : 'Δημοσίευση (Επαληθευμένο)'}
            </button>
            <button
              type="button"
              disabled={isAnswered}
              onClick={() => handleAction('flag')}
              className={`rounded-2xl border-2 p-3 text-left text-xs font-extrabold transition ${
                pickedAction === 'flag'
                  ? post.correctAction === 'flag'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : 'border-rose-400 bg-rose-50 text-rose-900'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              🏷️ {isEn ? 'Add Context Flag (Misleading)' : 'Επισήμανση Πλαισίου (Παραπλανητικό)'}
            </button>
            <button
              type="button"
              disabled={isAnswered}
              onClick={() => handleAction('reject')}
              className={`rounded-2xl border-2 p-3 text-left text-xs font-extrabold transition ${
                pickedAction === 'reject'
                  ? post.correctAction === 'reject'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : 'border-rose-400 bg-rose-50 text-rose-900'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-rose-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              🚫 {isEn ? 'Reject (Disinformation)' : 'Απόρριψη (Παραπληροφόρηση)'}
            </button>
          </div>
        </div>

        {/* Feedback Box */}
        {isAnswered && (
          <div
            className={`mt-4 space-y-2.5 rounded-2xl border-2 p-4 ${
              isRight
                ? 'border-emerald-300 bg-emerald-50/80 dark:border-emerald-700 dark:bg-emerald-950/40'
                : 'border-rose-300 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/40'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-black ${
                  isRight ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                }`}
              >
                {isRight ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                <span>{pickLang(post.tacticTag, language)}</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-800 sm:text-sm dark:text-slate-100">
              {pickLang(post.feedback, language)}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2 text-xs font-extrabold text-white shadow hover:bg-sky-700 dark:bg-sky-600"
              >
                <span>
                  {postIdx + 1 < FACT_CHECK_POSTS.length
                    ? isEn
                      ? 'Next Post'
                      : 'Επόμενη Ανάρτηση'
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
