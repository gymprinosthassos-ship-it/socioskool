import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  Camera,
  CameraOff,
  CheckCircle2,
  ClipboardPaste,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  HelpCircle,
  Presentation,
  Printer,
  QrCode,
  ShieldCheck,
  Sparkles,
  Trash2,
  TrendingUp,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import type { Html5Qrcode } from 'html5-qrcode';
import type { AppLanguage, StudyStyle } from '../../types';
import { getCivicLabsMeta } from '../../types/civicLabs';
import { useLocalizedCrisisScenarios } from '../../data/crisisScenariosLoader';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { getStudyStyleMeta, normalizeLang } from '../../services/i18n';
import { STUDY_STYLE_ORDER } from '../../services/smartLinkService';
import {
  aggregateClassPasses,
  exportClassSummaryCSV,
  exportPilotReportHTML,
  exportPilotReportJSON,
  generateDemoClassPasses,
  parseStudentPassPayload,
  type StudentPassV2,
} from '../../services/teacherScannerService';

interface TeacherScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSmartLinkForModule?: (moduleId: string) => void;
  onOpenProjectorForModules?: (moduleIds: string[]) => void;
  language?: AppLanguage;
}

interface StatusBanner {
  type: 'success' | 'warning' | 'error';
  text: string;
}

const ARCHETYPE_DISPLAY: Record<string, { el: string; en: string }> = {
  'rule-of-law-defender': { el: '⚖️ Υπερασπιστής Κράτους Δικαίου', en: '⚖️ Rule-of-Law Defender' },
  'democratic-balancer': { el: '🏛️ Δημοκρατικός Ισορροπιστής', en: '🏛️ Democratic Balancer' },
  'pragmatic-economist': { el: '💶 Οικονομικός Πραγματιστής', en: '💶 Pragmatic Economist' },
  'authoritarian-technocrat': { el: '📷 Αυταρχικός Τεχνοκράτης', en: '📷 Authoritarian Technocrat' },
  'institutional-crisis': { el: '🚨 Θεσμική Κρίση', en: '🚨 Institutional Crisis' },
};

function normalizeAliasKey(alias: string): string {
  return alias.trim().toLocaleLowerCase('el-GR');
}

function getFriendlyCameraError(err: unknown, isEn: boolean): string {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  const lower = msg.toLowerCase();
  if (lower.includes('permission') || lower.includes('notallowed') || lower.includes('denied')) {
    return isEn
      ? 'Camera permission was denied. Enable camera access in your browser or paste the JSON pass code.'
      : 'Δεν δόθηκε άδεια πρόσβασης στην κάμερα. Ενεργοποίησε την κάμερα από τον browser ή επικόλλησε τον κωδικό JSON.';
  }
  if (lower.includes('notfound') || lower.includes('no camera') || lower.includes('requested device not found')) {
    return isEn
      ? 'No camera detected on this device. You can paste a JSON pass code or load the demo class.'
      : 'Δεν εντοπίστηκε κάμερα σε αυτή τη συσκευή. Μπορείς να επικολλήσεις τον κωδικό JSON ή να φορτώσεις τη δοκιμαστική τάξη.';
  }
  return isEn
    ? 'Could not start the QR camera. Try again or paste the JSON pass code.'
    : 'Δεν ήταν δυνατή η εκκίνηση της κάμερας QR. Δοκίμασε ξανά ή χρησιμοποίησε την επικόλληση JSON.';
}

