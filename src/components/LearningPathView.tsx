import { ArrowRight, Award, BookOpen, CheckCircle2, Compass, FileCheck2, HelpCircle, Link2, Lock, Monitor, QrCode, Repeat, RotateCcw, ShieldAlert, Sparkles, Trophy } from 'lucide-react';
import type { AppLanguage, StudentProgress } from '../types';
import { getCivicLabsMeta, type CivicLabId } from '../types/civicLabs';
import { CIVIC_MODULES } from '../data/modules';
import { CIVIC_AXES } from '../data/civicAxesData';
import { useLocalizedCrisisScenarios } from '../data/crisisScenariosLoader';
import { CIVIC_BADGES, calculateLevel, getUnlockedBadges } from '../services/gamificationService';
import { getUIStrings, normalizeLang } from '../services/i18n';

interface LearningPathViewProps {
  progress: StudentProgress;
  dueSecondLookCount?: number;
  language?: AppLanguage;
  onSelectModule: (moduleId: string) => void;
  onOpenCrisisSim?: () => void;
  onOpenCrisisScenario?: (scenarioId: string) => void;
  onOpenCivicLab?: (labId: CivicLabId) => void;
  onOpenSecondLook?: () => void;
  onOpenHomeworkPass: () => void;
  onOpenTeacherQuestions: () => void;
  onOpenCertificate: () => void;
  onOpenProjector?: () => void;
  onOpenScanner?: () => void;
  onOpenSmartLink?: () => void;
  onOpenStandards?: () => void;
  onResetProgress: () => void;
}

