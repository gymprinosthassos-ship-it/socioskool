import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  Landmark,
  Play,
  Rocket,
  Search,
  ShieldAlert,
  Shuffle,
  Volume2,
  X,
} from 'lucide-react';
import type { AppLanguage, ModuleData, StudentProgress, ThematicAxisId } from '../types';
import { CIVIC_AXES } from '../data/civicAxesData';
import { CIVIC_MODULES } from '../data/modules';
import { AXIS_LABELS_EN, getUIStrings, normalizeLang } from '../services/i18n';
import { useSpeech } from '../services/speechService';
import { soundService } from '../services/soundService';

interface ModuleBrowserProps {
  progress: StudentProgress;
  onSelectModule: (moduleId: string) => void;
  onOpenSolon: () => void;
  onOpenCrisisSim?: () => void;
  onAskTeacherQuestion?: (moduleId: string, moduleTitle: string) => void;
  language?: AppLanguage;
}

export function ModuleBrowser({
  progress,
  onSelectModule,
  onOpenSolon,
  onOpenCrisisSim,
  onAskTeacherQuestion,
  language,
}: ModuleBrowserProps) {
  const lang = normalizeLang(language);
  const ui = getUIStrings(lang).browser;
  const [selectedAxis, setSelectedAxis] = useState<'ALL' | ThematicAxisId>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [summaryModule, setSummaryModule] = useState<ModuleData | null>(null);
  const { speak } = useSpeech();

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CIVIC_MODULES.filter((mod) => {
      if (selectedAxis !== 'ALL' && mod.axisId !== selectedAxis) return false;
      if (!q) return true;
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.chapterTitle.toLowerCase().includes(q) ||
        mod.id.toLowerCase().includes(q) ||
        mod.coreConcepts.some((c) => c.term.toLowerCase().includes(q))
      );
    });
  }, [selectedAxis, searchQuery]);

  const handleRandomModule = () => {
    const pool = filteredModules.length > 0 ? filteredModules : CIVIC_MODULES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    soundService.playChime();
    onSelectModule(pick.id);
  };

  return (
    <section className="space-y-5">
      {/* Featured Crisis Simulator Callout */}
      {onOpenCrisisSim && (
        <div className="flex flex-col justify-between gap-3 rounded-3xl border border-amber-300/60 bg-gradient-to-r from-[#0f2b5c] via-[#0c3559] to-[#07192f] p-4 text-white shadow-md sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-3 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                {ui.crisisBadge(progress.completedScenarios?.length ?? 0)}
              </div>
              <div className="text-sm font-extrabold sm:text-base">
                {ui.crisisHeadline}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenCrisisSim}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-slate-950 shadow transition hover:bg-amber-300"
          >
            <span>{ui.crisisStartBtn}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {lang === 'en' && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 px-4 py-3 text-xs text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200">
          <div className="font-extrabold">{ui.enNoticeTitle}</div>
          <p className="mt-0.5 leading-relaxed">{ui.enNoticeBody}</p>
        </div>
      )}

      {/* Search & Axis Filter Bar */}
      <div className="space-y-3">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchAria}
              className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <button
            type="button"
            onClick={handleRandomModule}
            className="flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0f2b5c] shadow-sm transition hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300 dark:hover:bg-slate-800"
          >
            <Shuffle className="h-4 w-4" />
            <span>{ui.randomUnit}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 pb-1">
          <button
            type="button"
            onClick={() => setSelectedAxis('ALL')}
            className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              selectedAxis === 'ALL'
                ? 'bg-[#0f2b5c] text-white shadow-sm dark:bg-sky-600'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {ui.allUnits(CIVIC_MODULES.length)}
          </button>
          {CIVIC_AXES.map((axis) => {
            const active = selectedAxis === axis.id;
            const axisShort =
              lang === 'en' ? AXIS_LABELS_EN[axis.id]?.shortTitle ?? axis.shortTitle : axis.shortTitle;
            return (
              <button
                key={axis.id}
                type="button"
                onClick={() => setSelectedAxis(axis.id)}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? `bg-gradient-to-r ${axis.bgGradient} text-white shadow-sm`
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <span>{axis.icon}</span>
                <span>{ui.axisPrefix(axis.number, axisShort)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modules Bento Grid */}
      {filteredModules.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          {ui.noResults}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredModules.map((mod) => {
            const axis = CIVIC_AXES.find((a) => a.id === mod.axisId)!;
            const isCompleted = progress.completedModules.includes(mod.id);
            const savedStep = progress.moduleStepProgress[mod.id] ?? 1;
            const hasStarted = savedStep > 1 && !isCompleted;
            const score = progress.quizScores[mod.id];

            return (
              <article
                key={mod.id}
                className="bento-card flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                {/* Top Axis Accent Bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${axis.bgGradient}`} />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r ${axis.bgGradient} px-2.5 py-0.5 text-[11px] font-bold text-white`}
                      >
                        <span>{axis.icon}</span>
                        <span>{ui.unitLabel(mod.unitNumber)}</span>
                      </span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{score !== undefined ? `${score}%` : ui.completedLabel}</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold text-slate-400">
                          {mod.bookPages}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 text-base font-extrabold text-slate-900">{mod.title}</h2>
                    <p className="mt-1 text-xs text-slate-600">{mod.subtitle}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {mod.coreConcepts.map((c) => (
                        <span
                          key={c.id}
                          className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {c.term}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer matching screenshot aesthetic */}
                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        soundService.playPop();
                        onSelectModule(mod.id);
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0284c7] via-[#0c4a6e] to-[#081c34] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110"
                    >
                      {hasStarted ? (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>{ui.continueStep(savedStep)}</span>
                        </>
                      ) : (
                        <>
                          <Rocket className="h-3.5 w-3.5" />
                          <span>{ui.startLab}</span>
                        </>
                      )}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          soundService.playPop();
                          setSummaryModule(mod);
                        }}
                        className="flex items-center justify-center gap-1 rounded-xl bg-[#0f172a] px-2 py-1.5 text-[11px] font-bold text-slate-100 transition hover:bg-slate-800"
                      >
                        <Clock className="h-3 w-3 text-sky-400" />
                        <span>{ui.quickSummary}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          soundService.playPop();
                          onOpenSolon();
                        }}
                        className="flex items-center justify-center gap-1 rounded-xl bg-[#0f172a] px-2 py-1.5 text-[11px] font-bold text-sky-300 transition hover:bg-slate-800"
                      >
                        <Landmark className="h-3 w-3" />
                        <span>{ui.solon}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          soundService.playPop();
                          onAskTeacherQuestion?.(mod.id, mod.title);
                        }}
                        className="flex items-center justify-center gap-1 rounded-xl bg-[#0f172a] px-2 py-1.5 text-[11px] font-bold text-rose-300 transition hover:bg-slate-800"
                      >
                        <HelpCircle className="h-3 w-3" />
                        <span>{ui.askTeacher}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 2' Ουσία Quick Summary Modal */}
      {summaryModule && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-summary-title"
        >
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                  {ui.quickSummary} • {summaryModule.chapterTitle}
                </span>
                <h3 id="quick-summary-title" className="mt-1 text-lg font-extrabold text-slate-900">
                  {summaryModule.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSummaryModule(null)}
                aria-label={ui.closeSummary}
                className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {summaryModule.coreConcepts.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <div className="text-sm font-extrabold text-[#0f2b5c] dark:text-sky-300">
                    {c.term}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-700">{c.shortDef}</p>
                </div>
              ))}
              <blockquote className="rounded-2xl border-l-4 border-sky-500 bg-sky-50/70 p-3.5 text-xs italic text-slate-700 dark:bg-sky-950/40">
                {summaryModule.introDilemma.solonQuote}
              </blockquote>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const text = `${summaryModule.title}. ${summaryModule.coreConcepts
                    .map((c) => `${c.term}: ${c.shortDef}`)
                    .join(' ')}`;
                  speak(text);
                }}
                className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
              >
                <Volume2 className="h-4 w-4" />
                <span>{ui.listen}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = summaryModule.id;
                  setSummaryModule(null);
                  onSelectModule(id);
                }}
                className="flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-600"
              >
                <span>{ui.startLab}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