export function TeacherScannerModal({
  isOpen,
  onClose,
  onOpenSmartLinkForModule,
  onOpenProjectorForModules,
  language = 'el',
}: TeacherScannerModalProps) {
  const lang = normalizeLang(language);
  const isEn = lang === 'en';
  const styleMeta = useMemo(() => getStudyStyleMeta(lang), [lang]);
  const [passes, setPasses] = useState<StudentPassV2[]>([]);
  const [pastedJson, setPastedJson] = useState('');
  const [status, setStatus] = useState<StatusBanner | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isStartingCamera, setIsStartingCamera] = useState(false);
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const { scenarios } = useLocalizedCrisisScenarios(lang);

  const scannerRef = useRef<Html5Qrcode | null>(null);
  const passesRef = useRef<StudentPassV2[]>(passes);
  passesRef.current = passes;
  const lastScannedRawRef = useRef<{ raw: string; at: number } | null>(null);
  const rawDomId = useId();
  const scannerRegionId = useMemo(
    () => `teacher-qr-reader-${rawDomId.replace(/[^a-zA-Z0-9_-]/g, '')}`,
    [rawDomId]
  );

  const stopScanner = useCallback(async () => {
    const instance = scannerRef.current;
    scannerRef.current = null;
    if (instance) {
      try {
        if (instance.isScanning) {
          await instance.stop();
        }
      } catch {
        // Ignore stop errors if camera stream was already released
      }
      try {
        instance.clear();
      } catch {
        // Ignore DOM clear errors
      }
    }
    setIsScanning(false);
    setIsStartingCamera(false);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      void stopScanner();
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        void stopScanner();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, stopScanner]);

  useEffect(() => {
    return () => {
      void stopScanner();
    };
  }, [stopScanner]);

  const addPassFromRaw = useCallback(
    (raw: string): boolean => {
      const parsed = parseStudentPassPayload(raw);
      if (!parsed) {
        setStatus({
          type: 'error',
          text: isEn
            ? 'Invalid SocioSkool pass code. Check that you copied the full JSON payload.'
            : 'Μη έγκυρος κωδικός πάσου SocioSkool. Έλεγξε ότι αντέγραψες ολόκληρο το JSON.',
        });
        return false;
      }

      const incomingKey = normalizeAliasKey(parsed.alias);
      if (passesRef.current.some((p) => normalizeAliasKey(p.alias) === incomingKey)) {
        setStatus({
          type: 'warning',
          text: isEn
            ? `Pass "${parsed.alias}" has already been scanned in this session.`
            : `Το πάσο «${parsed.alias}» έχει ήδη σαρωθεί σε αυτή τη συνεδρία.`,
        });
        return false;
      }

      const nextPasses = [...passesRef.current, parsed];
      passesRef.current = nextPasses;
      setPasses(nextPasses);

      setStatus({
        type: 'success',
        text: isEn
          ? `Added pass "${parsed.alias}" (${parsed.className} • ${parsed.xp} XP).`
          : `Προστέθηκε το πάσο «${parsed.alias}» (${parsed.className} • ${parsed.xp} XP).`,
      });
      return true;
    },
    [isEn]
  );

  const handleStartCamera = async () => {
    if (isScanning || isStartingCamera) {
      await stopScanner();
      return;
    }

    setStatus(null);
    setIsStartingCamera(true);

    try {
      const { Html5Qrcode } = await import('html5-qrcode');
      const cameras = await Html5Qrcode.getCameras();
      if (!cameras || cameras.length === 0) {
        setIsStartingCamera(false);
        setStatus({
          type: 'error',
          text: isEn
            ? 'No camera found. Use JSON paste or load the demo class.'
            : 'Δεν βρέθηκε διαθέσιμη κάμερα. Χρησιμοποίησε την επικόλληση κωδικού JSON ή τη δοκιμαστική τάξη.',
        });
        return;
      }

      const instance = new Html5Qrcode(scannerRegionId, { verbose: false });
      scannerRef.current = instance;

      const preferredCamera =
        cameras.find((cam) => /back|rear|environment/i.test(cam.label))?.id ?? cameras[0].id;

      await instance.start(
        preferredCamera,
        {
          fps: 10,
          qrbox: { width: 220, height: 220 },
        },
        (decodedText) => {
          const now = Date.now();
          if (
            lastScannedRawRef.current &&
            lastScannedRawRef.current.raw === decodedText &&
            now - lastScannedRawRef.current.at < 2000
          ) {
            return;
          }
          lastScannedRawRef.current = { raw: decodedText, at: now };
          addPassFromRaw(decodedText);
        },
        () => {
          // Ignore per-frame decode misses while camera is searching for a QR code
        }
      );

      setIsStartingCamera(false);
      setIsScanning(true);
    } catch (err) {
      await stopScanner();
      setStatus({
        type: 'error',
        text: getFriendlyCameraError(err, isEn),
      });
    }
  };

  const handlePasteAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pastedJson.trim()) return;
    const added = addPassFromRaw(pastedJson);
    if (added) {
      setPastedJson('');
    }
  };

  const handleLoadDemoClass = () => {
    const demoPasses = generateDemoClassPasses(lang);
    setPasses(demoPasses);
    setCheckedQuestions({});
    setStatus({
      type: 'success',
      text: isEn
        ? 'Loaded 8 anonymous demo student passes (Grade 9A).'
        : 'Φορτώθηκαν 8 ανώνυμα πάσα δοκιμαστικής τάξης (Τμήμα Γ1).',
    });
  };

  const handleClearAll = () => {
    setPasses([]);
    setCheckedQuestions({});
    setStatus({
      type: 'warning',
      text: isEn
        ? 'All scanned passes cleared from session memory.'
        : 'Όλα τα σαρωμένα πάσα καθαρίστηκαν από τη μνήμη της συνεδρίας.',
    });
  };

  const handleRemovePass = (alias: string) => {
    const key = normalizeAliasKey(alias);
    setPasses((prev) => prev.filter((p) => normalizeAliasKey(p.alias) !== key));
  };

  const summary = useMemo(() => aggregateClassPasses(passes), [passes]);
  const civicLabsMeta = useMemo(() => getCivicLabsMeta(lang), [lang]);
  const totalScenarioCompletions = useMemo(
    () => Object.values(summary.scenarioCompletions).reduce((acc, count) => acc + count, 0),
    [summary.scenarioCompletions]
  );
  const totalLabCompletions = useMemo(
    () => Object.values(summary.labCompletions).reduce((acc, count) => acc + count, 0),
    [summary.labCompletions]
  );

  const downloadTextFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const csv = exportClassSummaryCSV(summary, lang);
    downloadTextFile(
      csv,
      `socioskool-class-summary-${new Date().toISOString().slice(0, 10)}.csv`,
      'text/csv;charset=utf-8;'
    );
  };

  const handleExportPilotJson = () => {
    const json = exportPilotReportJSON(summary, lang);
    downloadTextFile(
      json,
      `socioskool-pilot-report-${new Date().toISOString().slice(0, 10)}.json`,
      'application/json;charset=utf-8;'
    );
  };

  const handleOpenImpactBrief = () => {
    const html = exportPilotReportHTML(summary, lang);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) {
      downloadTextFile(
        html,
        `socioskool-impact-brief-${new Date().toISOString().slice(0, 10)}.html`,
        'text/html;charset=utf-8;'
      );
    }
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  const handleClose = () => {
    void stopScanner();
    onClose();
  };

  useFocusTrap(dialogRef, isOpen, handleClose);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-scanner-title"
      onClick={handleClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="print-only-area max-h-[92vh] w-full max-w-4xl overflow-x-hidden overflow-y-auto rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl outline-none sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                <QrCode className="h-5 w-5" />
              </div>
              <h2 id="teacher-scanner-title" className="text-base font-extrabold text-slate-900 sm:text-xl">
                {isEn ? 'Classroom QR Progress Scanner' : 'Σαρωτής Προόδου Τάξης (QR)'}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                {isEn ? '100% Local • Zero server uploads' : '100% Τοπικά • Μηδέν αποστολή σε server'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {isEn
                ? 'Scan student QR Homework Passes in class for instant difficulty diagnostics & pilot evidence, with zero accounts or cloud DB.'
                : 'Σκάναρε τα QR Πάσα των μαθητών στην τάξη για άμεση εικόνα δυσκολιών & αποριών, χωρίς λογαριασμούς ή cloud.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={isEn ? 'Close teacher scanner' : 'Κλείσιμο σαρωτή εκπαιδευτικού'}
            className="no-print shrink-0 rounded-xl p-2 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Action Controls */}
        <div className="no-print mt-4 grid gap-3 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleStartCamera}
                disabled={isStartingCamera}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition ${
                  isScanning
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-[#0f2b5c] hover:bg-sky-700'
                } disabled:opacity-60`}
              >
                {isScanning ? (
                  <>
                    <CameraOff className="h-4 w-4" />
                    <span>{isEn ? 'Stop Camera' : 'Διακοπή Κάμερας'}</span>
                  </>
                ) : (
                  <>
                    <Camera className="h-4 w-4" />
                    <span>
                      {isStartingCamera
                        ? isEn
                          ? 'Starting...'
                          : 'Ενεργοποίηση...'
                        : isEn
                          ? 'Start QR Camera'
                          : 'Εκκίνηση Κάμερας QR'}
                    </span>
                  </>
                )}
              </button>
            </div>

            <div
              id={scannerRegionId}
              className={`overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-900/5 transition-all ${
                isScanning || isStartingCamera ? 'min-h-[210px]' : 'hidden'
              }`}
            />

            {!isScanning && !isStartingCamera && (
              <p className="text-[11px] leading-relaxed text-slate-500">
                {isEn
                  ? 'Click "Start QR Camera" and hold up student QR passes one by one. Duplicate scans of the same student are automatically ignored.'
                  : 'Πάτησε «Εκκίνηση Κάμερας QR» και δείξε διαδοχικά τα QR πάσα των μαθητών. Διπλές σαρώσεις του ίδιου μαθητή αγνοούνται αυτόματα.'}
              </p>
            )}
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 lg:col-span-7">
            <form onSubmit={handlePasteAdd} className="space-y-2">
              <label
                htmlFor="paste-pass-json"
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700"
              >
                <ClipboardPaste className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                <span>{isEn ? 'Paste Pass Code (JSON)' : 'Επικόλληση Κωδικού Πάσου (JSON)'}</span>
              </label>
              <div className="flex gap-2">
                <input
                  id="paste-pass-json"
                  type="text"
                  value={pastedJson}
                  onChange={(e) => setPastedJson(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Paste v1 or v2 pass JSON (e.g. {"v":2,"app":"SocioSkool",...})'
                      : 'Επικόλλησε JSON πάσου v1 ή v2 (π.χ. {"v":2,"app":"SocioSkool",...})'
                  }
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-sky-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-sky-700"
                >
                  {isEn ? 'Add' : 'Προσθήκη'}
                </button>
              </div>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
              <button
                type="button"
                onClick={handleLoadDemoClass}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3 py-2 text-xs font-extrabold text-sky-800 hover:bg-sky-100"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {isEn ? 'Load Demo Class (8 students)' : 'Φόρτωση Δοκιμαστικής Τάξης (8 μαθητές)'}
                </span>
              </button>

              {passes.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{isEn ? 'Clear All' : 'Καθαρισμός Όλων'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Status Banner */}
        {status && (
          <div
            role="status"
            className={`no-print mt-3 flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-bold ${
              status.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : status.type === 'warning'
                  ? 'border-amber-200 bg-amber-50 text-amber-800'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            )}
            <span className="min-w-0 break-words">{status.text}</span>
          </div>
        )}

        {/* Empty State */}
        {passes.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center">
            <QrCode className="mx-auto h-10 w-10 text-slate-400" />
            <h3 className="mt-3 text-sm font-extrabold text-slate-800">
              {isEn ? 'No student passes scanned yet' : 'Δεν έχουν σαρωθεί πάσα μαθητών ακόμα'}
            </h3>
            <p className="mx-auto mt-1 max-w-md text-xs text-slate-500">
              {isEn
                ? 'Start the QR camera, paste a pass code, or click "Load Demo Class (8 students)" to inspect the class diagnostics & impact brief.'
                : 'Ξεκίνησε την κάμερα QR, επικόλλησε έναν κωδικό πάσου ή πάτησε «Φόρτωση Δοκιμαστικής Τάξης» για να δεις τη διαγνωστική ανάλυση.'}
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            {/* Scanned students strip */}
            <div className="no-print flex flex-wrap items-center gap-1.5">
              {passes.map((p) => (
                <span
                  key={normalizeAliasKey(p.alias)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700"
                >
                  <span>{p.alias}</span>
                  <span className="text-slate-400">({p.className})</span>
                  <button
                    type="button"
                    onClick={() => handleRemovePass(p.alias)}
                    aria-label={isEn ? `Remove ${p.alias}` : `Αφαίρεση ${p.alias}`}
                    className="rounded-full p-0.5 text-slate-400 hover:bg-slate-200 hover:text-rose-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="min-w-0 rounded-2xl border border-slate-200 bg-sky-50/70 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-700">
                  <Users className="h-4 w-4 shrink-0" />
                  <span>{isEn ? 'Students' : 'Μαθητές'}</span>
                </div>
                <div className="mt-1 text-2xl font-black text-slate-900">{summary.studentCount}</div>
              </div>

              <div className="min-w-0 rounded-2xl border border-slate-200 bg-emerald-50/70 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                  <BarChart3 className="h-4 w-4 shrink-0" />
                  <span>{isEn ? 'Avg Quiz Score' : 'Μέσος Όρος Κουίζ'}</span>
                </div>
                <div className="mt-1 text-2xl font-black text-slate-900">{summary.avgScore}%</div>
              </div>

              <div className="min-w-0 rounded-2xl border border-slate-200 bg-amber-50/70 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-700">
                  <Award className="h-4 w-4 shrink-0" />
                  <span>{isEn ? 'Average XP' : 'Μέσο XP'}</span>
                </div>
                <div className="mt-1 text-2xl font-black text-slate-900">{summary.avgXp}</div>
              </div>

              <div className="min-w-0 rounded-2xl border border-slate-200 bg-indigo-50/70 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-700">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>{isEn ? 'Crisis Scenarios' : 'Σενάρια Κρίσης'}</span>
                </div>
                <div className="mt-1 text-2xl font-black text-slate-900">
                  {totalScenarioCompletions}
                </div>
              </div>
            </div>

            {/* Pilot Impact Report Card */}
            <section className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50/80 via-white to-emerald-50/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                    <TrendingUp className="h-4 w-4 shrink-0 text-sky-600" />
                    <span>
                      {isEn ? 'Pilot Impact Report' : 'Πιλοτική Αναφορά Αντίκτυπου'}
                    </span>
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    {isEn
                      ? 'Zero-PII UDL adoption, pre→post civic confidence shift, and citizen archetypes for eTwinning / Erasmus+.'
                      : 'Ανώνυμα δεδομένα UDL, μετατόπιση πολιτικής εμπιστοσύνης & αρχέτυπα πολιτών για eTwinning / Erasmus+.'}
                  </p>
                </div>

                {summary.pilotMetrics.prePostPairCount > 0 &&
                  summary.pilotMetrics.avgPre !== null &&
                  summary.pilotMetrics.avgPost !== null &&
                  summary.pilotMetrics.avgDelta !== null && (
                    <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-200 bg-white px-3 py-1.5 shadow-sm">
                      <span className="text-[11px] font-bold text-slate-600">
                        {isEn ? 'Confidence:' : 'Εμπιστοσύνη:'}{' '}
                        <strong className="text-slate-900">
                          {summary.pilotMetrics.avgPre.toFixed(1)} → {summary.pilotMetrics.avgPost.toFixed(1)}
                        </strong>
                        /5
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-black text-emerald-800">
                        {summary.pilotMetrics.avgDelta >= 0 ? '+' : ''}
                        {summary.pilotMetrics.avgDelta.toFixed(2)} Δ
                      </span>
                    </div>
                  )}
              </div>

              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {/* UDL Study Style distribution */}
                <div className="min-w-0 rounded-xl border border-slate-200 bg-white/90 p-3">
                  <div className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                    {isEn ? 'UDL Study Style Distribution' : 'Κατανομή Τρόπων Μελέτης (UDL)'}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {STUDY_STYLE_ORDER.map((styleId: StudyStyle) => {
                      const meta = styleMeta[styleId];
                      const count = summary.pilotMetrics.studyStyleCounts[styleId] ?? 0;
                      return (
                        <span
                          key={styleId}
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                            count > 0
                              ? 'border-sky-200 bg-sky-50 text-sky-900'
                              : 'border-slate-200 bg-slate-50 text-slate-400'
                          }`}
                        >
                          <span aria-hidden="true">{meta.emoji}</span>
                          <span>{meta.shortLabel}:</span>
                          <strong>{count}</strong>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Archetype counts */}
                <div className="min-w-0 rounded-xl border border-slate-200 bg-white/90 p-3">
                  <div className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                    {isEn
                      ? `Citizen Archetypes (${summary.pilotMetrics.totalPilotRuns} pilot runs)`
                      : `Αρχέτυπα Πολίτη (${summary.pilotMetrics.totalPilotRuns} εκτελέσεις)`}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {Object.keys(summary.pilotMetrics.archetypeCounts).length === 0 ? (
                      <span className="text-[11px] text-slate-500">
                        {isEn
                          ? 'No pilot simulation archetypes recorded yet.'
                          : 'Δεν καταγράφηκαν ακόμα αρχέτυπα από πιλοτικές εκτελέσεις.'}
                      </span>
                    ) : (
                      Object.entries(summary.pilotMetrics.archetypeCounts).map(([archId, count]) => {
                        const label = ARCHETYPE_DISPLAY[archId]?.[isEn ? 'en' : 'el'] ?? archId;
                        return (
                          <span
                            key={archId}
                            className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-900"
                          >
                            <span>{label}:</span>
                            <strong>{count}</strong>
                          </span>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

              {/* 3 Impact Export Buttons */}
              <div className="no-print mt-3 flex flex-wrap items-center gap-2 border-t border-sky-200/70 pt-3">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-800 hover:bg-emerald-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>CSV</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportPilotJson}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-extrabold text-sky-900 hover:bg-sky-100"
                >
                  <FileCode2 className="h-3.5 w-3.5" />
                  <span>Pilot JSON</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenImpactBrief}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-3 py-1.5 text-xs font-extrabold text-white hover:bg-sky-700"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{isEn ? 'Impact Brief (Print/HTML)' : 'Σύνοψη Αντίκτυπου (Print/HTML)'}</span>
                </button>
              </div>
            </section>

            {/* Class Scenario Trophies Breakdown (10 Scenarios / 4 Axes) */}
            <section className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <Trophy className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    {isEn
                      ? 'Class Trophies Breakdown (10 Scenarios • 4 Axes)'
                      : 'Κατανομή Τροπαίων Τάξης (10 Σενάρια • 4 Άξονες)'}
                  </span>
                </h3>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-black text-amber-900">
                  {totalScenarioCompletions} {isEn ? 'earned' : 'κατακτήσεις'}
                </span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {scenarios.map((sc) => {
                  const earnedCount = summary.scenarioCompletions[sc.id] ?? 0;
                  const pct =
                    summary.studentCount > 0
                      ? Math.round((earnedCount / summary.studentCount) * 100)
                      : 0;
                  return (
                    <div
                      key={sc.id}
                      className="flex items-center gap-2.5 rounded-xl border border-amber-200/70 bg-white p-2.5"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${sc.trophy.color} text-sm text-white`}
                      >
                        {sc.trophy.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold text-slate-900">
                          <span className="truncate">{sc.trophy.title}</span>
                          <span className="shrink-0 text-sky-700">
                            {earnedCount}/{summary.studentCount} ({pct}%)
                          </span>
                        </div>
                        <div className="truncate text-[10px] font-semibold text-slate-500">
                          {sc.axisLabel}
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-amber-500 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 4 Interactive Civic Labs Completions */}
            <section className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <Sparkles className="h-4 w-4 shrink-0 text-indigo-600" />
                  <span>
                    {isEn
                      ? 'Interactive Civic Labs (4)'
                      : 'Διαδραστικά Εργαστήρια Πολίτη (4)'}
                  </span>
                </h3>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-black text-indigo-900">
                  {totalLabCompletions} {isEn ? 'completed' : 'ολοκληρώσεις'}
                </span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {civicLabsMeta.map((lab) => {
                  const earnedCount = summary.labCompletions[lab.id] ?? 0;
                  const pct =
                    summary.studentCount > 0
                      ? Math.round((earnedCount / summary.studentCount) * 100)
                      : 0;
                  return (
                    <div
                      key={lab.id}
                      className="flex items-center gap-2.5 rounded-xl border border-indigo-200/70 bg-white p-2.5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-sm text-white">
                        {lab.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold text-slate-900">
                          <span className="truncate">{lab.title}</span>
                          <span className="shrink-0 text-indigo-700">
                            {earnedCount}/{summary.studentCount} ({pct}%)
                          </span>
                        </div>
                        <div className="truncate text-[10px] font-semibold text-slate-500">
                          {lab.trophyTitle}
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-indigo-500 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Top 3 Weakest Modules */}
            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    {isEn
                      ? 'Top 3 Areas That Challenged the Class'
                      : 'Top 3 Σημεία που Δυσκόλεψαν την Τάξη'}
                  </span>
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {isEn ? 'Review priority' : 'Προτεραιότητα επανάληψης'}
                  </span>
                  {onOpenProjectorForModules && summary.weakestModules.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenProjectorForModules(
                          summary.weakestModules.map((m) => m.moduleId)
                        )
                      }
                      className="no-print inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm hover:bg-amber-700"
                    >
                      <Presentation className="h-3.5 w-3.5" />
                      <span>
                        {isEn ? 'Project Weak Units Quiz' : 'Προβολή στην Τάξη (Quiz)'}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {summary.weakestModules.length === 0 ? (
                <p className="mt-2 text-xs text-slate-600">
                  {isEn
                    ? 'No missed questions or unit scores recorded in the current passes.'
                    : 'Δεν καταγράφηκαν ελλείψεις ή σκορ ενοτήτων στα παρόντα πάσα.'}
                </p>
              ) : (
                <div className="mt-3 grid gap-2.5 md:grid-cols-3">
                  {summary.weakestModules.map((mod, idx) => (
                    <div
                      key={mod.moduleId}
                      className="flex min-w-0 flex-col justify-between rounded-2xl border border-amber-200 bg-white p-3.5 shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-800">
                            #{idx + 1} • {isEn ? `Unit ${mod.unitNumber}` : `Ενότητα ${mod.unitNumber}`}
                          </span>
                          <span className="text-[11px] font-extrabold text-rose-600">
                            {mod.missedCount} {isEn ? 'missed' : 'λάθη'}
                          </span>
                        </div>
                        <div className="mt-2 text-xs font-extrabold text-slate-900">
                          {isEn
                            ? `${mod.moduleId} • ${
                                mod.moduleId === 'MOD-04'
                                  ? 'Polity & Constitutional Regimes'
                                  : mod.moduleId === 'MOD-06'
                                    ? 'Separation of the Three Powers'
                                    : mod.moduleId === 'MOD-08'
                                      ? 'Elections, Parties & Participation'
                                      : `Curriculum Unit ${mod.unitNumber}`
                              }`
                            : mod.title}
                        </div>
                        <div className="mt-1 text-[11px] text-slate-600">
                          {isEn ? 'Avg Quiz:' : 'Μ.Ο. Κουίζ:'}{' '}
                          <strong className="text-slate-900">{mod.avgScore}%</strong> •{' '}
                          {isEn ? 'Completed:' : 'Ολοκληρώσεις:'}{' '}
                          <strong className="text-slate-900">
                            {mod.completedCount}/{summary.studentCount}
                          </strong>
                        </div>
                      </div>

                      {onOpenSmartLinkForModule && (
                        <button
                          type="button"
                          onClick={() => onOpenSmartLinkForModule(mod.moduleId)}
                          className="no-print mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0f2b5c] px-3 py-2 text-[11px] font-extrabold text-white hover:bg-sky-700"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{isEn ? 'Review SmartLink' : 'SmartLink Επανάληψης'}</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Aggregated Class Questions */}
            <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <HelpCircle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>
                  {isEn
                    ? `Aggregated Class Questions (${summary.allQuestions.length})`
                    : `Συγκεντρωτικές Απορίες Τάξης (${summary.allQuestions.length})`}
                </span>
              </h3>
              {summary.allQuestions.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">
                  {isEn
                    ? 'No student questions were submitted in these passes.'
                    : 'Δεν υποβλήθηκαν απορίες από τους μαθητές σε αυτά τα πάσα.'}
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {summary.allQuestions.map((q) => {
                    const qKey = `${q.moduleId}::${q.questionText}`;
                    const done = Boolean(checkedQuestions[qKey]);
                    return (
                      <button
                        key={qKey}
                        type="button"
                        onClick={() =>
                          setCheckedQuestions((prev) => ({ ...prev, [qKey]: !prev[qKey] }))
                        }
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3 text-left text-xs transition ${
                          done
                            ? 'border-emerald-200 bg-emerald-50/60 text-slate-500'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300'
                        }`}
                      >
                        <div className="flex min-w-0 items-start gap-2.5">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              done ? 'text-emerald-600' : 'text-slate-300'
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="text-[10px] font-bold text-sky-700">
                              {q.moduleId} • {q.moduleTitle}
                            </div>
                            <div className={`mt-0.5 break-words font-semibold ${done ? 'line-through' : ''}`}>
                              {q.questionText}
                            </div>
                          </div>
                        </div>
                        {q.count > 1 && (
                          <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-black text-rose-700">
                            ×{q.count} {isEn ? 'students' : 'μαθητές'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Export & Print footer */}
            <div className="no-print flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-extrabold text-emerald-800 hover:bg-emerald-100"
              >
                <Download className="h-4 w-4" />
                <span>{isEn ? 'Export CSV (Excel)' : 'Εξαγωγή CSV (Excel)'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2 text-xs font-extrabold text-white hover:bg-sky-700"
              >
                <Printer className="h-4 w-4" />
                <span>{isEn ? 'Print Summary' : 'Εκτύπωση Σύνοψης'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
