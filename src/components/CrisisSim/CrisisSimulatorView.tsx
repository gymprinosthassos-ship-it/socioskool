import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Layers,
  Newspaper,
  Play,
  RotateCcw,
  Scale,
  ShieldAlert,
  Sparkles,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AppLanguage, PilotRunRecord, StudyStyle, ThematicAxisId, ViewMode } from '../../types';
import type {
  CrisisChoice,
  CrisisDecisionRecord as SimDecisionRecord,
  CrisisMeterId,
  CrisisMeters,
  CrisisScenario,
} from '../../types/crisisSim';
import {
  PILOT_CHECK_ITEMS,
  applyChoiceToMeters,
  detectCrisisAlerts,
  evaluateCitizenArchetype,
} from '../../types/crisisSim';
import { getCrisisMetersMeta, getCrisisScenarios } from '../../data/crisisScenarios';
import { CIVIC_AXES } from '../../data/civicAxesData';
import { AXIS_LABELS_EN, getUIStrings, normalizeLang } from '../../services/i18n';
import { soundService } from '../../services/soundService';
import { useSpeech } from '../../services/speechService';

interface CrisisSimulatorViewProps {
  onEarnXP: (xp: number) => void;
  onNavigate?: (view: ViewMode) => void;
  initialScenarioId?: string | null;
  studyStyle?: StudyStyle;
  completedScenarioIds?: string[];
  onCompleteScenario?: (scenarioId: string) => void;
  language?: AppLanguage;
  onRecordPilotRun?: (record: PilotRunRecord) => void;
}

const SIM_XP_REWARD = 60;

type PilotRatings = [number | null, number | null, number | null];

function formatDelta(delta: number): string {
  return delta > 0 ? `+${delta}` : `${delta}`;
}

function resolveScenarioId(
  id: string | null | undefined,
  scenarios: CrisisScenario[]
): string {
  if (id && scenarios.some((s) => s.id === id)) {
    return id;
  }
  return scenarios[0].id;
}

function getSubtitleSnippet(subtitle: string): string {
  const parts = subtitle.split('•');
  return (parts[1] ?? subtitle).trim();
}

function toScoreSummary(ratings: PilotRatings): {
  scores?: [number, number, number];
  avg?: number;
} {
  if (ratings[0] === null || ratings[1] === null || ratings[2] === null) {
    return {};
  }
  const scores: [number, number, number] = [ratings[0], ratings[1], ratings[2]];
  const avg = Number(((scores[0] + scores[1] + scores[2]) / 3).toFixed(2));
  return { scores, avg };
}

