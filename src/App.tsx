import { lazy, Suspense, useEffect, useState } from 'react';
import { App as CapApp } from '@capacitor/app';
import { Sparkles, VolumeX, X } from 'lucide-react';
import type { AccessibilitySettings, PilotRunRecord, StudentProgress, ViewMode } from './types';
import type { CivicLabId } from './types/civicLabs';
import type { SimHubTabId } from './components/CivicLabs/CivicSimulationsHub';
import {
  addTeacherQuestion,
  applyAccessibilityToDOM,
  deleteTeacherQuestion,
  exportBackupJSON,
  importBackupJSON,
  loadProgress,
  loadSettings,
  resetProgress,
  saveProgress,
  saveSettings,
  toggleTeacherQuestionAnswered,
} from './services/storageService';
import { soundService } from './services/soundService';
import { speechService, useSpeech } from './services/speechService';
import { getStyleAccessibilityPatch, parseSmartLinkFromUrl } from './services/smartLinkService';
import { getSecondLookStats, SECOND_LOOK_EVENT } from './services/secondLookService';
import { getUIStrings, normalizeLang } from './services/i18n';
import { CIVIC_MODULES } from './data/modules';
import { Header } from './components/Header';
import { BottomNavBar } from './components/BottomNavBar';
import { ModuleBrowser } from './components/ModuleBrowser';
import { SolonTutorModal } from './components/SolonTutorModal';
import { HomeworkPassModal } from './components/Modals/HomeworkPassModal';
import { TeacherQuestionsModal } from './components/Modals/TeacherQuestionsModal';
import { SuccessCertificateModal } from './components/Modals/SuccessCertificateModal';

const ModuleLabView = lazy(() =>
  import('./components/ModuleLab/ModuleLabView').then((m) => ({ default: m.ModuleLabView }))
);
const ExerciseArenaView = lazy(() =>
  import('./components/Arena/ExerciseArenaView').then((m) => ({ default: m.ExerciseArenaView }))
);
const TextbookReaderView = lazy(() =>
  import('./components/TextbookReaderView').then((m) => ({ default: m.TextbookReaderView }))
);
const LearningPathView = lazy(() =>
  import('./components/LearningPathView').then((m) => ({ default: m.LearningPathView }))
);
const CivicSimulationsHub = lazy(() =>
  import('./components/CivicLabs/CivicSimulationsHub').then((m) => ({
    default: m.CivicSimulationsHub,
  }))
);
const SmartLinkModal = lazy(() =>
  import('./components/Modals/SmartLinkModal').then((m) => ({ default: m.SmartLinkModal }))
);
const SecondLookModal = lazy(() =>
  import('./components/Modals/SecondLookModal').then((m) => ({ default: m.SecondLookModal }))
);
const TeacherScannerModal = lazy(() =>
  import('./components/Modals/TeacherScannerModal').then((m) => ({
    default: m.TeacherScannerModal,
  }))
);
const ClassroomProjectorModal = lazy(() =>
  import('./components/Modals/ClassroomProjectorModal').then((m) => ({
    default: m.ClassroomProjectorModal,
  }))
);
const StandardsInfoModal = lazy(() =>
  import('./components/Modals/StandardsInfoModal').then((m) => ({
    default: m.StandardsInfoModal,
  }))
);

