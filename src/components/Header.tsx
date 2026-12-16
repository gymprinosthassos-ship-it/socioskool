import { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  Contrast,
  Download,
  FileCheck2,
  Gamepad2,
  LayoutGrid,
  Link2,
  Lock,
  Monitor,
  Moon,
  QrCode,
  Repeat,
  Settings2,
  ShieldAlert,
  Sparkles,
  Sun,
  Type,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { AccessibilitySettings, AppLanguage, StudentProgress, StudyStyle, ViewMode } from '../types';
import { calculateLevel } from '../services/gamificationService';
import { getStudyStyleMeta, getUIStrings, normalizeLang } from '../services/i18n';
import { getStyleAccessibilityPatch, STUDY_STYLE_ORDER } from '../services/smartLinkService';

interface HeaderProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  settings: AccessibilitySettings;
  onUpdateSettings: (patch: Partial<AccessibilitySettings>) => void;
  progress: StudentProgress;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onOpenSolon: () => void;
  isStyleLocked?: boolean;
  dueSecondLookCount?: number;
  onOpenSecondLook?: () => void;
  onOpenProjector?: () => void;
  onOpenScanner?: () => void;
  onOpenSmartLink?: () => void;
  onOpenStandards?: () => void;
}

export function Header({
  currentView,
  onNavigate,
  settings,
  onUpdateSettings,
  progress,
  onExportBackup,
  onImportBackup,
  onOpenSolon,
  isStyleLocked = false,
  dueSecondLookCount = 0,
  onOpenSecondLook,
  onOpenProjector,
  onOpenScanner,
  onOpenSmartLink,
  onOpenStandards,
}: HeaderProps) {
  const [a11yOpen, setA11yOpen] = useState(false);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [logoModalOpen, setLogoModalOpen] = useState(false);
  const level = calculateLevel(progress.xp);
  const lang: AppLanguage = normalizeLang(settings.language);
  const ui = getUIStrings(lang);
  const styleMetaMap = getStudyStyleMeta(lang);

  const navItems: { id: ViewMode; label: string; shortLabel: string; icon: typeof LayoutGrid }[] = [
    { id: 'modules', ...ui.nav.modules, icon: LayoutGrid },
    { id: 'crisis-sim', ...ui.nav.crisisSim, icon: ShieldAlert },
    { id: 'exercises', ...ui.nav.exercises, icon: Gamepad2 },
    { id: 'textbooks', ...ui.nav.textbooks, icon: BookOpen },
    { id: 'learning-path', ...ui.nav.learningPath, icon: Compass },
  ];

  useEffect(() => {
    if (!a11yOpen && !logoModalOpen && !teacherOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setA11yOpen(false);
        setTeacherOpen(false);
        setLogoModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [a11yOpen, logoModalOpen, teacherOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-sky-400/25 bg-gradient-to-r from-[#0284c7] via-[#0c3559] to-[#07192f] text-white shadow-md">
      <div className="mx-auto max-w-6xl px-2 sm:px-4">
        {/* Row 1: App Logo + Title + By ANASKALLI on left | Utility controls on right */}
        <div className="flex items-center justify-between gap-1.5 py-2 sm:gap-2 sm:py-3">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate('modules')}
              title={ui.header.homeTitle}
              aria-label={ui.header.homeTitle}
              className="shrink-0 rounded-2xl transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              <img
                src="/favicon.svg"
                alt="SocioSkool Logo"
                className="h-8 w-8 rounded-xl border border-white/40 bg-[#071224] object-contain shadow-md sm:h-12 sm:w-12 sm:rounded-2xl lg:h-14 lg:w-14"
              />
            </button>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('modules')}
                className="block text-left focus:outline-none"
              >
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap text-[15px] font-black leading-tight tracking-tight text-white sm:text-2xl lg:text-3xl">
                    SocioSkool
                  </span>
                  <span className="hidden whitespace-nowrap rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-extrabold text-white backdrop-blur-sm 2xl:inline-block">
                    {ui.header.subtitlePill}
                  </span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setLogoModalOpen(true)}
                title={lang === 'en' ? 'By ANASKALLI — View creator logo' : 'By ANASKALLI — Προβολή λογότυπου'}
                aria-label={lang === 'en' ? 'By ANASKALLI — View creator logo' : 'By ANASKALLI — Προβολή λογότυπου'}
                className="mt-0.5 hidden items-center gap-1.5 rounded-lg text-left transition hover:opacity-85 focus:outline-none focus:ring-2 focus:ring-white/60 sm:flex"
              >
                <img
                  src="/images/creator_logo.webp"
                  alt="ANASKALLI Logo"
                  className="h-4 w-4 shrink-0 rounded border border-white/40 bg-white object-contain p-[1px] shadow-sm sm:h-5 sm:w-5"
                />
                <span className="whitespace-nowrap text-[11px] font-extrabold tracking-wide text-sky-300 sm:text-xs">
                  By ANASKALLI
                </span>
              </button>
            </div>
          </div>

          {/* Right Controls: Study Guide + Lang + SecondLook + XP + Teacher Tools + Accessibility */}
          <div className="relative flex shrink-0 items-center justify-end gap-1 text-slate-900 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSolon}
              className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-white/15 px-1.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm transition hover:bg-white/25 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs"
              title={ui.header.studyGuideTitle}
              aria-label={ui.header.studyGuideTitle}
            >
              <img
                src="/images/solon_icon.webp"
                alt="Σόλων"
                className="h-4 w-4 shrink-0 rounded-full border border-amber-300/70 bg-[#07192f] object-cover sm:h-5 sm:w-5"
              />
              <span className="lg:hidden">{ui.header.studyGuideShort}</span>
              <span className="hidden lg:inline">{ui.header.studyGuide}</span>
            </button>

            <button
              type="button"
              onClick={() => onUpdateSettings({ language: lang === 'el' ? 'en' : 'el' })}
              aria-label={
                lang === 'el'
                  ? 'Τρέχουσα γλώσσα: Ελληνικά — Αλλαγή σε Αγγλικά (EN)'
                  : 'Current language: English — Switch to Greek (EL)'
              }
              title={
                lang === 'el'
                  ? 'Switch to English (EN)'
                  : 'Αλλαγή στα Ελληνικά (EL)'
              }
              className="flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-xl border border-white/30 bg-white/15 px-1.5 py-1.5 text-[11px] font-black tracking-wide text-white backdrop-blur-sm transition hover:bg-white/25 sm:px-2.5 sm:py-2"
            >
              <span className="sm:hidden text-amber-300">{lang.toUpperCase()}</span>
              <span className="hidden sm:inline-flex sm:items-center sm:gap-0.5">
                <span className={lang === 'el' ? 'text-amber-300' : 'text-white/60'}>EL</span>
                <span className="text-white/40">/</span>
                <span className={lang === 'en' ? 'text-amber-300' : 'text-white/60'}>EN</span>
              </span>
            </button>

            {dueSecondLookCount > 0 && onOpenSecondLook && (
              <button
                type="button"
                onClick={onOpenSecondLook}
                title={ui.header.secondLookTitle}
                aria-label={`${ui.header.secondLook} (${dueSecondLookCount})`}
                className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-amber-300/60 bg-amber-400/20 px-2.5 py-1 text-xs font-extrabold text-amber-200 transition hover:bg-amber-400/30 lg:flex"
              >
                <Repeat className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden 2xl:inline">{ui.header.secondLook}</span>
                <span className="rounded-full bg-amber-300 px-1.5 text-[10px] font-black text-slate-950">
                  {dueSecondLookCount}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('learning-path')}
              className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/30 bg-white/15 px-2.5 py-1 text-xs font-extrabold text-white backdrop-blur-sm transition hover:bg-white/25 sm:flex sm:gap-1.5 sm:px-3 sm:py-1.5"
              title={`${ui.header.levelLabel} ${level.level}: ${level.title}`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>{progress.xp} XP</span>
            </button>

            {(onOpenProjector || onOpenScanner || onOpenSmartLink || onOpenStandards) && (
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setA11yOpen(false);
                    setTeacherOpen((v) => !v);
                  }}
                  aria-expanded={teacherOpen}
                  aria-label={ui.header.teachers}
                  title={ui.header.teachersTitle}
                  className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/30 bg-white/15 p-1.5 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/25 sm:px-3 sm:py-2"
                >
                  <Monitor className="h-4 w-4 shrink-0 text-amber-200" />
                  <span className="hidden min-[1150px]:inline">{ui.header.teachers}</span>
                </button>
                {teacherOpen && (
                  <div
                    role="dialog"
                    aria-label={ui.header.teachers}
                    className="fixed right-3 top-16 z-50 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-xl md:absolute md:right-0 md:top-12 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <div className="mb-2 flex items-center justify-between px-1">
                      <span className="text-xs font-black uppercase tracking-wider text-[#0f2b5c] dark:text-sky-300">
                        {ui.header.teachers}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTeacherOpen(false)}
                        aria-label={ui.header.close}
                        className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="space-y-1.5 text-xs font-bold">
                      {onOpenProjector && (
                        <button
                          type="button"
                          onClick={() => {
                            setTeacherOpen(false);
                            onOpenProjector();
                          }}
                          className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2.5 text-left hover:bg-sky-50 dark:border-slate-700 dark:hover:bg-slate-800"
                        >
                          <Monitor className="h-4 w-4 shrink-0 text-sky-600" />
                          <span>{ui.header.projector}</span>
                        </button>
                      )}
                      {onOpenScanner && (
                        <button
                          type="button"
                          onClick={() => {
                            setTeacherOpen(false);
                            onOpenScanner();
                          }}
                          className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2.5 text-left hover:bg-emerald-50 dark:border-slate-700 dark:hover:bg-slate-800"
                        >
                          <QrCode className="h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{ui.header.scanner}</span>
                        </button>
                      )}
                      {onOpenSmartLink && (
                        <button
                          type="button"
                          onClick={() => {
                            setTeacherOpen(false);
                            onOpenSmartLink();
                          }}
                          className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2.5 text-left hover:bg-indigo-50 dark:border-slate-700 dark:hover:bg-slate-800"
                        >
                          <Link2 className="h-4 w-4 shrink-0 text-indigo-600" />
                          <span>{ui.header.smartLink}</span>
                        </button>
                      )}
                      {onOpenStandards && (
                        <button
                          type="button"
                          onClick={() => {
                            setTeacherOpen(false);
                            onOpenStandards();
                          }}
                          className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2.5 text-left hover:bg-amber-50 dark:border-slate-700 dark:hover:bg-slate-800"
                        >
                          <FileCheck2 className="h-4 w-4 shrink-0 text-amber-600" />
                          <span>{ui.header.standards}</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setTeacherOpen(false);
                setA11yOpen((v) => !v);
              }}
              aria-expanded={a11yOpen}
              aria-label={ui.header.accessibilityTitle}
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/30 bg-white/15 p-1.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/25 sm:px-3 sm:py-2"
            >
              <Settings2 className="h-4 w-4 shrink-0 text-white" />
              <span className="hidden min-[1150px]:inline">{ui.header.accessibility}</span>
            </button>

            {/* Accessibility & Backup Popover */}
            {a11yOpen && (
              <div
                role="dialog"
                aria-label={ui.header.accessibilityTitle}
                className="fixed right-3 top-16 z-50 max-h-[calc(100dvh-5rem)] w-80 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-xl md:absolute md:right-0 md:top-12 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {ui.header.accessibilityTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setA11yOpen(false)}
                  aria-label={ui.header.close}
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                {/* Language Switcher */}
                <div className="rounded-xl border border-slate-200 p-2.5 dark:border-slate-700">
                  <div className="mb-1.5 text-xs font-semibold text-slate-500">
                    {ui.header.languageLabel}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateSettings({ language: 'el' })}
                      className={`rounded-lg px-2 py-1.5 text-xs font-bold ${
                        lang === 'el'
                          ? 'bg-[#0f2b5c] text-white dark:bg-sky-600'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      EL • Ελληνικά
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateSettings({ language: 'en' })}
                      className={`rounded-lg px-2 py-1.5 text-xs font-bold ${
                        lang === 'en'
                          ? 'bg-[#0f2b5c] text-white dark:bg-sky-600'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      EN • English
                    </button>
                  </div>
                </div>

                {/* 4 Non-Stigmatizing UDL Study Styles */}
                <div className="rounded-xl border border-slate-200 p-2.5 dark:border-slate-700">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{ui.header.udlStyleLabel}</span>
                    {isStyleLocked && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600">
                        <Lock className="h-3 w-3" /> {ui.header.locked}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {STUDY_STYLE_ORDER.map((styleId: StudyStyle) => {
                      const meta = styleMetaMap[styleId];
                      const active = (settings.studyStyle ?? 'standard') === styleId;
                      return (
                        <button
                          key={styleId}
                          type="button"
                          disabled={isStyleLocked && !active}
                          onClick={() => onUpdateSettings(getStyleAccessibilityPatch(styleId))}
                          className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-[11px] font-bold transition ${
                            active
                              ? 'bg-[#0f2b5c] text-white dark:bg-sky-600'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-45 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <span>{meta.emoji}</span>
                          <span className="truncate">{meta.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dark Mode */}
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ darkMode: !settings.darkMode })}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-left hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  <span className="flex items-center gap-2 font-medium">
                    {settings.darkMode ? <Moon className="h-4 w-4 text-sky-400" /> : <Sun className="h-4 w-4 text-amber-500" />}
                    {ui.header.darkMode}
                  </span>
                  <span className="text-xs font-bold text-sky-600">
                    {settings.darkMode ? ui.header.yes : ui.header.no}
                  </span>
                </button>

                {/* High Contrast */}
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ highContrast: !settings.highContrast })}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-left hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Contrast className="h-4 w-4 text-slate-700" />
                    {ui.header.highContrast}
                  </span>
                  <span className="text-xs font-bold text-sky-600">
                    {settings.highContrast ? ui.header.yes : ui.header.no}
                  </span>
                </button>

                {/* Dyslexia Font */}
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ dyslexiaFont: !settings.dyslexiaFont })}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-left hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Type className="h-4 w-4 text-indigo-600" />
                    {ui.header.dyslexiaFont}
                  </span>
                  <span className="text-xs font-bold text-sky-600">
                    {settings.dyslexiaFont ? ui.header.yes : ui.header.no}
                  </span>
                </button>

                {/* Font Size */}
                <div className="rounded-xl border border-slate-200 p-2.5">
                  <div className="mb-1.5 text-xs font-semibold text-slate-500">
                    {ui.header.fontSize}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'normal', label: ui.header.fontNormal },
                        { id: 'large', label: ui.header.fontLarge },
                        { id: 'xlarge', label: ui.header.fontXlarge },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onUpdateSettings({ fontSize: opt.id })}
                        className={`rounded-lg px-2 py-1.5 text-xs font-bold ${
                          settings.fontSize === opt.id
                            ? 'bg-[#0f2b5c] text-white dark:bg-sky-600'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* TTS & Sound */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ ttsEnabled: !settings.ttsEnabled })}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                  >
                    {settings.ttsEnabled ? <Volume2 className="h-4 w-4 text-emerald-600" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
                    <span>{ui.header.voiceLabel}: {settings.ttsEnabled ? ui.header.yes : ui.header.no}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                  >
                    <span>{ui.header.soundsLabel}: {settings.soundEnabled ? ui.header.yes : ui.header.no}</span>
                  </button>
                </div>

                {/* Backup Export / Import */}
                <div className="border-t border-slate-200 pt-3">
                  <div className="mb-1.5 text-xs font-semibold text-slate-500">
                    {ui.header.backupTitle}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={onExportBackup}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-sky-50 px-2.5 py-2 text-xs font-bold text-sky-700 hover:bg-sky-100 dark:border dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300 dark:hover:bg-sky-900/60"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{ui.header.exportBtn}</span>
                    </button>
                    <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{ui.header.importBtn}</span>
                      <input
                        type="file"
                        accept="application/json"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onImportBackup(file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
            )}
          </div>
        </div>

        {/* Row 2: Desktop Navigation Buttons directly below the title */}
        <nav
          className="no-scrollbar hidden items-center gap-1.5 overflow-x-auto border-t border-white/15 py-2 md:flex lg:gap-2"
          aria-label={ui.header.mainNavAria}
        >
          {navItems.map(({ id, label, shortLabel, icon: Icon }) => {
            const active = currentView === id || (id === 'modules' && currentView === 'module-view');
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition xl:px-4 xl:text-sm ${
                  active
                    ? 'bg-gradient-to-b from-white to-sky-50 text-[#0369a1] shadow-[inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-2px_0_rgba(2,132,199,0.18),0_6px_16px_-4px_rgba(2,132,199,0.45)] dark:from-slate-800 dark:to-slate-900 dark:text-sky-300'
                    : 'text-sky-100 hover:bg-white/15 hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="xl:hidden">{shortLabel}</span>
                <span className="hidden xl:inline">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Large Logo Lightbox Modal */}
      {logoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Μεγάλη προβολή λογότυπου"
          onClick={() => setLogoModalOpen(false)}
        >
          <div
            className="relative flex max-w-sm flex-col items-center rounded-3xl border border-sky-400/30 bg-white p-6 text-center shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLogoModalOpen(false)}
              aria-label="Κλείσιμο λογότυπου"
              className="absolute right-3 top-3 rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src="/images/creator_logo.webp"
              alt="ANASKALLI Logo"
              className="mt-2 max-h-72 w-auto rounded-2xl border border-slate-200 bg-white object-contain p-2 shadow-md"
            />
            <div className="mt-4 text-base font-extrabold text-[#0f2b5c] dark:text-sky-300">
              Made by ANASKALLI • SocioSkool
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {ui.header.creatorSubtitle}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