export function LearningPathView({
  progress,
  dueSecondLookCount = 0,
  language,
  onSelectModule,
  onOpenCrisisSim,
  onOpenCrisisScenario,
  onOpenCivicLab,
  onOpenSecondLook,
  onOpenHomeworkPass,
  onOpenTeacherQuestions,
  onOpenCertificate,
  onOpenProjector,
  onOpenScanner,
  onOpenSmartLink,
  onOpenStandards,
  onResetProgress,
}: LearningPathViewProps) {
  const lang = normalizeLang(language);
  const ui = getUIStrings(lang).learningPath;
  const level = calculateLevel(progress.xp);
  const unlockedBadges = getUnlockedBadges(progress);
  const unlockedIds = new Set(unlockedBadges.map((b) => b.id));
  const completedScenariosSet = new Set(progress.completedScenarios ?? []);
  const { scenarios: crisisScenarios } = useLocalizedCrisisScenarios(lang);
  const unlockedScenarioCount = crisisScenarios.filter((s) => completedScenariosSet.has(s.id)).length;
  const completedLabsSet = new Set(progress.completedLabs ?? []);
  const labsMeta = getCivicLabsMeta(lang);
  const unlockedLabsCount = labsMeta.filter((lab) => completedLabsSet.has(lab.id)).length;
  const completedCount = progress.completedModules.length;
  const percent = Math.round((completedCount / CIVIC_MODULES.length) * 100);

  const nextModule =
    CIVIC_MODULES.find((m) => !progress.completedModules.includes(m.id)) ?? CIVIC_MODULES[0];
  const isEn = lang === 'en';

  const completedModulesSet = new Set(progress.completedModules);
  const matchingUnfinishedLab = labsMeta.find(
    (lab) =>
      !completedLabsSet.has(lab.id) &&
      lab.moduleIds.some((modId) => completedModulesSet.has(modId))
  );
  const matchingUnfinishedScenario = crisisScenarios.find(
    (sc) =>
      !completedScenariosSet.has(sc.id) &&
      sc.moduleIds.some((modId) => completedModulesSet.has(modId))
  );

  const smartAction = (() => {
    if (dueSecondLookCount > 0 && onOpenSecondLook) {
      return {
        badge: isEn ? 'Smart Next Step • Review' : 'Επόμενο Έξυπνο Βήμα • Επανάληψη',
        title: isEn
          ? `Review ${dueSecondLookCount} due question(s) in Second Look`
          : `Κάνε επανάληψη σε ${dueSecondLookCount} ερωτήσεις στη «2η Ματιά»`,
        desc: isEn
          ? 'Reinforce missed concepts before advancing to new material.'
          : 'Σταθεροποίησε τα σημεία που σε δυσκόλεψαν πριν προχωρήσεις παρακάτω.',
        cta: isEn ? 'Open Second Look' : 'Άνοιγμα 2ης Ματιάς',
        onClick: onOpenSecondLook,
      };
    }
    if (matchingUnfinishedLab && onOpenCivicLab) {
      return {
        badge: isEn ? 'Smart Next Step • Civic Lab' : 'Επόμενο Έξυπνο Βήμα • Εργαστήριο',
        title: `${matchingUnfinishedLab.icon} ${matchingUnfinishedLab.title}`,
        desc: isEn
          ? 'You completed the matching unit theory — apply it in this interactive lab!'
          : 'Ολοκλήρωσες τη σχετική θεωρία — δοκίμασέ τη τώρα στην πράξη!',
        cta: isEn ? 'Open Lab' : 'Άνοιγμα Εργαστηρίου',
        onClick: () => onOpenCivicLab(matchingUnfinishedLab.id),
      };
    }
    if (matchingUnfinishedScenario && onOpenCrisisScenario) {
      return {
        badge: isEn ? 'Smart Next Step • Crisis Sim' : 'Επόμενο Έξυπνο Βήμα • Σενάριο',
        title: matchingUnfinishedScenario.title,
        desc: isEn
          ? 'Put your unit knowledge to the test in a 5-turn decision simulation.'
          : 'Εφάρμοσε όσα έμαθες στην ενότητα σε ένα ρεαλιστικό σενάριο 5 γύρων.',
        cta: isEn ? 'Start Scenario' : 'Έναρξη Σεναρίου',
        onClick: () => onOpenCrisisScenario(matchingUnfinishedScenario.id),
      };
    }
    if (completedCount < CIVIC_MODULES.length) {
      return {
        badge: isEn ? 'Smart Next Step • Theory' : 'Επόμενο Έξυπνο Βήμα • Θεωρία',
        title: isEn
          ? `Unit ${nextModule.unitNumber}: ${nextModule.title}`
          : `Ενότητα ${nextModule.unitNumber}: ${nextModule.title}`,
        desc: isEn
          ? 'Continue your curriculum roadmap with the next unit.'
          : 'Συνέχισε τη διαδρομή σου με την επόμενη θεματική ενότητα.',
        cta: isEn ? 'Open Unit' : 'Μετάβαση στην Ενότητα',
        onClick: () => onSelectModule(nextModule.id),
      };
    }
    return {
      badge: isEn ? 'All Caught Up!' : 'Ολοκληρωμένη Πορεία!',
      title: isEn
        ? 'View your Civic Readiness Certificate'
        : 'Δες τη Βεβαίωση Επίδοσης & Προόδου σου',
      desc: isEn
        ? 'You completed all curriculum units — review your achievements or replay scenarios.'
        : 'Ολοκλήρωσες όλες τις ενότητες — εξήγαγε τη βεβαίωσή σου ή παίξε σενάρια.',
      cta: isEn ? 'Open Certificate' : 'Άνοιγμα Βεβαίωσης',
      onClick: onOpenCertificate,
    };
  })();

  const readinessTotal = CIVIC_MODULES.length + crisisScenarios.length + labsMeta.length;
  const readinessDone = completedCount + unlockedScenarioCount + unlockedLabsCount;
  const readinessPct = readinessTotal > 0 ? Math.round((readinessDone / readinessTotal) * 100) : 0;

  const handleReset = () => {
    if (window.confirm(ui.resetConfirm)) {
      onResetProgress();
    }
  };

  return (
    <section className="space-y-6">
      {/* Level & XP Banner */}
      <div className="rounded-3xl border border-sky-400/20 bg-gradient-to-r from-[#0284c7] via-[#0c3559] to-[#07192f] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <Compass className="h-7 w-7 text-sky-300" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-200">
                {ui.levelPrefix(level.level, level.title)}
              </span>
              <h1 className="text-xl font-extrabold sm:text-2xl">
                {ui.heading}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-2xl font-black text-amber-300">{progress.xp} XP</div>
              <div className="text-xs text-sky-100">
                {ui.unitsFraction(completedCount, CIVIC_MODULES.length, percent)}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-300 to-emerald-400 transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Unified Smart Next Step & Readiness Bridge */}
      <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/70 p-5 shadow-sm dark:border-indigo-900 dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0 w-full sm:flex-1">
            <div className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-extrabold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
              <Sparkles className="h-3 w-3 shrink-0" />
              <span>{smartAction.badge}</span>
            </div>
            <h2 className="mt-2 text-base font-extrabold text-slate-900 dark:text-white">
              {smartAction.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              {smartAction.desc}
            </p>
          </div>
          <button
            type="button"
            onClick={smartAction.onClick}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-sky-700"
          >
            <span>{smartAction.cta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-indigo-100 pt-3 text-[11px] font-bold text-slate-600 dark:border-indigo-900/60 dark:text-slate-300">
          <span>
            {isEn ? 'Overall Civic Readiness:' : 'Συνολική Ετοιμότητα Πολίτη:'}{' '}
            <strong className="text-indigo-700 dark:text-indigo-300">{readinessPct}%</strong>
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span>
              {isEn ? 'Theory' : 'Θεωρία'}: {completedCount}/{CIVIC_MODULES.length}
            </span>
            <span>
              {isEn ? 'Scenarios' : 'Σενάρια'}: {unlockedScenarioCount}/{crisisScenarios.length}
            </span>
            <span>
              {isEn ? 'Labs' : 'Εργαστήρια'}: {unlockedLabsCount}/{labsMeta.length}
            </span>
          </div>
        </div>
      </div>

      {/* Classroom Tools Quick Actions */}
      <div className="grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={onOpenHomeworkPass}
          className="bento-card flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#0f2b5c] dark:bg-sky-900/50 dark:text-sky-300">
            <QrCode className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-900">{ui.qrPassTitle}</div>
            <div className="text-xs text-slate-500">{ui.qrPassDesc}</div>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenTeacherQuestions}
          className="bento-card flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-900">
              {ui.questionsTitle(progress.teacherQuestions.length)}
            </div>
            <div className="text-xs text-slate-500">{ui.questionsDesc}</div>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenCertificate}
          className="bento-card flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-900">{ui.certificateTitle}</div>
            <div className="text-xs text-slate-500">
              {completedCount >= CIVIC_MODULES.length
                ? ui.certificateReady
                : ui.certificateLocked(completedCount, CIVIC_MODULES.length)}
            </div>
          </div>
        </button>
      </div>

      {/* SocioSkool 2.0 Quick Cards: SecondLook, Crisis Scenarios & Teacher Tools */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {onOpenSecondLook && (
          <button
            type="button"
            onClick={onOpenSecondLook}
            className="bento-card flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
              <Repeat className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900">
                {ui.secondLookTitle(dueSecondLookCount)}
              </div>
              <div className="text-xs text-slate-500">{ui.secondLookDesc}</div>
            </div>
          </button>
        )}

        {onOpenCrisisSim && (
          <button
            type="button"
            onClick={onOpenCrisisSim}
            className="bento-card flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900">
                {ui.crisisTitle(progress.completedScenarios?.length ?? 0)}
              </div>
              <div className="text-xs text-slate-500">{ui.crisisDesc}</div>
            </div>
          </button>
        )}

        {(onOpenProjector || onOpenScanner || onOpenSmartLink || onOpenStandards) && (
          <div className="flex flex-col justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="text-xs font-black uppercase tracking-wider text-slate-500">
              {ui.teacherToolsTitle}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {onOpenProjector && (
                <button
                  type="button"
                  onClick={onOpenProjector}
                  className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1.5 text-[11px] font-bold text-[#0f2b5c] hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300"
                >
                  <Monitor className="h-3.5 w-3.5" /> {ui.projectorShort}
                </button>
              )}
              {onOpenScanner && (
                <button
                  type="button"
                  onClick={onOpenScanner}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300"
                >
                  <QrCode className="h-3.5 w-3.5" /> {ui.scannerShort}
                </button>
              )}
              {onOpenSmartLink && (
                <button
                  type="button"
                  onClick={onOpenSmartLink}
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  <Link2 className="h-3.5 w-3.5" /> {ui.smartLinkShort}
                </button>
              )}
              {onOpenStandards && (
                <button
                  type="button"
                  onClick={onOpenStandards}
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-800 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300"
                >
                  <FileCheck2 className="h-3.5 w-3.5" /> {ui.standardsShort}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Smart Next Recommendation */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/70 p-5 dark:border-sky-800 dark:bg-sky-950/40">
        <div>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{ui.nextRecommended}</span>
          </span>
          <h2 className="mt-1 text-base font-extrabold text-slate-900">
            {ui.unitPrefix(nextModule.unitNumber, nextModule.title)}
          </h2>
          <p className="text-xs text-slate-600">{nextModule.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => onSelectModule(nextModule.id)}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0284c7] via-[#0c4a6e] to-[#081c34] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:brightness-110"
        >
          <span>{ui.continueBtn}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Badges */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-extrabold text-slate-900">
          {ui.badgesTitle(unlockedBadges.length, CIVIC_BADGES.length)}
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CIVIC_BADGES.map((badge) => {
            const unlocked = unlockedIds.has(badge.id);
            return (
              <div
                key={badge.id}
                className={`flex items-center gap-3 rounded-2xl border p-3.5 transition ${
                  unlocked
                    ? 'border-sky-200 bg-sky-50/50 dark:border-sky-800 dark:bg-sky-950/40'
                    : 'border-slate-200 bg-slate-50 opacity-55'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${badge.color} text-xl text-white`}
                >
                  {badge.icon}
                </div>
                <div>
                  <div className="text-xs font-extrabold text-slate-900">{badge.name}</div>
                  <div className="text-[11px] text-slate-600">{badge.description}</div>
                  <div className="mt-0.5 text-[10px] font-bold text-sky-600">
                    {unlocked ? ui.unlockedBadge : ui.requiredXp(badge.requiredXP)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Crisis Scenario Trophies & Thematic Skills */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-amber-200/80 bg-white p-4 sm:p-5 shadow-sm dark:border-amber-900/40 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex min-w-0 items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <Trophy className="h-5 w-5 text-amber-500 shrink-0" />
            <span>{ui.scenarioTrophiesHeading(unlockedScenarioCount, crisisScenarios.length)}</span>
          </h2>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
            🏆 {unlockedScenarioCount}/{crisisScenarios.length}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {crisisScenarios.map((sc) => {
            const unlocked = completedScenariosSet.has(sc.id);
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() =>
                  onOpenCrisisScenario ? onOpenCrisisScenario(sc.id) : onOpenCrisisSim?.()
                }
                className={`flex w-full min-w-0 flex-col justify-between gap-2.5 overflow-hidden rounded-2xl border-2 p-3.5 sm:p-4 text-left transition ${
                  unlocked
                    ? 'border-amber-300 bg-gradient-to-br from-amber-50/70 via-white to-sky-50/50 shadow-sm hover:border-amber-400 dark:border-amber-700/70 dark:from-amber-950/30 dark:via-slate-900 dark:to-sky-950/20'
                    : 'border-slate-200 bg-slate-50/80 opacity-80 hover:border-sky-300 hover:opacity-100 dark:border-slate-800 dark:bg-slate-900/70'
                }`}
              >
                <div className="flex w-full min-w-0 items-start gap-3">
                  <div
                    className={`flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${
                      unlocked ? sc.trophy.color : 'from-slate-400 to-slate-500'
                    } text-xl sm:text-2xl text-white shadow-sm`}
                  >
                    {unlocked ? sc.trophy.icon : <span className="grayscale opacity-80">{sc.trophy.icon}</span>}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-xs font-black text-slate-900 dark:text-white">
                        {sc.trophy.title}
                      </span>
                      {unlocked ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                          {ui.trophyUnlockedStatus}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          <Lock className="h-2.5 w-2.5 shrink-0" />
                          <span>{sc.axisLabel.split('•')[0].trim()}</span>
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-[11px] font-bold leading-snug text-slate-600 dark:text-slate-300">
                      {sc.title}
                    </div>
                  </div>
                </div>

                <div className="w-full min-w-0 space-y-1.5">
                  <div className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    <span className="min-w-0 flex-1 truncate">{sc.moduleLabel}</span>
                  </div>
                  <div className="flex min-w-0 flex-wrap gap-1">
                    {sc.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${
                          unlocked
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
                            : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {unlocked ? '✓ ' : ''}
                        {skill}
                      </span>
                    ))}
                  </div>
                  {!unlocked && (
                    <div className="flex flex-wrap items-center justify-between gap-1 pt-0.5 text-[10px] font-extrabold text-amber-700 dark:text-amber-400">
                      <span>{ui.trophyLockedHint}</span>
                      <span className="shrink-0">{ui.playToUnlockTrophy}</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Interactive Civic Labs Trophy Cabinet */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-emerald-200/80 bg-white p-4 sm:p-5 shadow-sm dark:border-emerald-900/40 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex min-w-0 items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <Award className="h-5 w-5 text-emerald-600 shrink-0" />
            <span>
              {lang === 'en'
                ? `Interactive Civic Lab Trophies (${unlockedLabsCount}/${labsMeta.length})`
                : `Κατακτήσεις Ειδικών Εργαστηρίων (${unlockedLabsCount}/${labsMeta.length})`}
            </span>
          </h2>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300">
            🏅 {unlockedLabsCount}/{labsMeta.length}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {labsMeta.map((lab) => {
            const unlocked = completedLabsSet.has(lab.id);
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() =>
                  onOpenCivicLab ? onOpenCivicLab(lab.id) : onOpenCrisisSim?.()
                }
                className={`flex w-full min-w-0 flex-col justify-between gap-2.5 overflow-hidden rounded-2xl border-2 p-3.5 sm:p-4 text-left transition ${
                  unlocked
                    ? 'border-emerald-300 bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/50 shadow-sm hover:border-emerald-400 dark:border-emerald-700/70 dark:from-emerald-950/30 dark:via-slate-900 dark:to-sky-950/20'
                    : 'border-slate-200 bg-slate-50/80 opacity-85 hover:border-sky-300 hover:opacity-100 dark:border-slate-800 dark:bg-slate-900/70'
                }`}
              >
                <div className="flex w-full min-w-0 items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${
                      unlocked ? lab.color : 'from-slate-400 to-slate-500'
                    } text-xl text-white shadow-sm`}
                  >
                    {lab.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-xs font-black text-slate-900 dark:text-white">
                        {lab.trophyTitle}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black ${
                          unlocked
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {unlocked ? ui.trophyUnlockedStatus : lab.shortTitle}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] font-bold leading-snug text-slate-600 dark:text-slate-300">
                      {lab.shortTitle}
                    </div>
                  </div>
                </div>

                <div className="w-full min-w-0 space-y-1.5">
                  <div className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    <span className="min-w-0 flex-1 truncate">{lab.moduleLabel}</span>
                  </div>
                  <div className="flex min-w-0 flex-wrap gap-1">
                    {lab.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${
                          unlocked
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
                            : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {unlocked ? '✓ ' : ''}
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 12-Module Roadmap */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">
            {ui.roadmapTitle}
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{ui.resetBtn}</span>
          </button>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {CIVIC_MODULES.map((mod) => {
            const done = progress.completedModules.includes(mod.id);
            const axis = CIVIC_AXES.find((a) => a.id === mod.axisId)!;
            const score = progress.quizScores[mod.id];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className="flex w-full min-w-0 items-center justify-between gap-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition hover:border-sky-300"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-sky-600">
                    {axis.icon} {ui.unitPrefix(mod.unitNumber, '')}
                  </div>
                  <div className="truncate text-xs font-extrabold text-slate-900">{mod.title}</div>
                </div>
                {done ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    {score ?? 100}%
                  </span>
                ) : (
                  <span className="shrink-0 text-[11px] font-semibold text-slate-400">
                    {ui.stepOf5(progress.moduleStepProgress[mod.id] ?? 1)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