export function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('modules');
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [settings, setSettings] = useState<AccessibilitySettings>(() => loadSettings());
  const [solonOpen, setSolonOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [questionsOpen, setQuestionsOpen] = useState(false);
  const [questionModuleId, setQuestionModuleId] = useState<string | null>(null);
  const [certOpen, setCertOpen] = useState(false);
  const [smartLinkOpen, setSmartLinkOpen] = useState(false);
  const [smartLinkModuleId, setSmartLinkModuleId] = useState<string | null>(null);
  const [secondLookOpen, setSecondLookOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [projectorOpen, setProjectorOpen] = useState(false);
  const [projectorFocusModuleIds, setProjectorFocusModuleIds] = useState<string[] | undefined>(
    undefined
  );
  const [standardsOpen, setStandardsOpen] = useState(false);
  const [initialScenarioId, setInitialScenarioId] = useState<string | null>(null);
  const [activeSimHubTab, setActiveSimHubTab] = useState<SimHubTabId>('scenarios');
  const [isStyleLocked, setIsStyleLocked] = useState(false);
  const [teacherNoteBanner, setTeacherNoteBanner] = useState<string | null>(null);
  const [dueSecondLookCount, setDueSecondLookCount] = useState<number>(() => getSecondLookStats().dueCount);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const { speaking, stop } = useSpeech();
  const lang = normalizeLang(settings.language);
  const ui = getUIStrings(lang).app;

  useEffect(() => {
    const link = parseSmartLinkFromUrl();
    if (!link) return;
    if (link.style || link.language) {
      const patch = link.style ? getStyleAccessibilityPatch(link.style) : {};
      setSettings((prev) => {
        const next: AccessibilitySettings = {
          ...prev,
          ...patch,
          ...(link.language ? { language: link.language } : {}),
        };
        saveSettings(next);
        return next;
      });
    }
    if (link.locked) setIsStyleLocked(true);
    if (link.teacherNote) setTeacherNoteBanner(link.teacherNote);
    if (link.labId) {
      setActiveSimHubTab(link.labId as SimHubTabId);
      setCurrentView('crisis-sim');
    } else if (link.scenarioId) {
      setInitialScenarioId(link.scenarioId);
      setActiveSimHubTab('scenarios');
      setCurrentView('crisis-sim');
    } else if (link.moduleId) {
      setSelectedModuleId(link.moduleId);
      setCurrentView('module-view');
    } else if (link.view) {
      setCurrentView(link.view);
    }
  }, []);

  useEffect(() => {
    const refreshStats = () => setDueSecondLookCount(getSecondLookStats().dueCount);
    refreshStats();
    window.addEventListener(SECOND_LOOK_EVENT, refreshStats);
    return () => window.removeEventListener(SECOND_LOOK_EVENT, refreshStats);
  }, []);

  useEffect(() => {
    applyAccessibilityToDOM(settings);
    soundService.setEnabled(settings.soundEnabled);
    speechService.setEnabled(settings.ttsEnabled);
    speechService.setLanguage(normalizeLang(settings.language));
  }, [settings]);

  useEffect(() => {
    let removeListener: (() => void) | undefined;
    void CapApp.addListener('backButton', () => {
      if (standardsOpen) setStandardsOpen(false);
      else if (projectorOpen) setProjectorOpen(false);
      else if (scannerOpen) setScannerOpen(false);
      else if (smartLinkOpen) setSmartLinkOpen(false);
      else if (secondLookOpen) setSecondLookOpen(false);
      else if (solonOpen) setSolonOpen(false);
      else if (passOpen) setPassOpen(false);
      else if (questionsOpen) setQuestionsOpen(false);
      else if (certOpen) setCertOpen(false);
      else if (currentView !== 'modules') setCurrentView('modules');
      else void CapApp.exitApp();
    }).then((handle) => {
      removeListener = () => void handle.remove();
    });
    return () => removeListener?.();
  }, [standardsOpen, projectorOpen, scannerOpen, smartLinkOpen, secondLookOpen, solonOpen, passOpen, questionsOpen, certOpen, currentView]);

  const handleUpdateSettings = (patch: Partial<AccessibilitySettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
    soundService.playPop();
  };

  const handleExportBackup = () => {
    const json = exportBackupJSON(progress, settings);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `socioskool-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice(ui.backupSaved);
    setTimeout(() => setBackupNotice(null), 3000);
  };

  const handleImportBackup = async (file: File) => {
    const text = await file.text();
    const restored = importBackupJSON(text);
    if (!restored) {
      setBackupNotice(ui.backupInvalid);
      setTimeout(() => setBackupNotice(null), 3000);
      return;
    }
    setProgress(restored.progress);
    setSettings(restored.settings);
    soundService.playSuccess();
    setBackupNotice(ui.backupRestored);
    setTimeout(() => setBackupNotice(null), 3000);
  };

  const handleStepAdvance = (moduleId: string, stepNumber: number) => {
    setProgress((prev) => {
      const currentSaved = prev.moduleStepProgress[moduleId] ?? 1;
      if (stepNumber <= currentSaved) return prev;
      const updated: StudentProgress = {
        ...prev,
        moduleStepProgress: { ...prev.moduleStepProgress, [moduleId]: stepNumber },
        xp: prev.xp + 15,
      };
      saveProgress(updated);
      return updated;
    });
  };

  const handleCompleteModule = (moduleId: string, scorePercent: number, speedrunBonus: boolean) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedModules.includes(moduleId);
      const prevBest = prev.quizScores[moduleId] ?? 0;
      const earnedXP = (alreadyDone ? 25 : 100) + (scorePercent === 100 ? 25 : 0) + (speedrunBonus ? 20 : 0);

      const updated: StudentProgress = {
        ...prev,
        completedModules: alreadyDone ? prev.completedModules : [...prev.completedModules, moduleId],
        moduleStepProgress: { ...prev.moduleStepProgress, [moduleId]: 5 },
        quizScores: { ...prev.quizScores, [moduleId]: Math.max(prevBest, scorePercent) },
        xp: prev.xp + earnedXP,
      };
      saveProgress(updated);
      return updated;
    });
  };

  const handleEarnXP = (xp: number) => {
    setProgress((prev) => {
      const updated: StudentProgress = { ...prev, xp: prev.xp + xp };
      saveProgress(updated);
      return updated;
    });
  };

  const handleCompleteScenario = (scenarioId: string) => {
    setProgress((prev) => {
      const prevList = prev.completedScenarios ?? [];
      if (prevList.includes(scenarioId)) return prev;
      const updated: StudentProgress = {
        ...prev,
        completedScenarios: [...prevList, scenarioId],
      };
      saveProgress(updated);
      return updated;
    });
  };

  const handleCompleteLab = (labId: CivicLabId) => {
    setProgress((prev) => {
      const prevList = prev.completedLabs ?? [];
      if (prevList.includes(labId)) return prev;
      const updated: StudentProgress = {
        ...prev,
        completedLabs: [...prevList, labId],
      };
      saveProgress(updated);
      return updated;
    });
  };

  const handleRecordPilotRun = (record: PilotRunRecord) => {
    setProgress((prev) => {
      const prevRuns = prev.pilotRuns ?? [];
      const existingIdx = prevRuns.findIndex((r) => r.completedAt === record.completedAt);
      const nextRuns =
        existingIdx >= 0
          ? prevRuns.map((r, i) => (i === existingIdx ? record : r))
          : [...prevRuns, record].slice(-30);
      const updated: StudentProgress = {
        ...prev,
        pilotRuns: nextRuns,
      };
      saveProgress(updated);
      return updated;
    });
  };

  const handleRecordWrongQuestion = (questionId: string) => {
    setProgress((prev) => {
      const prevList = prev.missedQuestionIds ?? [];
      if (prevList.includes(questionId)) return prev;
      const updated: StudentProgress = {
        ...prev,
        missedQuestionIds: [...prevList, questionId],
      };
      saveProgress(updated);
      return updated;
    });
  };

  const handleUpdateProfile = (patch: Partial<StudentProgress['profile']>) => {
    setProgress((prev) => {
      const updated: StudentProgress = {
        ...prev,
        profile: { ...prev.profile, ...patch },
      };
      saveProgress(updated);
      return updated;
    });
  };

  return (
    <div className="flex min-h-screen flex-col pb-28 md:pb-8">
      <Header
        currentView={currentView}
        onNavigate={setCurrentView}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        progress={progress}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
        onOpenSolon={() => setSolonOpen(true)}
        isStyleLocked={isStyleLocked}
        dueSecondLookCount={dueSecondLookCount}
        onOpenSecondLook={() => setSecondLookOpen(true)}
        onOpenProjector={() => setProjectorOpen(true)}
        onOpenScanner={() => setScannerOpen(true)}
        onOpenSmartLink={() => {
          setSmartLinkModuleId(currentView === 'module-view' ? selectedModuleId : null);
          setSmartLinkOpen(true);
        }}
        onOpenStandards={() => setStandardsOpen(true)}
      />

      {teacherNoteBanner && (
        <div className="mx-auto mt-3 flex w-full max-w-4xl items-center justify-between gap-3 rounded-2xl border border-sky-300 bg-sky-50 px-4 py-2.5 text-xs font-bold text-[#0f2b5c] shadow-sm dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200">
          <span className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0 text-sky-600" />
            <span>{ui.teacherNotePrefix} {teacherNoteBanner}</span>
          </span>
          <button
            type="button"
            onClick={() => setTeacherNoteBanner(null)}
            aria-label={ui.closeNote}
            className="rounded-lg p-1 hover:bg-sky-100 dark:hover:bg-sky-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {backupNotice && (
        <div className="mx-auto mt-3 max-w-md rounded-xl bg-[#0f2b5c] px-4 py-2 text-center text-sm font-semibold text-white shadow-md">
          {backupNotice}
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm font-bold text-slate-500">
              {ui.loading}
            </div>
          }
        >
          {currentView === 'modules' && (
            <ModuleBrowser
              progress={progress}
              language={lang}
              onSelectModule={(modId) => {
                setSelectedModuleId(modId);
                setCurrentView('module-view');
              }}
              onOpenSolon={() => setSolonOpen(true)}
              onOpenCrisisSim={() => setCurrentView('crisis-sim')}
              onAskTeacherQuestion={(modId) => {
                setQuestionModuleId(modId);
                setQuestionsOpen(true);
              }}
            />
          )}

          {currentView === 'module-view' && (() => {
            const mod = CIVIC_MODULES.find((m) => m.id === selectedModuleId);
            return mod ? (
              <ModuleLabView
                module={mod}
                progress={progress}
                studyStyle={settings.studyStyle ?? 'standard'}
                language={lang}
                onBack={() => setCurrentView('modules')}
                onStepAdvance={handleStepAdvance}
                onCompleteModule={handleCompleteModule}
                onRecordWrong={handleRecordWrongQuestion}
                onEnableClearStyle={() =>
                  handleUpdateSettings(getStyleAccessibilityPatch('clear'))
                }
                onOpenSolon={() => setSolonOpen(true)}
                onOpenScenario={(scenarioId) => {
                  setInitialScenarioId(scenarioId);
                  setActiveSimHubTab('scenarios');
                  setCurrentView('crisis-sim');
                }}
                onOpenCivicLab={(labId) => {
                  setActiveSimHubTab(labId);
                  setCurrentView('crisis-sim');
                }}
              />
            ) : null;
          })()}

          {currentView === 'exercises' && (
            <ExerciseArenaView
              onEarnXP={handleEarnXP}
              onRecordWrong={handleRecordWrongQuestion}
              missedQuestionIds={progress.missedQuestionIds ?? []}
              dueSecondLookCount={dueSecondLookCount}
              onOpenSecondLook={() => setSecondLookOpen(true)}
              language={lang}
            />
          )}

          {currentView === 'crisis-sim' && (
            <CivicSimulationsHub
              onEarnXP={handleEarnXP}
              onNavigate={setCurrentView}
              initialScenarioId={initialScenarioId}
              initialTab={activeSimHubTab}
              studyStyle={settings.studyStyle ?? 'standard'}
              language={lang}
              completedScenarioIds={progress.completedScenarios ?? []}
              completedLabIds={progress.completedLabs ?? []}
              onCompleteScenario={handleCompleteScenario}
              onCompleteLab={handleCompleteLab}
              onRecordPilotRun={handleRecordPilotRun}
            />
          )}

          {currentView === 'textbooks' && <TextbookReaderView language={lang} />}

          {currentView === 'learning-path' && (
            <LearningPathView
              progress={progress}
              dueSecondLookCount={dueSecondLookCount}
              language={lang}
              onSelectModule={(modId) => {
                setSelectedModuleId(modId);
                setCurrentView('module-view');
              }}
              onOpenCrisisSim={() => {
                setActiveSimHubTab('scenarios');
                setCurrentView('crisis-sim');
              }}
              onOpenCrisisScenario={(scenarioId) => {
                setInitialScenarioId(scenarioId);
                setActiveSimHubTab('scenarios');
                setCurrentView('crisis-sim');
              }}
              onOpenCivicLab={(labId) => {
                setActiveSimHubTab(labId);
                setCurrentView('crisis-sim');
              }}
              onOpenSecondLook={() => setSecondLookOpen(true)}
              onOpenHomeworkPass={() => setPassOpen(true)}
              onOpenTeacherQuestions={() => {
                setQuestionModuleId(null);
                setQuestionsOpen(true);
              }}
              onOpenCertificate={() => setCertOpen(true)}
              onOpenProjector={() => {
                setProjectorFocusModuleIds(undefined);
                setProjectorOpen(true);
              }}
              onOpenScanner={() => setScannerOpen(true)}
              onOpenSmartLink={() => {
                setSmartLinkModuleId(null);
                setSmartLinkOpen(true);
              }}
              onOpenStandards={() => setStandardsOpen(true)}
              onResetProgress={() => setProgress(resetProgress())}
            />
          )}
        </Suspense>
      </main>

      <SolonTutorModal
        isOpen={solonOpen}
        onClose={() => setSolonOpen(false)}
        activeModuleId={currentView === 'module-view' ? selectedModuleId : null}
        onSelectModule={(modId) => {
          setSelectedModuleId(modId);
          setCurrentView('module-view');
        }}
        onOpenTeacherQuestions={() => {
          setQuestionModuleId(currentView === 'module-view' ? selectedModuleId : null);
          setQuestionsOpen(true);
        }}
        language={lang}
      />

      <HomeworkPassModal
        isOpen={passOpen}
        onClose={() => setPassOpen(false)}
        progress={progress}
        studyStyle={settings.studyStyle ?? 'standard'}
        language={lang}
        onUpdateProfile={handleUpdateProfile}
      />

      <TeacherQuestionsModal
        isOpen={questionsOpen}
        onClose={() => setQuestionsOpen(false)}
        progress={progress}
        initialModuleId={questionModuleId}
        onAddQuestion={(modId, modTitle, qText) =>
          setProgress((prev) => addTeacherQuestion(prev, modId, modTitle, qText))
        }
        onToggleQuestion={(qId) =>
          setProgress((prev) => toggleTeacherQuestionAnswered(prev, qId))
        }
        onDeleteQuestion={(qId) =>
          setProgress((prev) => deleteTeacherQuestion(prev, qId))
        }
      />

      <SuccessCertificateModal
        isOpen={certOpen}
        onClose={() => setCertOpen(false)}
        progress={progress}
        onUpdateProfile={handleUpdateProfile}
        language={lang}
      />

      <Suspense fallback={null}>
        {smartLinkOpen && (
          <SmartLinkModal
            isOpen={smartLinkOpen}
            onClose={() => setSmartLinkOpen(false)}
            initialModuleId={smartLinkModuleId}
            initialScenarioId={currentView === 'crisis-sim' ? initialScenarioId : null}
            language={lang}
          />
        )}
        {secondLookOpen && (
          <SecondLookModal
            isOpen={secondLookOpen}
            onClose={() => setSecondLookOpen(false)}
            studyStyle={settings.studyStyle ?? 'standard'}
            onEarnXP={handleEarnXP}
          />
        )}
        {scannerOpen && (
          <TeacherScannerModal
            isOpen={scannerOpen}
            onClose={() => setScannerOpen(false)}
            language={lang}
            onOpenSmartLinkForModule={(modId) => {
              setScannerOpen(false);
              setSmartLinkModuleId(modId);
              setSmartLinkOpen(true);
            }}
            onOpenProjectorForModules={(modIds) => {
              setScannerOpen(false);
              setProjectorFocusModuleIds(modIds);
              setProjectorOpen(true);
            }}
          />
        )}
        {projectorOpen && (
          <ClassroomProjectorModal
            isOpen={projectorOpen}
            onClose={() => {
              setProjectorOpen(false);
              setProjectorFocusModuleIds(undefined);
            }}
            studyStyle={settings.studyStyle ?? 'standard'}
            language={lang}
            focusModuleIds={projectorFocusModuleIds}
          />
        )}
        {standardsOpen && (
          <StandardsInfoModal
            isOpen={standardsOpen}
            onClose={() => setStandardsOpen(false)}
            language={lang}
          />
        )}
      </Suspense>

      {speaking && (
        <button
          type="button"
          onClick={stop}
          className="no-print fixed bottom-20 right-4 z-[60] flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg transition hover:bg-rose-700 md:bottom-6"
        >
          <VolumeX className="h-4 w-4" />
          <span>{ui.stopVoice}</span>
        </button>
      )}

      <BottomNavBar currentView={currentView} onNavigate={setCurrentView} language={lang} />
    </div>
  );
}
