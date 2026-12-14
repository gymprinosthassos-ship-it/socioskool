import { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, Plus, Printer, Trash2, X } from 'lucide-react';
import type { StudentProgress } from '../../types';
import { CIVIC_MODULES } from '../../data/modules';

interface TeacherQuestionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: StudentProgress;
  initialModuleId?: string | null;
  onAddQuestion: (moduleId: string, moduleTitle: string, text: string) => void;
  onToggleQuestion: (questionId: string) => void;
  onDeleteQuestion: (questionId: string) => void;
}

export function TeacherQuestionsModal({
  isOpen,
  onClose,
  progress,
  initialModuleId,
  onAddQuestion,
  onToggleQuestion,
  onDeleteQuestion,
}: TeacherQuestionsModalProps) {
  const [selectedModId, setSelectedModId] = useState(initialModuleId || CIVIC_MODULES[0].id);
  const [text, setText] = useState('');

  useEffect(() => {
    if (initialModuleId) {
      setSelectedModId(initialModuleId);
    }
  }, [initialModuleId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const mod = CIVIC_MODULES.find((m) => m.id === selectedModId) ?? CIVIC_MODULES[0];
    onAddQuestion(mod.id, mod.title, text.trim());
    setText('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tq-title"
      onClick={onClose}
    >
      <div
        className="print-only-area max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-rose-600" />
            <h2 id="tq-title" className="text-base font-extrabold text-slate-900">
              Σημειωματάριο Αποριών για τον Καθηγητή
            </h2>
          </div>
          <div className="no-print flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => window.print()}
              title="Εκτύπωση αποριών"
              className="rounded-xl p-1.5 text-slate-600 hover:bg-slate-100"
            >
              <Printer className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Κλείσιμο αποριών"
              className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="no-print mt-4 space-y-2.5">
          <select
            value={selectedModId}
            onChange={(e) => setSelectedModId(e.target.value)}
            aria-label="Επιλογή ενότητας"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {CIVIC_MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                Ενότητα {m.unitNumber}: {m.title}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Γράψε την απορία σου για το μάθημα..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <button
              type="submit"
              className="flex items-center gap-1 rounded-xl bg-[#0f2b5c] px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-600"
            >
              <Plus className="h-4 w-4" />
              <span>Προσθήκη</span>
            </button>
          </div>
        </form>

        <div className="mt-4 space-y-2">
          {progress.teacherQuestions.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-400">
              Δεν έχεις αποθηκεύσει ακόμα καμία απορία.
            </p>
          ) : (
            progress.teacherQuestions.map((q) => (
              <div
                key={q.id}
                className={`flex items-start justify-between gap-2 rounded-2xl border p-3 text-xs ${
                  q.answered
                    ? 'border-emerald-200 bg-emerald-50/50 text-slate-500'
                    : 'border-slate-200 bg-slate-50 text-slate-800'
                }`}
              >
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-sky-600">{q.moduleTitle}</div>
                  <p className={`mt-0.5 font-semibold ${q.answered ? 'line-through' : ''}`}>
                    {q.questionText}
                  </p>
                </div>
                <div className="no-print flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onToggleQuestion(q.id)}
                    title="Σημείωση ως απαντημένη"
                    className={`rounded-lg p-1 ${
                      q.answered ? 'text-emerald-600' : 'text-slate-400 hover:text-emerald-600'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteQuestion(q.id)}
                    title="Διαγραφή"
                    className="rounded-lg p-1 text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
