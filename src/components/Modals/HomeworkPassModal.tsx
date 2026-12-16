import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, QrCode, ShieldCheck, X } from 'lucide-react';
import type { AppLanguage, StudentProgress, StudyStyle } from '../../types';
import { CIVIC_MODULES } from '../../data/modules';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { getUIStrings, normalizeLang } from '../../services/i18n';
import { encodeStudentPassCompactQR, encodeStudentPassV2 } from '../../services/teacherScannerService';

interface HomeworkPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: StudentProgress;
  onUpdateProfile: (patch: Partial<StudentProgress['profile']>) => void;
  language?: AppLanguage;
  studyStyle?: StudyStyle;
}

export function HomeworkPassModal({
  isOpen,
  onClose,
  progress,
  onUpdateProfile,
  language = 'el',
  studyStyle,
}: HomeworkPassModalProps) {
  const lang = normalizeLang(language);
  const t = getUIStrings(lang).homeworkPass;

  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [anonymousMode, setAnonymousMode] = useState<boolean>(true);
  const [anonymousAlias, setAnonymousAlias] = useState<string>(t.defaultAlias);
  const [copied, setCopied] = useState<boolean>(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, isOpen, onClose);

  useEffect(() => {
    setAnonymousAlias((prev) => {
      if (prev === 'Μαθητής #12' || prev === 'Student #12') {
        return t.defaultAlias;
      }
      return prev;
    });
  }, [t.defaultAlias]);

  const latestModId =
    progress.completedModules[progress.completedModules.length - 1] ?? CIVIC_MODULES[0].id;
  const latestMod = CIVIC_MODULES.find((m) => m.id === latestModId) ?? CIVIC_MODULES[0];
  const actualScore = progress.quizScores[latestModId] ?? 0;

  const passPayload = encodeStudentPassV2(
    progress,
    anonymousMode ? anonymousAlias : undefined,
    studyStyle
  );
  const compactQrPayload = encodeStudentPassCompactQR(
    progress,
    anonymousMode ? anonymousAlias : undefined,
    studyStyle
  );

  useEffect(() => {
    if (!isOpen) return;
    void QRCode.toDataURL(compactQrPayload, {
      width: 300,
      margin: 2,
      errorCorrectionLevel: 'M',
    }).then(setQrDataUrl);
  }, [isOpen, compactQrPayload]);

  if (!isOpen) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(passPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-pass-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-sky-600" />
            <h2 id="qr-pass-title" className="text-base font-extrabold text-slate-900">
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

        <div className="mt-4 space-y-3">
          {/* GDPR Anonymous Alias Toggle */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs dark:border-emerald-800 dark:bg-emerald-950/30">
            <label className="flex cursor-pointer items-center justify-between gap-2 font-bold text-emerald-900 dark:text-emerald-200">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{t.gdprToggle}</span>
              </span>
              <input
                type="checkbox"
                checked={anonymousMode}
                onChange={(e) => setAnonymousMode(e.target.checked)}
                className="h-4 w-4 accent-emerald-600"
              />
            </label>
            {anonymousMode && (
              <input
                type="text"
                value={anonymousAlias}
                onChange={(e) => setAnonymousAlias(e.target.value)}
                placeholder={t.aliasPlaceholder}
                aria-label={t.aliasAria}
                className="mt-2 w-full rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 dark:border-emerald-800 dark:bg-slate-900 dark:text-slate-100"
              />
            )}
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {!anonymousMode && (
              <input
                type="text"
                value={progress.profile.fullName}
                onChange={(e) => onUpdateProfile({ fullName: e.target.value })}
                placeholder={t.fullNamePlaceholder}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            )}
            <input
              type="text"
              value={progress.profile.className}
              onChange={(e) => onUpdateProfile({ className: e.target.value })}
              placeholder={t.classPlaceholder}
              className={`rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 ${
                anonymousMode ? 'sm:col-span-2' : ''
              }`}
            />
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-center dark:border-sky-800 dark:bg-sky-950/40">
            {qrDataUrl && (
              <img
                src={qrDataUrl}
                alt={t.qrAlt}
                className="h-56 w-56 sm:h-60 sm:w-60 rounded-xl bg-white p-2 shadow-sm"
              />
            )}
            <div className="mt-3 text-xs font-extrabold text-[#0f2b5c] dark:text-sky-200">
              {t.summaryLine(progress.xp, progress.completedModules.length, CIVIC_MODULES.length)}
            </div>
            <div className="mt-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
              🏆{' '}
              {lang === 'en'
                ? `${progress.completedScenarios?.length ?? 0}/10 Trophies earned`
                : `${progress.completedScenarios?.length ?? 0}/10 Τρόπαια κατάκτησης`}
            </div>
            <div className="text-[11px] text-slate-600">
              {t.latestModuleLine(latestMod.id, actualScore)}
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0f2b5c] hover:bg-sky-50 dark:border-sky-700 dark:bg-slate-900 dark:text-sky-200"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? t.copied : t.copyCode}</span>
            </button>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              {t.notesLabel}
            </label>
            <textarea
              rows={3}
              value={progress.profile.studyNotes}
              onChange={(e) => onUpdateProfile({ studyNotes: e.target.value })}
              placeholder={t.notesPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
