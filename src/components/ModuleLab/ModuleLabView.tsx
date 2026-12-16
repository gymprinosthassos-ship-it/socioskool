import { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Compass, ExternalLink, FlaskConical, Quote, Trophy, Volume2 } from 'lucide-react';
import type { AppLanguage, ModuleData, StudentProgress, StudyStyle } from '../../types';
import { getCivicLabsMeta, type CivicLabId } from '../../types/civicLabs';
import { CIVIC_AXES } from '../../data/civicAxesData';
import { getCrisisScenarios } from '../../data/crisisScenarios';
import { getOfficialSourcesForAxis } from '../../data/officialCivicSources';
import { normalizeLang } from '../../services/i18n';
import { useSpeech } from '../../services/speechService';
import { StepSources } from './StepSources';
import { StepConcepts } from './StepConcepts';
import { StepCategorization } from './StepCategorization';
import { StepActionDilemma } from './StepActionDilemma';
import { StepFinalExercises } from './StepFinalExercises';
import { MODULE_FINAL_EXERCISES } from '../../data/modules/moduleExercises';

interface ModuleLabViewProps {
  module: ModuleData;
  progress: StudentProgress;
  studyStyle?: StudyStyle;
  language?: AppLanguage;
  onBack: () => void;
  onStepAdvance: (moduleId: string, stepNumber: number) => void;
  onCompleteModule: (moduleId: string, scorePercent: number, speedrunBonus: boolean) => void;
  onRecordWrong?: (questionId: string) => void;
  onEnableClearStyle?: () => void;
  onOpenSolon: () => void;
  onOpenScenario?: (scenarioId: string) => void;
  onOpenCivicLab?: (labId: CivicLabId) => void;
}

const STEPS = [
  { num: 1, label: 'Πηγές' },
  { num: 2, label: 'Έννοιες' },
  { num: 3, label: 'Κατηγοριοποίηση' },
  { num: 4, label: 'Δίλημμα' },
  { num: 5, label: '5 Ασκήσεις' },
];