export function CrisisSimulatorView({
  onEarnXP,
  onNavigate,
  initialScenarioId,
  studyStyle,
  completedScenarioIds = [],
  onCompleteScenario,
  language,
  onRecordPilotRun,
}: CrisisSimulatorViewProps) {
  const lang = normalizeLang(language);
  const ui = getUIStrings(lang).crisisSim;
  const scenarios = getCrisisScenarios(lang);
  const metersMeta = getCrisisMetersMeta(lang);

  const [activeScenarioId, setActiveScenarioId] = useState<string>(() =>
    resolveScenarioId(initialScenarioId, scenarios)
  );
  const [axisFilter, setAxisFilter] = useState<'ALL' | ThematicAxisId>('ALL');
  const scenario =
    scenarios.find((s) => s.id === activeScenarioId) ?? scenarios[0];

  const [phase, setPhase] = useState<'briefing' | 'playing' | 'summary'>('briefing');
  const [turnIndex, setTurnIndex] = useState(0);
  const [meters, setMeters] = useState<CrisisMeters>(scenario.initialMeters);
  const [lastDeltas, setLastDeltas] = useState<Partial<CrisisMeters> | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<CrisisChoice | null>(null);
  const [history, setHistory] = useState<SimDecisionRecord[]>([]);
  const [xpAwardedThisRun, setXpAwardedThisRun] = useState(false);
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [debriefOpen, setDebriefOpen] = useState(true);

  const [pilotOpen, setPilotOpen] = useState(true);
  const [preRatings, setPreRatings] = useState<PilotRatings>([null, null, null]);
  const [postRatings, setPostRatings] = useState<PilotRatings>([null, null, null]);
  const [pilotSaved, setPilotSaved] = useState(false);
  const [pilotCompletedAt, setPilotCompletedAt] = useState<string | null>(null);

  const { speaking, speak, stop } = useSpeech();

  const prevInitialScenarioIdRef = useRef<string | null | undefined>(initialScenarioId);

  useEffect(() => {
    if (prevInitialScenarioIdRef.current === initialScenarioId) return;
    prevInitialScenarioIdRef.current = initialScenarioId;
    const currentScenarios = getCrisisScenarios(lang);
    const nextId = resolveScenarioId(initialScenarioId, currentScenarios);
    const nextScenario =
      currentScenarios.find((s) => s.id === nextId) ?? currentScenarios[0];
    stop();
    setActiveScenarioId(nextId);
    setPhase('briefing');
    setTurnIndex(0);
    setMeters(nextScenario.initialMeters);
    setLastDeltas(null);
    setSelectedChoice(null);
    setHistory([]);
    setXpAwardedThisRun(false);
    setTimelineOpen(false);
    setPreRatings([null, null, null]);
    setPostRatings([null, null, null]);
    setPilotSaved(false);
    setPilotCompletedAt(null);
  }, [initialScenarioId, lang, stop]);

  const currentTurn = scenario.turns[turnIndex];
  const activeAlerts = detectCrisisAlerts(meters, lang);
  const completedSet = new Set(completedScenarioIds);
  const completedCount = scenarios.filter((s) => completedSet.has(s.id)).length;
  const visibleScenarios =
    axisFilter === 'ALL'
      ? scenarios
      : scenarios.filter((s) => s.axisId === axisFilter);
  const pilotItems = PILOT_CHECK_ITEMS[lang];

  const handleSetPreRating = (index: number, value: number) => {
    soundService.playPop();
    setPreRatings((prev) => {
      const next: PilotRatings = [...prev] as PilotRatings;
      next[index] = value;
      return next;
    });
  };

  const handleSetPostRating = (index: number, value: number) => {
    soundService.playPop();
    setPilotSaved(false);
    setPostRatings((prev) => {
      const next: PilotRatings = [...prev] as PilotRatings;
      next[index] = value;
      return next;
    });
  };

  const handleSelectScenario = (scenarioId: string) => {
    const nextScenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];
    stop();
    soundService.playPop();
    setActiveScenarioId(nextScenario.id);
    setPhase('briefing');
    setTurnIndex(0);
    setMeters(nextScenario.initialMeters);
    setLastDeltas(null);
    setSelectedChoice(null);
    setHistory([]);
    setXpAwardedThisRun(false);
    setTimelineOpen(false);
    setPreRatings([null, null, null]);
    setPostRatings([null, null, null]);
    setPilotSaved(false);
    setPilotCompletedAt(null);
  };

  const handleSwitchToBriefingPicker = () => {
    const currentIdx = scenarios.findIndex((s) => s.id === scenario.id);
    const nextScenario = scenarios[(currentIdx + 1) % scenarios.length] ?? scenarios[0];
    handleSelectScenario(nextScenario.id);
  };

  const handleStart = () => {
    stop();
    soundService.playPop();
    setPhase('playing');
    setTurnIndex(0);
    setMeters(scenario.initialMeters);
    setLastDeltas(null);
    setSelectedChoice(null);
    setHistory([]);
    setXpAwardedThisRun(false);
    setPostRatings([null, null, null]);
    setPilotSaved(false);
    setPilotCompletedAt(null);
  };

  const handlePickChoice = (choice: CrisisChoice) => {
    if (selectedChoice || !currentTurn) return;
    stop();
    soundService.playPop();

    const nextMeters = applyChoiceToMeters(meters, choice.effects);
    setMeters(nextMeters);
    setLastDeltas(choice.effects);
    setSelectedChoice(choice);
    setHistory((prev) => [
      ...prev,
      {
        turnId: currentTurn.id,
        turnTitle: currentTurn.title,
        roundNumber: currentTurn.roundNumber,
        choiceId: choice.id,
        choiceLabel: choice.label,
        effects: choice.effects,
        consequence: choice.consequence,
        institutionalNote: choice.institutionalNote,
      },
    ]);
  };

  const handleNextTurn = () => {
    stop();
    if (turnIndex + 1 < scenario.turns.length) {
      soundService.playPop();
      setTurnIndex((i) => i + 1);
      setSelectedChoice(null);
      setLastDeltas(null);
    } else {
      soundService.playLevelUp();
      if (studyStyle !== 'calm') {
        confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 } });
      }
      const completedAt = new Date().toISOString();
      setPilotCompletedAt(completedAt);
      if (!xpAwardedThisRun) {
        onEarnXP(SIM_XP_REWARD);
        onCompleteScenario?.(scenario.id);
        setXpAwardedThisRun(true);
        const archetype = evaluateCitizenArchetype(meters, history, lang);
        const { scores: preScores, avg: preAvg } = toScoreSummary(preRatings);
        onRecordPilotRun?.({
          scenarioId: scenario.id,
          lang,
          studyStyle: studyStyle ?? 'standard',
          archetypeId: archetype.id,
          ...(preScores ? { preScores, preAvg } : {}),
          completedAt,
        });
      }
      setPhase('summary');
    }
  };

  const handleReplay = () => {
    stop();
    soundService.playPop();
    setPhase('playing');
    setTurnIndex(0);
    setMeters(scenario.initialMeters);
    setLastDeltas(null);
    setSelectedChoice(null);
    setHistory([]);
    setXpAwardedThisRun(false);
    setTimelineOpen(false);
    setPreRatings([null, null, null]);
    setPostRatings([null, null, null]);
    setPilotSaved(false);
    setPilotCompletedAt(null);
  };

  const handleSavePilotPost = () => {
    const { scores: postScores, avg: postAvg } = toScoreSummary(postRatings);
    if (!postScores || postAvg === undefined) return;
    soundService.playPop();
    const { scores: preScores, avg: preAvg } = toScoreSummary(preRatings);
    const delta =
      preAvg !== undefined ? Number((postAvg - preAvg).toFixed(2)) : undefined;
    const archetype = evaluateCitizenArchetype(meters, history, lang);
    setPilotSaved(true);
    onRecordPilotRun?.({
      scenarioId: scenario.id,
      lang,
      studyStyle: studyStyle ?? 'standard',
      archetypeId: archetype.id,
      ...(preScores ? { preScores, preAvg } : {}),
      postScores,
      postAvg,
      ...(delta !== undefined ? { delta } : {}),
      completedAt: pilotCompletedAt ?? new Date().toISOString(),
    });
  };

  const renderMeterBar = (id: CrisisMeterId, value: number) => {
    const meta = metersMeta.find((m) => m.id === id)!;
    const delta = lastDeltas?.[id];
    const isDanger = value <= 25;
    const isWarning = value > 25 && value <= 40;

    const barColor = isDanger
      ? 'bg-rose-500'
      : isWarning
      ? 'bg-amber-500'
      : id === 'safety'
      ? 'bg-sky-500'
      : id === 'rights'
      ? 'bg-emerald-500'
      : id === 'trust'
      ? 'bg-indigo-500'
      : 'bg-teal-500';

    return (
      <div
        key={id}
        className={`rounded-2xl border p-3 transition ${
          isDanger
            ? 'border-rose-300 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/40'
            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
        }`}
      >
        <div className="flex items-center justify-between gap-1 text-xs font-extrabold">
          <span className="flex items-center gap-1 truncate text-slate-800 dark:text-slate-100">
            <span>{meta.emoji}</span>
            <span>{meta.label}</span>
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            {delta !== undefined && delta !== 0 && (
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                  delta > 0
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                }`}
              >
                {formatDelta(delta)}
              </span>
            )}
            <span
              className={
                isDanger
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-700 dark:text-slate-200'
              }
            >
              {value}%
            </span>
          </div>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    );
  };

  if (phase === 'briefing') {
    const activeScenarioUnlocked = completedSet.has(scenario.id);
    return (
      <section className="mx-auto max-w-4xl space-y-5">
        {/* 10-Scenario Selector with Axis Filters, Thematic Units & Trophies */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <Layers className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>{ui.otherScenariosLabel}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
              <Trophy className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span>{ui.trophiesCountLabel(completedCount, scenarios.length)}</span>
            </span>
          </div>

          {/* Thematic Axis Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAxisFilter('ALL')}
              aria-pressed={axisFilter === 'ALL'}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                axisFilter === 'ALL'
                  ? 'bg-[#0f2b5c] text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {ui.allAxesFilter}
            </button>
            {CIVIC_AXES.map((axis) => {
              const active = axisFilter === axis.id;
              const axisShort =
                lang === 'en'
                  ? AXIS_LABELS_EN[axis.id]?.shortTitle ?? axis.shortTitle
                  : axis.shortTitle;
              const count = scenarios.filter((s) => s.axisId === axis.id).length;
              return (
                <button
                  key={axis.id}
                  type="button"
                  onClick={() => setAxisFilter(axis.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                    active
                      ? `bg-gradient-to-r ${axis.bgGradient} text-white shadow-sm`
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  <span>{axis.icon}</span>
                  <span>
                    {lang === 'en' ? `Axis ${axis.number}` : `Άξονας ${axis.number}`}: {axisShort} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {visibleScenarios.map((item) => {
              const idx = scenarios.findIndex((s) => s.id === item.id);
              const isSelected = item.id === scenario.id;
              const isCompleted = completedSet.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(item.id)}
                  aria-pressed={isSelected}
                  className={`flex w-full min-w-0 flex-col justify-between gap-2.5 overflow-hidden rounded-2xl border-2 p-3.5 text-left transition ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50/90 shadow-md ring-2 ring-sky-400/30 dark:border-sky-400 dark:bg-sky-950/60'
                      : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700'
                  }`}
                >
                  <div className="min-w-0 w-full space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                          isSelected
                            ? 'bg-[#0f2b5c] text-white dark:bg-sky-500 dark:text-slate-950'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {lang === 'en' ? `Scenario ${idx + 1}` : `Σενάριο ${idx + 1}`}
                      </span>
                      <span
                        className={`inline-flex max-w-full items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black ${
                          isCompleted
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                            : 'bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60'
                        }`}
                      >
                        <span>{isCompleted ? '🏆' : item.trophy.icon}</span>
                        <span className="truncate">{item.trophy.title}</span>
                        {isCompleted && <span>✓</span>}
                      </span>
                    </div>
                    <div className="text-sm font-black leading-snug text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <div className="flex min-w-0 items-center gap-1 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                      <BookOpen className="h-3.5 w-3.5 shrink-0" />
                      <span className="min-w-0 flex-1 truncate">{item.moduleLabel}</span>
                    </div>
                    <p className="text-[11px] font-semibold leading-snug text-slate-600 dark:text-slate-300">
                      {getSubtitleSnippet(item.subtitle)}
                    </p>
                  </div>
                  <div className="flex min-w-0 flex-wrap gap-1 pt-0.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-sky-400/25 bg-gradient-to-br from-[#0f2b5c] via-[#0c3559] to-[#07192f] p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-200">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? 'CRISIS SIMULATOR • 5 ROUNDS'
                  : 'ΠΡΟΣΟΜΟΙΩΤΗΣ ΚΡΙΣΗΣ • 5 ΓΥΡΟΙ'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => (speaking ? stop() : speak(`${scenario.title}. ${scenario.briefing}`))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/25"
            >
              {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span>{speaking ? ui.stopListenBtn : ui.listenBtn}</span>
            </button>
          </div>

          <h1 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">{scenario.title}</h1>
          <p className="mt-1 text-xs font-semibold text-sky-200 sm:text-sm">{scenario.subtitle}</p>

          {/* Curriculum Unit, Cultivated Skills & Achievement Trophy Banner */}
          <div className="mt-4 grid gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold text-amber-200">
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>{ui.thematicUnitLabel}:</span>
                <span className="text-white">
                  {scenario.axisLabel} — {scenario.moduleLabel}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-sky-200">
                  {ui.skillsCultivatedLabel}:
                </span>
                {scenario.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/20 bg-white/10 px-2 py-0.5 text-[11px] font-bold text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-amber-300/40 bg-amber-400/15 px-3 py-2">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${scenario.trophy.color} text-lg shadow`}
              >
                {scenario.trophy.icon}
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
                  {ui.trophyBadgeLabel}
                </div>
                <div className="text-xs font-black text-white">{scenario.trophy.title}</div>
                <div className="text-[10px] font-semibold text-sky-200">
                  {activeScenarioUnlocked ? `✓ ${ui.completedBadge}` : ui.trophyLockedStatus}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/15 bg-white/10 p-4 text-xs leading-relaxed text-slate-100 sm:text-sm">
            <div className="mb-1.5 flex items-center gap-1.5 font-extrabold text-amber-200">
              <Users className="h-4 w-4 shrink-0" />
              <span>
                {ui.briefingRoleLabel}: {scenario.roleTitle}
              </span>
            </div>
            <p>{scenario.briefing}</p>
          </div>

          <div className="mt-5 space-y-2">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-200">
              {ui.initialMetersTitle}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {metersMeta.map((m) => (
                <div key={m.id} className="rounded-2xl border border-white/15 bg-white/10 p-3">
                  <div className="text-sm font-extrabold text-white">
                    {m.emoji} {m.label}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-sky-100">{m.description}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3 text-sm font-black text-slate-950 shadow-lg transition hover:bg-amber-300"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{ui.startBtn}</span>
            </button>
            <span className="text-xs font-semibold text-sky-200">
              {lang === 'en'
                ? 'There are no "right" or "wrong" answers — only real civic consequences.'
                : 'Δεν υπάρχουν «σωστές» ή «λάθος» ερωτήσεις — μόνο πραγματικές συνέπειες.'}
            </span>
          </div>
        </div>

        {/* Optional Classroom Pilot Self-Check (Zero-PII) */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setPilotOpen((v) => !v)}
            aria-expanded={pilotOpen}
            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
          >
            <div className="flex items-start gap-2.5">
              <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {ui.pilotCardTitle}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                  {ui.pilotCardSubtitle}
                </div>
              </div>
            </div>
            {pilotOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
            )}
          </button>

          {pilotOpen && (
            <div className="space-y-3 border-t border-slate-200 px-4 py-4 dark:border-slate-800">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                <span>{ui.pilotScaleHint}</span>
                <span>{ui.pilotSkipNote}</span>
              </div>
              <div className="space-y-2.5">
                {pilotItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-800/60"
                  >
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {idx + 1}. {item.text}
                    </p>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((val) => {
                        const active = preRatings[idx] === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleSetPreRating(idx, val)}
                            className={`h-8 w-8 rounded-lg border text-xs font-black transition ${
                              active
                                ? 'border-sky-600 bg-[#0f2b5c] text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (phase === 'summary') {
    const archetype = evaluateCitizenArchetype(meters, history, lang);
    const unlockedCountNow = completedSet.has(scenario.id)
      ? completedCount
      : Math.min(scenarios.length, completedCount + 1);
    const preSummary = toScoreSummary(preRatings);
    const postSummary = toScoreSummary(postRatings);
    const postReady = postRatings.every((v) => v !== null);
    const savedDelta =
      preSummary.avg !== undefined && postSummary.avg !== undefined
        ? Number((postSummary.avg - preSummary.avg).toFixed(2))
        : undefined;
    const savedDeltaStr =
      savedDelta !== undefined
        ? `${savedDelta > 0 ? '+' : ''}${savedDelta.toFixed(1)}`
        : '';

    return (
      <section className="mx-auto max-w-4xl space-y-5">
        {/* Newspaper Front Page */}
        <article className="overflow-hidden rounded-3xl border-2 border-slate-800 bg-[#faf7ef] text-slate-900 shadow-2xl dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">
          {/* Masthead */}
          <div className="border-b-4 border-double border-slate-800 bg-slate-900 px-5 py-4 text-center text-white dark:border-slate-600">
            <div className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-300">
              <Newspaper className="h-3.5 w-3.5" />
              <span>
                {ui.newspaperMasthead} • {ui.newspaperIssue(scenario.turns.length)}
              </span>
            </div>
            <div className="mt-1 text-[11px] text-slate-300">
              {lang === 'en'
                ? `Special Report: "${scenario.title}"`
                : `Σχολικό Συμβούλιο • Ειδικό Αφιέρωμα: «${scenario.title}»`}
            </div>
          </div>

          <div className="space-y-5 p-5 sm:p-7">
            {/* Dynamic Archetype Pill + Headline */}
            <div className="space-y-2 border-b border-slate-300 pb-5 text-center dark:border-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f2b5c] px-3.5 py-1 text-xs font-black text-white dark:bg-sky-600">
                <span>{archetype.badgeEmoji}</span>
                <span>
                  {ui.yourArchetype}: {archetype.title}
                </span>
              </span>
              <h1 className="text-xl font-black leading-tight tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {archetype.newspaperHeadline}
              </h1>
              <p className="mx-auto max-w-2xl text-xs font-semibold leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                {archetype.newspaperSubheadline}
              </p>
            </div>

            {/* Trophy & Thematic Alignment Achievement Card */}
            <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-4 shadow-sm dark:border-amber-700/70 dark:from-amber-950/40 dark:via-slate-800/80 dark:to-sky-950/30">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${scenario.trophy.color} text-3xl text-white shadow-md`}
                  >
                    {scenario.trophy.icon}
                  </div>
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                      <Trophy className="h-3.5 w-3.5" />
                      <span>{ui.trophyUnlockedBanner}</span>
                    </div>
                    <div className="text-base font-black text-slate-900 sm:text-lg dark:text-white">
                      🏆 {scenario.trophy.title}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                      <BookOpen className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {ui.thematicUnitLabel}: {scenario.axisLabel} • {scenario.moduleLabel}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center self-start rounded-full bg-amber-200/80 px-3 py-1 text-xs font-black text-amber-950 sm:self-center dark:bg-amber-900/60 dark:text-amber-200">
                  {ui.trophyUnlockedProgress(unlockedCountNow, scenarios.length)}
                </span>
              </div>

              <div className="mt-3 border-t border-amber-200/70 pt-3 dark:border-amber-800/50">
                <div className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {ui.skillsCultivatedLabel}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {scenario.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Final Meters */}
            <div className="space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {ui.finalMetersTitle}
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {metersMeta.map((m) => renderMeterBar(m.id, meters[m.id]))}
              </div>
            </div>

            {/* Analysis + Takeaways */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/70">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                    {lang === 'en' ? 'Strategy Analysis' : 'Αποτίμηση Στρατηγικής'}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      speaking
                        ? stop()
                        : speak(`${archetype.newspaperHeadline}. ${archetype.analysis}`)
                    }
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 hover:underline dark:text-sky-400"
                  >
                    {speaking ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                    <span>{speaking ? ui.stopListenBtn : ui.listenBtn}</span>
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                  {archetype.analysis}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/70">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  {ui.keyTakeawaysTitle}
                </h2>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {archetype.takeaways.map((t, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Scale className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Post-Scenario Pilot Reflection (Zero-PII) */}
            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-800 dark:bg-sky-950/30">
              <div className="flex items-start gap-2.5">
                <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {ui.pilotPostTitle}
                    </h2>
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {ui.pilotScaleHint}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    {ui.pilotPostSubtitle}
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {pilotItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-sky-200/80 bg-white p-3 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-900/80"
                  >
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {idx + 1}. {item.text}
                    </p>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((val) => {
                        const active = postRatings[idx] === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleSetPostRating(idx, val)}
                            className={`h-8 w-8 rounded-lg border text-xs font-black transition ${
                              active
                                ? 'border-sky-600 bg-[#0f2b5c] text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={!postReady}
                  onClick={handleSavePilotPost}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                    postReady
                      ? 'bg-[#0f2b5c] text-white shadow hover:bg-sky-700 dark:bg-sky-600'
                      : 'cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-500'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{ui.pilotSaveBtn}</span>
                </button>

                {pilotSaved && postSummary.avg !== undefined && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-extrabold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>
                      {preSummary.avg !== undefined
                        ? ui.pilotSavedLabel(preSummary.avg, postSummary.avg, savedDeltaStr)
                        : lang === 'en'
                        ? `Saved anonymously • Post: ${postSummary.avg}/5`
                        : `Καταχωρήθηκε ανώνυμα • Μετά: ${postSummary.avg}/5`}
                    </span>
                  </span>
                )}
              </div>
            </div>

            {/* Expandable Decision Timeline */}
            <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/60">
              <button
                type="button"
                onClick={() => setTimelineOpen((v) => !v)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-extrabold text-slate-800 dark:text-slate-100"
              >
                <span>{ui.decisionLogTitle}</span>
                {timelineOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              {timelineOpen && (
                <div className="space-y-3 border-t border-slate-200 p-4 dark:border-slate-700">
                  {history.map((item) => {
                    const liveTurn = scenario.turns.find((t) => t.id === item.turnId);
                    const liveChoice = liveTurn?.choices.find((c) => c.id === item.choiceId);
                    return (
                      <div
                        key={item.turnId}
                        className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs dark:border-slate-700 dark:bg-slate-900/60"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-black text-[#0f2b5c] dark:bg-sky-950 dark:text-sky-300">
                            {ui.roundShort(item.roundNumber)}
                          </span>
                          <span className="font-extrabold text-[#0f2b5c] dark:text-sky-300">
                            {liveTurn?.title ?? item.turnTitle}
                          </span>
                        </div>
                        <div className="mt-1 font-bold text-slate-800 dark:text-slate-100">
                          {lang === 'en' ? 'Choice:' : 'Επιλογή:'}{' '}
                          {liveChoice?.label ?? item.choiceLabel}
                        </div>
                        <p className="mt-1 text-slate-600 dark:text-slate-300">
                          {liveChoice?.consequence ?? item.consequence}
                        </p>
                        <div className="mt-1.5 text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                          ⚖️ {liveChoice?.institutionalNote ?? item.institutionalNote}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Teacher 10-Min RFCDC Debrief Protocol */}
            <div className="rounded-2xl border border-amber-300 bg-amber-50/80 dark:border-amber-700 dark:bg-amber-950/30">
              <button
                type="button"
                onClick={() => setDebriefOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-extrabold text-amber-900 dark:text-amber-200"
              >
                <span className="flex flex-wrap items-center gap-2">
                  <BookOpen className="h-4 w-4 shrink-0" />
                  <span>{ui.debriefTitle}</span>
                  <span className="rounded-full bg-amber-200/80 px-2 py-0.5 text-[10px] font-black text-amber-900 dark:bg-amber-900/70 dark:text-amber-200">
                    {ui.rfcdcBadge}
                  </span>
                </span>
                {debriefOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              {debriefOpen && (
                <div className="space-y-2.5 border-t border-amber-200 p-4 dark:border-amber-800/60">
                  <p className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                    {ui.debriefSubtitle}
                  </p>
                  {scenario.debriefProtocol.map((d, i) => (
                    <div
                      key={d.id}
                      className="rounded-xl border border-amber-200/80 bg-white p-3 text-xs dark:border-amber-800/40 dark:bg-slate-900/80"
                    >
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                        {d.rfcdcCompetence}
                      </div>
                      <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
                        {i + 1}. {d.question}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-extrabold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{ui.xpBanner(SIM_XP_REWARD)}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0f2b5c] px-4 py-2.5 text-xs font-extrabold text-white shadow hover:bg-sky-700 dark:bg-sky-600"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{ui.tryAgainBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSwitchToBriefingPicker}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-4 py-2.5 text-xs font-extrabold text-[#0f2b5c] hover:bg-sky-100 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/70"
                >
                  <Layers className="h-4 w-4" />
                  <span>{ui.otherScenariosLabel}</span>
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('modules')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Award className="h-4 w-4" />
                    <span>{ui.backToModulesBtn}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl space-y-4">
      {/* Sticky Live Meter HUD */}
      <div className="sticky top-[72px] z-20 rounded-3xl border border-slate-200/90 bg-white/95 p-3.5 shadow-md backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#0f2b5c] dark:text-sky-300">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>{scenario.title}</span>
          </div>
          <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-black text-[#0f2b5c] dark:bg-sky-950 dark:text-sky-300">
            {ui.roundOf(turnIndex + 1, scenario.turns.length)}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {metersMeta.map((m) => renderMeterBar(m.id, meters[m.id]))}
        </div>
      </div>

      {/* Live Crisis Alerts */}
      {activeAlerts.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 px-1 text-[11px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>{ui.crisisAlertBanner}</span>
          </div>
          {activeAlerts.map((alert) => (
            <div
              key={alert.meterId}
              className="flex items-start gap-2.5 rounded-2xl border-2 border-rose-400 bg-rose-50 p-3.5 text-xs text-rose-900 shadow-sm dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-100"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <div>
                <div className="font-black">{alert.title}</div>
                <p className="mt-0.5 leading-relaxed">{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Current Turn Card */}
      {currentTurn && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-black text-slate-900 sm:text-xl dark:text-white">
              {currentTurn.title}
            </h2>
            <button
              type="button"
              onClick={() =>
                speaking ? stop() : speak(`${currentTurn.title}. ${currentTurn.situation}`)
              }
              className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
            >
              {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span>{speaking ? ui.stopListenBtn : ui.listenBtn}</span>
            </button>
          </div>

          <p className="mt-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100">
            {currentTurn.situation}
          </p>

          <div className="mt-4 space-y-3">
            {currentTurn.choices.map((choice, idx) => {
              const isChosen = selectedChoice?.id === choice.id;
              const isDimmed = selectedChoice !== null && !isChosen;

              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={selectedChoice !== null}
                  onClick={() => handlePickChoice(choice)}
                  className={`w-full rounded-2xl border-2 p-4 text-left transition ${
                    isChosen
                      ? 'border-sky-500 bg-sky-50/90 shadow-sm dark:border-sky-400 dark:bg-sky-950/50'
                      : isDimmed
                      ? 'border-slate-200 bg-slate-50/40 opacity-50 dark:border-slate-800 dark:bg-slate-900/40'
                      : 'border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-500 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0f2b5c] text-xs font-black text-white dark:bg-sky-600">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {choice.label}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        {choice.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Consequence Reveal Panel */}
          {selectedChoice && (
            <div className="mt-5 space-y-3 rounded-2xl border-2 border-sky-300 bg-sky-50/70 p-4 dark:border-sky-700 dark:bg-sky-950/40">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#0f2b5c] dark:text-sky-300">
                  {ui.decisionEffectsTitle}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {metersMeta.map((m) => {
                    const d = selectedChoice.effects[m.id] ?? 0;
                    if (d === 0) return null;
                    return (
                      <span
                        key={m.id}
                        className={`rounded-lg px-2 py-0.5 text-[11px] font-black ${
                          d > 0
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                        }`}
                      >
                        {m.emoji} {m.label} {formatDelta(d)}
                      </span>
                    );
                  })}
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-800 sm:text-sm dark:text-slate-100">
                {selectedChoice.consequence}
              </p>

              <div className="rounded-xl border border-sky-200 bg-white/90 p-3 text-xs text-slate-700 dark:border-sky-800 dark:bg-slate-900/80 dark:text-slate-200">
                <strong className="text-[#0f2b5c] dark:text-sky-300">
                  ⚖️ {ui.institutionalCompass}:
                </strong>{' '}
                {selectedChoice.institutionalNote}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={handleNextTurn}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0f2b5c] px-5 py-2.5 text-xs font-extrabold text-white shadow hover:bg-sky-700 dark:bg-sky-600"
                >
                  <span>
                    {turnIndex + 1 < scenario.turns.length
                      ? `${ui.nextRoundBtn} (${turnIndex + 2}/${scenario.turns.length})`
                      : ui.viewOutcomeBtn}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
