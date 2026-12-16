import { useRef } from 'react';
import { Award, Lock, Printer, Trophy, X } from 'lucide-react';
import type { AppLanguage, StudentProgress } from '../../types';
import { getCivicLabsMeta } from '../../types/civicLabs';
import { CIVIC_MODULES } from '../../data/modules';
import { useLocalizedCrisisScenarios } from '../../data/crisisScenariosLoader';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { calculateLevel } from '../../services/gamificationService';
import { normalizeLang } from '../../services/i18n';

interface SuccessCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: StudentProgress;
  onUpdateProfile: (patch: Partial<StudentProgress['profile']>) => void;
  language?: AppLanguage;
}

export function SuccessCertificateModal({
  isOpen,
  onClose,
  progress,
  onUpdateProfile,
  language = 'el',
}: SuccessCertificateModalProps) {
  const lang = normalizeLang(language);
  const isEn = lang === 'en';
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, isOpen, onClose);

  const { scenarios } = useLocalizedCrisisScenarios(lang);

  if (!isOpen) return null;

  const level = calculateLevel(progress.xp);
  const completedCount = progress.completedModules.length;
  const totalModules = CIVIC_MODULES.length;
  const completedScenariosSet = new Set(progress.completedScenarios ?? []);
  const unlockedScenarios = scenarios.filter((s) => completedScenariosSet.has(s.id));
  const labsMeta = getCivicLabsMeta(lang);
  const completedLabsSet = new Set(progress.completedLabs ?? []);
  const unlockedLabs = labsMeta.filter((lab) => completedLabsSet.has(lab.id));
  const totalTrophiesCount = scenarios.length + labsMeta.length;
  const unlockedTrophiesCount = unlockedScenarios.length + unlockedLabs.length;
  const isUnlocked =
    completedCount >= totalModules || unlockedScenarios.length >= scenarios.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="print-only-area max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id="cert-title" className="text-base font-extrabold text-slate-900">
            {isEn ? 'SocioSkool Achievement Certificate' : 'Πιστοποιητικό Επιτυχίας SocioSkool'}
          </h2>
          <div className="flex items-center gap-2">
            {isUnlocked && (
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-700"
              >
                <Printer className="h-4 w-4" />
                <span>{isEn ? 'Print Certificate' : 'Εκτύπωση'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={isEn ? 'Close certificate' : 'Κλείσιμο πιστοποιητικού'}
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
                {isEn
                  ? `Certificate locked (${completedCount}/${totalModules} units • ${unlockedScenarios.length}/${scenarios.length} trophies)`
                  : `Το πιστοποιητικό είναι κλειδωμένο (${completedCount}/${totalModules} ενότητες • ${unlockedScenarios.length}/${scenarios.length} τρόπαια)`}
              </div>
              <p className="mt-0.5 text-[11px]">
                {isEn
                  ? `Complete all ${totalModules} curriculum units OR unlock all ${scenarios.length} crisis trophies to print your certificate!`
                  : `Ολοκλήρωσε και τις ${totalModules} ενότητες της ύλης Ή ξεκλείδωσε και τα ${scenarios.length} τρόπαια κρίσης για να εκτυπώσεις το πιστοποιητικό!`}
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
            placeholder={isEn ? 'Student name or alias' : 'Ονοματεπώνυμο μαθητή'}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <input
            type="text"
            value={progress.profile.schoolName}
            onChange={(e) => onUpdateProfile({ schoolName: e.target.value })}
            placeholder={isEn ? 'School (optional)' : 'Σχολείο (π.χ. 1ο Γυμνάσιο...)'}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        {/* Certificate Frame */}
        <div className="rounded-2xl border-4 border-double border-[#0f2b5c] bg-gradient-to-br from-sky-50 via-white to-amber-50 p-6 sm:p-8 text-center text-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0f2b5c] text-amber-300 shadow">
            <Award className="h-8 w-8" />
          </div>
          <div className="mt-3 text-xs font-extrabold uppercase tracking-widest text-sky-700">
            {isEn
              ? 'SOCIOSKOOL • DIGITAL CITIZENSHIP & CIVIC EDUCATION LAB'
              : 'SOCIOSKOOL • ΚΟΙΝΩΝΙΚΗ & ΠΟΛΙΤΙΚΗ ΑΓΩΓΗ Γ΄ ΓΥΜΝΑΣΙΟΥ'}
          </div>
          <h3 className="mt-2 text-2xl font-black text-[#0f2b5c]">
            {isEn ? 'CERTIFICATE OF ACHIEVEMENT' : 'ΒΕΒΑΙΩΣΗ ΕΠΙΤΥΧΟΥΣ ΣΥΜΜΕΤΟΧΗΣ'}
          </h3>
          <p className="mt-4 text-sm text-slate-700">
            {isEn ? 'Awarded to' : 'Απονέμεται στον/στην'}
          </p>
          <div className="mt-1 text-xl font-extrabold text-slate-900 underline decoration-sky-400 underline-offset-4">
            {progress.profile.fullName || (isEn ? 'Student / Participant' : 'Μαθητής / Μαθήτρια')}
          </div>
          {progress.profile.schoolName && (
            <div className="mt-1 text-xs font-semibold text-slate-600">
              {progress.profile.schoolName} • {progress.profile.className}
            </div>
          )}
          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-slate-700">
            {isEn ? (
              <>
                for completing{' '}
                <strong>
                  {completedCount}/{totalModules}
                </strong>{' '}
                curriculum units and{' '}
                <strong>
                  {unlockedScenarios.length}/{scenarios.length}
                </strong>{' '}
                5-turn civic crisis simulations, earning <strong>{progress.xp} XP</strong>.
              </>
            ) : (
              <>
                για την επιτυχή μελέτη και ολοκλήρωση{' '}
                <strong>
                  {completedCount}/{totalModules}
                </strong>{' '}
                ενοτήτων και{' '}
                <strong>
                  {unlockedScenarios.length}/{scenarios.length}
                </strong>{' '}
                τροπαίων κρίσης στο Ψηφιακό Εργαστήριο Πολιτειότητας, συγκεντρώνοντας{' '}
                <strong>{progress.xp} XP</strong> (Επίπεδο: {level.title}).
              </>
            )}
          </p>

          {/* Crisis Scenario & Civic Lab Trophies Showcase */}
          <div className="mx-auto mt-5 max-w-lg rounded-2xl border border-amber-200 bg-white/85 p-3.5 text-left shadow-sm">
            <div className="flex items-center justify-between gap-2 text-[11px] font-black uppercase tracking-wider text-amber-800">
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-amber-600" />
                <span>
                  {isEn ? 'Civic Trophies & Lab Honors' : 'Κατακτημένα Τρόπαια Κρίσης & Εργαστηρίων'}
                </span>
              </span>
              <span>
                {unlockedTrophiesCount}/{totalTrophiesCount}
              </span>
            </div>
            {unlockedTrophiesCount > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {unlockedScenarios.map((sc) => (
                  <span
                    key={sc.id}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold text-amber-900"
                  >
                    <span>{sc.trophy.icon}</span>
                    <span>{sc.trophy.title}</span>
                  </span>
                ))}
                {unlockedLabs.map((lab) => (
                  <span
                    key={lab.id}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-900"
                  >
                    <span>{lab.icon}</span>
                    <span>{lab.trophyTitle}</span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1.5 text-[11px] text-slate-500">
                {isEn
                  ? 'Play the 5-turn Crisis Scenarios & Interactive Labs to earn civic trophies and skills.'
                  : 'Ολοκλήρωσε τα σενάρια κρίσης και τα διαδραστικά εργαστήρια για να προστεθούν τα τρόπαια σου εδώ.'}
              </p>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-300 pt-4 text-[11px] font-semibold text-slate-500">
            <span>
              {isEn ? 'Date:' : 'Ημερομηνία:'}{' '}
              {new Date().toLocaleDateString(isEn ? 'en-GB' : 'el-GR')}
            </span>
            <span>SocioSkool • ANASKALLI</span>
          </div>
        </div>
      </div>
    </div>
  );
}
