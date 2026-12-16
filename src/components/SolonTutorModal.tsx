import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageSquarePlus,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { AppLanguage } from '../types';
import { CIVIC_MODULES } from '../data/modules';
import { searchStudyGuide } from '../data/solonKnowledge';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { normalizeLang } from '../services/i18n';
import { useSpeech } from '../services/speechService';
import { soundService } from '../services/soundService';

interface SolonTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeModuleId?: string | null;
  onSelectModule?: (moduleId: string) => void;
  onOpenTeacherQuestions?: () => void;
  language?: AppLanguage;
}

type GuideTab = 'faqs' | 'glossary';

export function SolonTutorModal({
  isOpen,
  onClose,
  activeModuleId,
  onSelectModule,
  onOpenTeacherQuestions,
  language = 'el',
}: SolonTutorModalProps) {
  const isEn = normalizeLang(language) === 'en';
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<string>(activeModuleId || 'ALL');
  const [activeTab, setActiveTab] = useState<GuideTab>('faqs');
  const [expandedFaqIds, setExpandedFaqIds] = useState<Set<string>>(() => new Set());
  const [expandedGlossaryIds, setExpandedGlossaryIds] = useState<Set<string>>(() => new Set());
  const [speakingItemId, setSpeakingItemId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const { speaking, speak, stop } = useSpeech();

  useFocusTrap(dialogRef, isOpen, () => {
    stop();
    onClose();
  });

  // Sync unit filter whenever the modal opens or activeModuleId changes
  useEffect(() => {
    if (isOpen) {
      setModuleFilter(activeModuleId || 'ALL');
    }
  }, [isOpen, activeModuleId]);

  useEffect(() => {
    if (!speaking) {
      setSpeakingItemId(null);
    }
  }, [speaking]);

  const { faqs, glossary } = useMemo(
    () => searchStudyGuide(query, moduleFilter),
    [query, moduleFilter]
  );

  // Auto-expand the first hit when searching produces <= 3 FAQ hits
  useEffect(() => {
    if (!isOpen) return;
    if (query.trim() && faqs.length > 0 && faqs.length <= 3) {
      setExpandedFaqIds(new Set([faqs[0].id]));
    } else if (!query.trim()) {
      setExpandedFaqIds(new Set());
    }
  }, [isOpen, query, faqs]);

  if (!isOpen) return null;

  const trimmedQuery = query.trim();
  const activeCount = activeTab === 'faqs' ? faqs.length : glossary.length;
  const otherTabCount = activeTab === 'faqs' ? glossary.length : faqs.length;
  const showCrossUnitButton =
    trimmedQuery.length > 0 && moduleFilter !== 'ALL' && activeCount === 0;

  const handleClose = () => {
    stop();
    onClose();
  };

  const toggleFaq = (id: string) => {
    soundService.playPop();
    setExpandedFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleGlossary = (id: string) => {
    soundService.playPop();
    setExpandedGlossaryIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSpeak = (itemId: string, text: string) => {
    if (speaking && speakingItemId === itemId) {
      stop();
      setSpeakingItemId(null);
      return;
    }
    setSpeakingItemId(itemId);
    speak(text);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="solon-title"
      onClick={handleClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl outline-none dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-2 bg-gradient-to-r from-[#0f2b5c] to-sky-700 px-4 py-3.5 text-white sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src="/images/solon_icon.webp"
              alt="Σόλων"
              className="h-10 w-10 shrink-0 rounded-full border border-amber-300/60 bg-[#07192f] object-cover"
            />
            <div className="min-w-0">
              <h2 id="solon-title" className="truncate text-sm font-extrabold sm:text-base">
                {isEn
                  ? 'Solon Offline Study Guide — Glossary & Q&A'
                  : 'Οδηγός Ύλης ΚΠΑ — Γλωσσάρι & Ερωτήσεις'}
              </h2>
              <p className="truncate text-[11px] text-sky-100">
                {isEn
                  ? 'Instant curriculum glossary & key answers • 100% offline'
                  : 'Έξυπνη αναζήτηση εννοιών & έτοιμες ερωτήσεις • 100% εκτός σύνδεσης'}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {speaking && (
              <button
                type="button"
                onClick={stop}
                className="flex items-center gap-1 rounded-xl bg-rose-500 px-2.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-rose-600"
              >
                <VolumeX className="h-3.5 w-3.5" />
                <span>{isEn ? 'Stop' : 'Παύση'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              aria-label={isEn ? 'Close Study Guide' : 'Κλείσιμο Οδηγού Ύλης'}
              className="rounded-xl p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {isEn && (
          <div className="shrink-0 border-b border-indigo-200 bg-indigo-50 px-4 py-2 text-[11px] font-medium text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200 sm:px-5">
            <strong>Greek National Civics Pack (el-GR):</strong> The Q&amp;A and glossary entries below follow the Greek Grade 9 Civics textbook in Greek. For full English activities, open Crisis Simulator, Classroom Projector, or Teacher Tools.
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="shrink-0 space-y-2.5 border-b border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60 sm:px-5">
          <div className="flex flex-col gap-2 sm:flex-row">
            {/* Instant Search Input */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isEn
                    ? 'Search Greek concept or question (e.g. Σύνταγμα, 17, ΕΕ)...'
                    : 'Αναζήτηση έννοιας ή ερώτησης (π.χ. Σύνταγμα, ψηφίσω, 17, στερεότυπο)...'
                }
                aria-label={isEn ? 'Search Civics Study Guide' : 'Αναζήτηση στον Οδηγό Ύλης ΚΠΑ'}
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Καθαρισμός αναζήτησης"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Unit Filter Select */}
            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              aria-label="Φίλτρο ενότητας"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:max-w-[230px]"
            >
              <option value="ALL">Όλες οι 12 ενότητες</option>
              {CIVIC_MODULES.map((mod) => (
                <option key={mod.id} value={mod.id}>
                  Ενότητα {mod.unitNumber}: {mod.title}
                </option>
              ))}
            </select>
          </div>

          {/* 2 Tabs with Live Counts */}
          <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Ενότητες οδηγού">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'faqs'}
              onClick={() => setActiveTab('faqs')}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                activeTab === 'faqs'
                  ? 'bg-[#0f2b5c] text-white shadow-sm dark:bg-sky-600'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Ερωτήσεις &amp; Απαντήσεις ({faqs.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'glossary'}
              onClick={() => setActiveTab('glossary')}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                activeTab === 'glossary'
                  ? 'bg-[#0f2b5c] text-white shadow-sm dark:bg-sky-600'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Γλωσσάρι Εννοιών ({glossary.length})</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
          {activeTab === 'faqs' && faqs.length > 0 && (
            <div className="space-y-2.5">
              {faqs.map((faq) => {
                const isExpanded = expandedFaqIds.has(faq.id);
                const isThisSpeaking = speaking && speakingItemId === faq.id;
                return (
                  <article
                    key={faq.id}
                    className={`rounded-2xl border transition ${
                      isExpanded
                        ? 'border-sky-300 bg-sky-50/40 dark:border-sky-700 dark:bg-sky-950/20'
                        : 'border-slate-200 bg-white hover:border-sky-200 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-sky-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {faq.isKeyQuestion && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
                              <Sparkles className="h-2.5 w-2.5" />
                              Βασική Ερώτηση
                            </span>
                          )}
                          <span className="text-[10px] font-bold text-sky-700 dark:text-sky-400">
                            {faq.moduleLabel}
                          </span>
                        </div>
                        <h3 className="mt-1 text-xs font-extrabold leading-snug text-slate-900 dark:text-slate-100 sm:text-sm">
                          {faq.question}
                        </h3>
                      </div>
                      <span className="mt-1 shrink-0 rounded-lg p-1 text-slate-400">
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-sky-600" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-sky-100 px-4 pb-3.5 pt-2.5 dark:border-slate-700/80">
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-[13px]">
                          {faq.answer}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {faq.moduleLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleSpeak(faq.id, `${faq.question} ${faq.answer}`)}
                            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                              isThisSpeaking
                                ? 'bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950/60 dark:text-rose-300'
                                : 'bg-sky-100 text-sky-700 hover:bg-sky-200 dark:bg-sky-950/60 dark:text-sky-300'
                            }`}
                          >
                            {isThisSpeaking ? (
                              <>
                                <VolumeX className="h-3.5 w-3.5" />
                                <span>Παύση φωνής</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="h-3.5 w-3.5" />
                                <span>Ακρόαση</span>
                              </>
                            )}
                          </button>
                          {onSelectModule && (
                            <button
                              type="button"
                              onClick={() => {
                                stop();
                                onClose();
                                onSelectModule(faq.moduleId);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#0f2b5c] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-500"
                            >
                              <span>Άνοιγμα ενότητας</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {activeTab === 'glossary' && glossary.length > 0 && (
            <div className="space-y-2.5">
              {glossary.map((item) => {
                const isExpanded = expandedGlossaryIds.has(item.id);
                const isThisSpeaking = speaking && speakingItemId === item.id;
                const fullSpeechText = `${item.term}. ${item.shortDef} ${item.detailedExplanation} Παράδειγμα: ${item.civicExample}`;

                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-sky-200 dark:border-slate-700 dark:bg-slate-800/70"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                          {item.moduleLabel}
                        </span>
                        <h3 className="mt-1 text-sm font-extrabold text-slate-900 dark:text-slate-100">
                          {item.term}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSpeak(item.id, fullSpeechText)}
                        className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                          isThisSpeaking
                            ? 'bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950/60 dark:text-rose-300'
                            : 'bg-sky-50 text-sky-700 hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300'
                        }`}
                      >
                        {isThisSpeaking ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5" />
                            <span>Παύση φωνής</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" />
                            <span>Ακρόαση</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                      {item.shortDef}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleGlossary(item.id)}
                      aria-expanded={isExpanded}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 hover:underline dark:text-sky-400"
                    >
                      <span>{isExpanded ? 'Λιγότερα' : 'Αναλυτική εξήγηση & παράδειγμα'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="mt-2.5 space-y-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs leading-relaxed dark:border-slate-700 dark:bg-slate-900/60">
                        <p className="text-slate-700 dark:text-slate-200">
                          {item.detailedExplanation}
                        </p>
                        <p className="text-sky-900 dark:text-sky-200">
                          <span className="font-extrabold">Παράδειγμα: </span>
                          {item.civicExample}
                        </p>
                        {onSelectModule && (
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                stop();
                                onClose();
                                onSelectModule(item.moduleId);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#0f2b5c] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-500"
                            >
                              <span>Άνοιγμα ενότητας</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* Empty State */}
          {activeCount === 0 && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-10 text-center dark:border-slate-700 dark:bg-slate-800/40">
              <Search className="h-8 w-8 text-slate-400" />
              <p className="mt-3 text-sm font-bold text-slate-800 dark:text-slate-100">
                {trimmedQuery
                  ? `Δεν βρέθηκαν έννοιες ή ερωτήσεις για «${trimmedQuery}» στην ύλη της ΚΠΑ.`
                  : 'Δεν βρέθηκαν στοιχεία για αυτή την επιλογή.'}
              </p>
              {otherTabCount > 0 && (
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Υπάρχουν {otherTabCount} αποτελέσματα στην καρτέλα{' '}
                  <button
                    type="button"
                    onClick={() => setActiveTab(activeTab === 'faqs' ? 'glossary' : 'faqs')}
                    className="font-bold text-sky-700 underline dark:text-sky-400"
                  >
                    {activeTab === 'faqs' ? 'Γλωσσάρι Εννοιών' : 'Ερωτήσεις & Απαντήσεις'}
                  </button>
                  .
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {showCrossUnitButton && (
                  <button
                    type="button"
                    onClick={() => setModuleFilter('ALL')}
                    className="rounded-xl bg-[#0f2b5c] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-sky-700 dark:bg-sky-600"
                  >
                    Αναζήτηση σε όλες τις 12 ενότητες
                  </button>
                )}
                {trimmedQuery && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    Καθαρισμός αναζήτησης
                  </button>
                )}
                {onOpenTeacherQuestions && (
                  <button
                    type="button"
                    onClick={() => {
                      stop();
                      onClose();
                      onOpenTeacherQuestions();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 ring-1 ring-amber-200 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800"
                  >
                    <MessageSquarePlus className="h-3.5 w-3.5" />
                    <span>Σημείωσε απορία για τον καθηγητή</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
