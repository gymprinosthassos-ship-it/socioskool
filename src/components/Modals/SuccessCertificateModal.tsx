import { useEffect } from 'react';
import { Award, Lock, Printer, X } from 'lucide-react';
import type { StudentProgress } from '../../types';
import { CIVIC_MODULES } from '../../data/modules';
import { calculateLevel } from '../../services/gamificationService';

interface SuccessCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: StudentProgress;
  onUpdateProfile: (patch: Partial<StudentProgress['profile']>) => void;
}

export function SuccessCertificateModal({
  isOpen,
  onClose,
  progress,
  onUpdateProfile,
}: SuccessCertificateModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const level = calculateLevel(progress.xp);
  const completedCount = progress.completedModules.length;
  const totalModules = CIVIC_MODULES.length;
  const isUnlocked = completedCount >= totalModules;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
      onClick={onClose}
    >
      <div
        className="print-only-area max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id="cert-title" className="text-base font-extrabold text-slate-900">
            Πιστοποιητικό Επιτυχίας SocioSkool
          </h2>
          <div className="flex items-center gap-2">
            {isUnlocked && (
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-700"
              >
                <Printer className="h-4 w-4" />
                <span>Εκτύπωση</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Κλείσιμο πιστοποιητικού"
              className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {!isUnlocked && (
          <div className="no-print mb-4 flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <div className="font-extrabold">
                Το πιστοποιητικό είναι κλειδωμένο ({completedCount}/{totalModules} ενότητες ολοκληρωμένες)
              </div>
              <p className="mt-0.5 text-[11px]">
                Ολοκλήρωσε και τις {totalModules} ενότητες της ύλης για να ξεκλειδώσεις την εκτύπωση του πιστοποιητικού επιτυχίας!
              </p>
            </div>
          </div>
        )}

        {/* Editable fields (hidden when printing) */}
        <div className="no-print mb-4 grid gap-2 sm:grid-cols-2">
          <input
            type="text"
            value={progress.profile.fullName}
            onChange={(e) => onUpdateProfile({ fullName: e.target.value })}
            placeholder="Ονοματεπώνυμο μαθητή"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <input
            type="text"
            value={progress.profile.schoolName}
            onChange={(e) => onUpdateProfile({ schoolName: e.target.value })}
            placeholder="Σχολείο (π.χ. 1ο Γυμνάσιο...)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        {/* Certificate Frame */}
        <div className="rounded-2xl border-4 border-double border-[#0f2b5c] bg-gradient-to-br from-sky-50 via-white to-amber-50 p-8 text-center text-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0f2b5c] text-amber-300 shadow">
            <Award className="h-8 w-8" />
          </div>
          <div className="mt-3 text-xs font-extrabold uppercase tracking-widest text-sky-700">
            SOCIOSKOOL • ΚΟΙΝΩΝΙΚΗ & ΠΟΛΙΤΙΚΗ ΑΓΩΓΗ Γ΄ ΓΥΜΝΑΣΙΟΥ
          </div>
          <h3 className="mt-2 text-2xl font-black text-[#0f2b5c]">
            ΒΕΒΑΙΩΣΗ ΕΠΙΤΥΧΟΥΣ ΣΥΜΜΕΤΟΧΗΣ
          </h3>
          <p className="mt-4 text-sm text-slate-700">Απονέμεται στον/στην</p>
          <div className="mt-1 text-xl font-extrabold text-slate-900 underline decoration-sky-400 underline-offset-4">
            {progress.profile.fullName || 'Μαθητής / Μαθήτρια'}
          </div>
          {progress.profile.schoolName && (
            <div className="mt-1 text-xs font-semibold text-slate-600">
              {progress.profile.schoolName} • {progress.profile.className}
            </div>
          )}
          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-slate-700">
            για την επιτυχή μελέτη και ολοκλήρωση{' '}
            <strong>
              {progress.completedModules.length}/{CIVIC_MODULES.length}
            </strong>{' '}
            ενοτήτων στο Ψηφιακό Εργαστήριο Πολιτειότητας, συγκεντρώνοντας{' '}
            <strong>{progress.xp} XP</strong> (Επίπεδο: {level.title}).
          </p>
          <div className="mt-6 flex items-center justify-between border-t border-slate-300 pt-4 text-[11px] font-semibold text-slate-500">
            <span>Ημερομηνία: {new Date().toLocaleDateString('el-GR')}</span>
            <span>SocioSkool • ANASKALLI</span>
          </div>
        </div>
      </div>
    </div>
  );
}