export function ModuleLabView({
  module,
  progress,
  studyStyle = 'standard',
  language = 'el',
  onBack,
  onStepAdvance,
  onCompleteModule,
  onRecordWrong,
  onEnableClearStyle,
  onOpenSolon,
  onOpenScenario,
  onOpenCivicLab,
}: ModuleLabViewProps) {
  const lang = normalizeLang(language);
  const isEn = lang === 'en';
  const savedStep = progress.moduleStepProgress[module.id] ?? 1;
  const [activeStep, setActiveStep] = useState<number>(Math.min(Math.max(savedStep, 1), 5));
  const [maxUnlocked, setMaxUnlocked] = useState<number>(Math.min(Math.max(savedStep, 1), 5));
  const { speak } = useSpeech();

  const axis = CIVIC_AXES.find((a) => a.id === module.axisId)!;
  const matchingScenarios = getCrisisScenarios(lang).filter((s) =>
    s.moduleIds.includes(module.id)
  );
  const matchingLabs = getCivicLabsMeta(lang).filter((l) => l.moduleIds.includes(module.id));
  const officialSources = getOfficialSourcesForAxis(module.axisId, module.id);
  const completedScenariosSet = new Set(progress.completedScenarios ?? []);
  const completedLabsSet = new Set(progress.completedLabs ?? []);

  const advanceTo = (nextStep: number) => {
    setMaxUnlocked((prev) => Math.max(prev, nextStep));
    setActiveStep(nextStep);
    onStepAdvance(module.id, nextStep);
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Πίσω στις Ενότητες</span>
        </button>

        <button
          type="button"
          onClick={onOpenSolon}
          title="Οδηγός Ύλης — Γλωσσάρι & Ερωτήσεις ΚΠΑ"
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0f2b5c] to-sky-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95"
        >
          <img
            src="/images/solon_icon.webp"
            alt="Σόλων"
            className="h-5 w-5 rounded-full border border-amber-300/70 bg-[#07192f] object-cover"
          />
          <span>Οδηγός Ύλης</span>
        </button>
      </div>

      {/* Module Header & Intro Dilemma */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${axis.bgGradient} px-3 py-1 text-xs font-bold text-white`}
          >
            <span>{axis.icon}</span>
            <span>
              Ενότητα {module.unitNumber} • {module.chapterTitle}
            </span>
          </span>
          <span className="text-xs font-semibold text-slate-400">{module.bookPages}</span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold text-slate-900">{module.title}</h1>
        <p className="mt-1 text-sm text-slate-600">{module.subtitle}</p>

        <div className="mt-4 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-800 dark:bg-sky-950/40">
          <div className="flex items-start justify-between gap-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
              Εισαγωγικός Προβληματισμός
            </div>
            <button
              type="button"
              onClick={() =>
                speak(`${module.introDilemma.situation} ${module.introDilemma.question}`)
              }
              aria-label="Ακρόαση εισαγωγής"
              className="rounded-lg p-1 text-sky-700 hover:bg-sky-100 dark:text-sky-300"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 text-sm text-slate-800">{module.introDilemma.situation}</p>
          <p className="mt-2 text-sm font-bold text-[#0f2b5c] dark:text-sky-200">
            {module.introDilemma.question}
          </p>
          <div className="mt-3 flex items-start gap-2 text-xs italic text-slate-600">
            <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-500" />
            <span>{module.introDilemma.solonQuote}</span>
          </div>
        </div>
      </section>

      {/* 5-Step Progress Bar */}
      <nav aria-label="Βήματα ενότητας" className="grid grid-cols-5 gap-2">
        {STEPS.map((s) => {
          const isCurrent = activeStep === s.num;
          const isUnlocked = true;
          const isDone = s.num < maxUnlocked || progress.completedModules.includes(module.id);

          return (
            <button
              key={s.num}
              type="button"
              disabled={!isUnlocked}
              onClick={() => setActiveStep(s.num)}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl border px-1 py-2 text-center sm:px-2 sm:py-2.5 ${
                isCurrent
                  ? 'border-[#0f2b5c] bg-[#0f2b5c] text-white shadow-sm dark:border-sky-500 dark:bg-sky-600'
                  : isUnlocked
                  ? 'border-slate-200 bg-white text-slate-800 hover:border-sky-300'
                  : 'border-slate-200 bg-slate-100 text-slate-400 opacity-60 cursor-not-allowed'
              }`}
            >
              <span className="flex flex-col items-center gap-0.5 text-[11px] font-extrabold sm:flex-row sm:gap-1 sm:text-xs">
                {isDone && !isCurrent && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                <span>Βήμα {s.num}</span>
              </span>
              <span className="hidden text-[11px] font-semibold sm:inline">{s.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Active Step Content */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        {activeStep === 1 && (
          <StepSources sources={module.sources} onComplete={() => advanceTo(2)} />
        )}
        {activeStep === 2 && (
          <StepConcepts
            moduleTitle={module.title}
            concepts={module.coreConcepts}
            onComplete={() => advanceTo(3)}
          />
        )}
        {activeStep === 3 && module.categorization && (
          <StepCategorization task={module.categorization} onComplete={() => advanceTo(4)} />
        )}
        {activeStep === 4 && (
          <StepActionDilemma task={module.actionTask} onComplete={() => advanceTo(5)} />
        )}
        {activeStep === 5 && (
          <StepFinalExercises
            moduleId={module.id}
            exercises={MODULE_FINAL_EXERCISES[module.id]}
            studyStyle={studyStyle}
            onCompleteModule={(scorePercent, speedrunBonus) => {
              onCompleteModule(module.id, scorePercent, speedrunBonus);
            }}
            onRecordWrong={onRecordWrong}
            onEnableClearStyle={onEnableClearStyle}
          />
        )}
      </section>

      {/* Contextual Bridge to Matching Scenarios & Civic Labs */}
      {(matchingScenarios.length > 0 || matchingLabs.length > 0) &&
        (onOpenScenario || onOpenCivicLab) && (
          <section className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/70 p-5 shadow-sm dark:border-indigo-900 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                  {isEn ? 'Apply This Unit in Practice' : 'Εφάρμοσε την ενότητα στην πράξη'}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {isEn
                    ? 'Jump directly to interactive scenarios & civic labs linked to this unit.'
                    : 'Συνδέσου κατευθείαν με τα σενάρια και τα διαδραστικά εργαστήρια αυτής της ενότητας.'}
                </p>
              </div>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {onOpenScenario &&
                matchingScenarios.map((scenario) => {
                  const isDone = completedScenariosSet.has(scenario.id);
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      onClick={() => onOpenScenario(scenario.id)}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-indigo-200 bg-white p-3.5 text-left transition hover:border-indigo-400 hover:shadow-sm dark:border-indigo-800 dark:bg-slate-800"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                          <Compass className="h-3.5 w-3.5 shrink-0" />
                          <span>{isEn ? 'Crisis Scenario' : 'Σενάριο Κρίσης'}</span>
                        </div>
                        <div className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                          {scenario.title}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {scenario.trophy.title}
                        </div>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          isDone
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
                            : 'bg-indigo-600 text-white'
                        }`}
                      >
                        {isDone && <Trophy className="h-3 w-3" />}
                        <span>{isDone ? (isEn ? 'Completed' : 'Ολοκληρώθηκε') : (isEn ? 'Play' : 'Παίξε')}</span>
                      </span>
                    </button>
                  );
                })}

              {onOpenCivicLab &&
                matchingLabs.map((lab) => {
                  const isDone = completedLabsSet.has(lab.id);
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => onOpenCivicLab(lab.id)}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-sky-200 bg-white p-3.5 text-left transition hover:border-sky-400 hover:shadow-sm dark:border-sky-800 dark:bg-slate-800"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                          <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                          <span>{isEn ? 'Civic Lab' : 'Εργαστήριο Πολίτη'}</span>
                        </div>
                        <div className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                          {lab.icon} {lab.title}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {lab.subtitle}
                        </div>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          isDone
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
                            : 'bg-sky-600 text-white'
                        }`}
                      >
                        {isDone && <Trophy className="h-3 w-3" />}
                        <span>{isDone ? (isEn ? 'Completed' : 'Ολοκληρώθηκε') : (isEn ? 'Open' : 'Άνοιγμα')}</span>
                      </span>
                    </button>
                  );
                })}
            </div>
          </section>
        )}

      {/* Contextual Official Institutional Sources */}
      {officialSources.length > 0 && (
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <BookOpen className="h-3.5 w-3.5 text-sky-600" />
            <span>
              {isEn ? 'Official Institutional Sources for This Unit' : 'Επίσημες Πηγές Τεκμηρίωσης Ενότητας'}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {officialSources.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 transition hover:border-sky-300 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <span>{src.title}</span>
                <ExternalLink className="h-3 w-3 shrink-0 text-sky-600" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
