import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Globe, Link2, Lock, Printer, Sparkles, X } from 'lucide-react';
import type { AppLanguage, StudyStyle } from '../../types';
import { getCivicLabsMeta } from '../../types/civicLabs';
import { CIVIC_MODULES } from '../../data/modules';
import { useLocalizedCrisisScenarios } from '../../data/crisisScenariosLoader';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { getStudyStyleMeta, getUIStrings, normalizeLang } from '../../services/i18n';
import {
  STUDY_STYLE_ORDER,
  buildSmartLinkUrl,
} from '../../services/smartLinkService';

interface SmartLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialModuleId?: string | null;
  initialScenarioId?: string | null;
  language?: AppLanguage;
}

type TargetType = 'module' | 'scenario' | 'lab';

export function SmartLinkModal({
  isOpen,
  onClose,
  initialModuleId,
  initialScenarioId,
  language = 'el',
}: SmartLinkModalProps) {
  const lang = normalizeLang(language);
  const t = getUIStrings(lang).smartLink;
  const styleMeta = useMemo(() => getStudyStyleMeta(lang), [lang]);
  const { scenarios: scenarioOptions } = useLocalizedCrisisScenarios(lang);
  const labOptions = useMemo(() => getCivicLabsMeta(lang), [lang]);

  const [targetType, setTargetType] = useState<TargetType>(
    initialScenarioId ? 'scenario' : 'module'
  );
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    initialModuleId || CIVIC_MODULES[0].id
  );
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    initialScenarioId || scenarioOptions[0].id
  );
  const [selectedLabId, setSelectedLabId] = useState<string>(labOptions[0].id);
  const [studyStyle, setStudyStyle] = useState<StudyStyle>('standard');
  const [targetLang, setTargetLang] = useState<AppLanguage>(lang);
  const [locked, setLocked] = useState(false);
  const [teacherNote, setTeacherNote] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, isOpen, onClose);

  useEffect(() => {
    setTargetLang(lang);
  }, [lang]);

  useEffect(() => {
    if (!isOpen) return;
    if (initialScenarioId) {
      setTargetType('scenario');
      setSelectedScenarioId(initialScenarioId);
    } else if (initialModuleId) {
      setTargetType('module');
      setSelectedModuleId(initialModuleId);
    }
    setCopied(false);
  }, [isOpen, initialModuleId, initialScenarioId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const generatedUrl = useMemo(() => {
    const trimmedNote = teacherNote.trim();
    if (targetType === 'scenario') {
      return buildSmartLinkUrl({
        view: 'crisis-sim',
        scenarioId: selectedScenarioId,
        style: studyStyle,
        language: targetLang,
        locked: locked || undefined,
        teacherNote: trimmedNote || undefined,
      });
    }
    if (targetType === 'lab') {
      return buildSmartLinkUrl({
        view: 'crisis-sim',
        labId: selectedLabId,
        style: studyStyle,
        language: targetLang,
        locked: locked || undefined,
        teacherNote: trimmedNote || undefined,
      });
    }
    return buildSmartLinkUrl({
      view: 'module-view',
      moduleId: selectedModuleId,
      style: studyStyle,
      language: targetLang,
      locked: locked || undefined,
      teacherNote: trimmedNote || undefined,
    });
  }, [targetType, selectedModuleId, selectedScenarioId, studyStyle, targetLang, locked, teacherNote]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    void QRCode.toDataURL(generatedUrl, { width: 220, margin: 2 }).then((url) => {
      if (!cancelled) setQrDataUrl(url);
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, generatedUrl]);

  if (!isOpen) return null;

  const selectedMeta = styleMeta[studyStyle];
  const selectedScenarioObj = scenarioOptions.find((s) => s.id === selectedScenarioId);
  const selectedLabObj = labOptions.find((l) => l.id === selectedLabId);
  const selectedTargetTitle =
    targetType === 'module'
      ? CIVIC_MODULES.find((m) => m.id === selectedModuleId)?.title || ''
      : targetType === 'scenario'
        ? selectedScenarioObj?.title || ''
        : selectedLabObj?.title || '';

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(generatedUrl);
      } else {
        const input = document.createElement('textarea');
        input.value = generatedUrl;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="smartlink-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="print-only-area max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link2 className="h-5 w-5 text-sky-600" />
            <h2 id="smartlink-modal-title" className="text-base font-extrabold text-slate-900">
              {t.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="no-print mt-4 space-y-4">
          {/* Target Type Toggle */}
          <div>
            <div className="mb-1.5 text-xs font-extrabold text-slate-700">{t.step1}</div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setTargetType('module')}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  targetType === 'module'
                    ? 'border-sky-500 bg-sky-50 text-[#0f2b5c] ring-2 ring-sky-500/20 dark:bg-sky-950/50 dark:text-sky-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {t.targetModule}
              </button>
              <button
                type="button"
                onClick={() => setTargetType('scenario')}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  targetType === 'scenario'
                    ? 'border-sky-500 bg-sky-50 text-[#0f2b5c] ring-2 ring-sky-500/20 dark:bg-sky-950/50 dark:text-sky-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {t.targetScenario}
              </button>
              <button
                type="button"
                onClick={() => setTargetType('lab')}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  targetType === 'lab'
                    ? 'border-sky-500 bg-sky-50 text-[#0f2b5c] ring-2 ring-sky-500/20 dark:bg-sky-950/50 dark:text-sky-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {lang === 'en' ? 'Civic Lab (4)' : 'Εργαστήριο (4)'}
              </button>
            </div>
          </div>

          {/* Specific Item Selector */}
          <div>
            <label
              htmlFor="smartlink-target-select"
              className="mb-1.5 block text-xs font-extrabold text-slate-700"
            >
              {targetType === 'module'
                ? t.selectModule
                : targetType === 'scenario'
                  ? t.selectScenario
                  : lang === 'en'
                    ? 'Select Civic Lab'
                    : 'Επιλογή Εργαστηρίου Πολίτη'}
            </label>
            {targetType === 'module' ? (
              <select
                id="smartlink-target-select"
                value={selectedModuleId}
                onChange={(e) => setSelectedModuleId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {CIVIC_MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {t.unitOption(m.unitNumber, m.title)}
                  </option>
                ))}
              </select>
            ) : targetType === 'scenario' ? (
              <select
                id="smartlink-target-select"
                value={selectedScenarioId}
                onChange={(e) => setSelectedScenarioId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {scenarioOptions.map((sc, idx) => (
                  <option key={sc.id} value={sc.id}>
                    {t.scenarioOption(idx, sc.title)}
                  </option>
                ))}
              </select>
            ) : (
              <select
                id="smartlink-target-select"
                value={selectedLabId}
                onChange={(e) => setSelectedLabId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {labOptions.map((lab, idx) => (
                  <option key={lab.id} value={lab.id}>
                    {`${idx + 1}. ${lab.icon} ${lab.title}`}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* UDL Study Style Cards */}
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
              <Sparkles className="h-3.5 w-3.5 text-sky-600" />
              <span>{t.step2}</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {STUDY_STYLE_ORDER.map((styleId) => {
                const meta = styleMeta[styleId];
                const isSelected = studyStyle === styleId;
                return (
                  <button
                    key={styleId}
                    type="button"
                    onClick={() => setStudyStyle(styleId)}
                    className={`flex flex-col items-start rounded-2xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-500/20 dark:bg-sky-950/50'
                        : 'border-slate-200 bg-slate-50/70 hover:border-sky-300'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                      <span aria-hidden="true">{meta.emoji}</span>
                      <span>{meta.label}</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-slate-600">
                      {meta.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Target Language (?lang=) */}
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
              <Globe className="h-3.5 w-3.5 text-sky-600" />
              <span>{t.step3Lang}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTargetLang('el')}
                className={`rounded-xl border px-3 py-2 text-xs font-extrabold transition ${
                  targetLang === 'el'
                    ? 'border-sky-500 bg-sky-50 text-[#0f2b5c] ring-2 ring-sky-500/20'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                EL — Ελληνικά (el-GR)
              </button>
              <button
                type="button"
                onClick={() => setTargetLang('en')}
                className={`rounded-xl border px-3 py-2 text-xs font-extrabold transition ${
                  targetLang === 'en'
                    ? 'border-sky-500 bg-sky-50 text-[#0f2b5c] ring-2 ring-sky-500/20'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                EN — English (en-US)
              </button>
            </div>
          </div>

          {/* Lock & Teacher Note */}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800">
              <input
                type="checkbox"
                checked={locked}
                onChange={(e) => setLocked(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <Lock className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <span>{t.lockLabel}</span>
            </label>

            <div>
              <input
                type="text"
                maxLength={160}
                value={teacherNote}
                onChange={(e) => setTeacherNote(e.target.value)}
                placeholder={t.notePlaceholder}
                aria-label={t.noteAria}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        {/* Printable / Live QR Card Preview */}
        <div className="mt-5 flex flex-col items-center gap-4 rounded-2xl border border-sky-200 bg-sky-50/60 p-4 sm:flex-row dark:border-sky-800 dark:bg-sky-950/30">
          {qrDataUrl && (
            <img
              src={qrDataUrl}
              alt={t.qrAlt}
              className="h-40 w-40 shrink-0 rounded-xl bg-white p-2 shadow-sm"
            />
          )}

          <div className="min-w-0 flex-1 space-y-2 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-[#0f2b5c] shadow-sm">
                <span aria-hidden="true">{selectedMeta.emoji}</span>
                <span>{selectedMeta.label}</span>
                {locked && <Lock className="h-3 w-3 text-amber-600" />}
              </span>
              <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-sky-700 shadow-sm">
                {targetLang.toUpperCase()}
              </span>
            </div>

            <div className="text-sm font-extrabold text-slate-900">{selectedTargetTitle}</div>

            {teacherNote.trim() && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                <span className="font-bold">{t.instructionPrefix}</span>
                {teacherNote.trim()}
              </div>
            )}

            <div className="no-print break-all rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] text-slate-600">
              {generatedUrl}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="no-print mt-4 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-[#0f2b5c] text-white hover:bg-sky-700 dark:bg-sky-600'
            }`}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? t.copiedBtn : t.copyBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
          >
            <Printer className="h-4 w-4" />
            <span>{t.printBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
