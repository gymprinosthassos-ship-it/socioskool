import { Suspense, lazy, useEffect, useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import type { AppLanguage, PilotRunRecord, StudyStyle, ViewMode } from '../../types';
import { getCivicLabsMeta, type CivicLabId } from '../../types/civicLabs';
import { OFFICIAL_CIVIC_SOURCES } from '../../data/officialCivicSources';
import { normalizeLang } from '../../services/i18n';
import { soundService } from '../../services/soundService';
import { CrisisSimulatorView } from '../CrisisSim/CrisisSimulatorView';

const RightsDeskLab = lazy(() =>
  import('./RightsDeskLab').then((m) => ({ default: m.RightsDeskLab }))
);
const FactCheckDeskLab = lazy(() =>
  import('./FactCheckDeskLab').then((m) => ({ default: m.FactCheckDeskLab }))
);
const MunicipalPieLab = lazy(() =>
  import('./MunicipalPieLab').then((m) => ({ default: m.MunicipalPieLab }))
);
const ClassJudgeLab = lazy(() =>
  import('./ClassJudgeLab').then((m) => ({ default: m.ClassJudgeLab }))
);

export type SimHubTabId = 'scenarios' | CivicLabId;

interface CivicSimulationsHubProps {
  onEarnXP: (xp: number) => void;
  onNavigate?: (view: ViewMode) => void;
  initialScenarioId?: string | null;
  initialTab?: SimHubTabId;
  studyStyle?: StudyStyle;
  completedScenarioIds?: string[];
  completedLabIds?: string[];
  onCompleteScenario?: (scenarioId: string) => void;
  onCompleteLab?: (labId: CivicLabId) => void;
  language?: AppLanguage;
  onRecordPilotRun?: (record: PilotRunRecord) => void;
}

export function CivicSimulationsHub({
  onEarnXP,
  onNavigate,
  initialScenarioId,
  initialTab = 'scenarios',
  studyStyle = 'standard',
  completedScenarioIds = [],
  completedLabIds = [],
  onCompleteScenario,
  onCompleteLab,
  language,
  onRecordPilotRun,
}: CivicSimulationsHubProps) {
  const lang = normalizeLang(language);
  const isEn = lang === 'en';
  const labsMeta = getCivicLabsMeta(lang);
  const [activeTab, setActiveTab] = useState<SimHubTabId>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const completedLabsSet = new Set(completedLabIds);
  const completedScenariosCount = completedScenarioIds.length;

  const handleSelectTab = (tab: SimHubTabId) => {
    soundService.playPop();
    setActiveTab(tab);
  };

  return (
    <section className="mx-auto max-w-4xl min-w-0 space-y-5">
      {/* Unified 5-Tab Hub Switcher: 10 Crisis Scenarios + 4 Interactive Labs */}
      <div
        role="tablist"
        aria-label={isEn ? 'Interactive Civic Labs & Crisis Simulations' : 'Διαδραστικά Εργαστήρια & Σενάρια Κρίσης'}
        className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'scenarios'}
          onClick={() => handleSelectTab('scenarios')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition ${
            activeTab === 'scenarios'
              ? 'bg-[#0f2b5c] text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          <span>🛡️</span>
          <span>{isEn ? 'Crisis Scenarios (10)' : 'Σενάρια Κρίσης (10)'}</span>
          <span className="rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-black">
            {completedScenariosCount}/10
          </span>
        </button>

        {labsMeta.map((lab) => {
          const active = activeTab === lab.id;
          const done = completedLabsSet.has(lab.id);
          return (
            <button
              key={lab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectTab(lab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition ${
                active
                  ? `bg-gradient-to-r ${lab.color} text-white shadow-sm`
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <span>{lab.icon}</span>
              <span>{lab.shortTitle}</span>
              {done && <span className="text-[10px] font-black">✓</span>}
            </button>
          );
        })}
      </div>

      {activeTab === 'scenarios' && (
        <CrisisSimulatorView
          onEarnXP={onEarnXP}
          onNavigate={onNavigate}
          initialScenarioId={initialScenarioId}
          studyStyle={studyStyle}
          completedScenarioIds={completedScenarioIds}
          onCompleteScenario={onCompleteScenario}
          language={lang}
          onRecordPilotRun={onRecordPilotRun}
        />
      )}

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm font-bold text-slate-600">
            {isEn ? 'Loading lab...' : 'Φόρτωση εργαστηρίου...'}
          </div>
        }
      >
        {activeTab === 'lab-rights-desk' && (
          <RightsDeskLab
            language={lang}
            studyStyle={studyStyle}
            onEarnXP={onEarnXP}
            onCompleteLab={(id) => onCompleteLab?.(id)}
          />
        )}
        {activeTab === 'lab-fact-check' && (
          <FactCheckDeskLab
            language={lang}
            studyStyle={studyStyle}
            onEarnXP={onEarnXP}
            onCompleteLab={(id) => onCompleteLab?.(id)}
          />
        )}
        {activeTab === 'lab-municipal-pie' && (
          <MunicipalPieLab
            language={lang}
            studyStyle={studyStyle}
            onEarnXP={onEarnXP}
            onCompleteLab={(id) => onCompleteLab?.(id)}
          />
        )}
        {activeTab === 'lab-class-judge' && (
          <ClassJudgeLab
            language={lang}
            studyStyle={studyStyle}
            onEarnXP={onEarnXP}
            onCompleteLab={(id) => onCompleteLab?.(id)}
          />
        )}
      </Suspense>

      {activeTab !== 'scenarios' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-700 dark:text-slate-200">
              <BookOpen className="h-3.5 w-3.5 text-sky-600" />
              <span>{isEn ? 'Reference Sources:' : 'Πηγές Τεκμηρίωσης:'}</span>
            </span>
            {OFFICIAL_CIVIC_SOURCES.filter((s) =>
              activeTab === 'lab-rights-desk' || activeTab === 'lab-class-judge'
                ? s.id === 'src-parliament' || s.id === 'src-children-ombudsman'
                : s.id === 'src-eu-corner' || s.id === 'src-photodentro'
            ).map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-bold text-slate-700 hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <span>{src.title}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('textbooks')}
              className="font-extrabold text-sky-700 hover:underline dark:text-sky-300"
            >
              {isEn ? 'All Textbooks & Sources →' : 'Όλα τα Βιβλία & Πηγές →'}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
