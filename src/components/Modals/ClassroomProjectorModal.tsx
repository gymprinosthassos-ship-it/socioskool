import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Flame,
  Gavel,
  Pause,
  Play,
  Presentation,
  RotateCcw,
  Scale,
  Shield,
  Sparkles,
  Trophy,
  Users,
  Vote,
  X,
  Zap,
} from 'lucide-react';
import type { AppLanguage, QuizQuestion, StudyStyle } from '../../types';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { PROJECTOR_QUIZ_EN, getProjectorDilemmas } from '../../data/classroomProjectorData';
import { normalizeLang } from '../../services/i18n';
import { CIVIC_MODULES } from '../../data/modules';
import { MODULE_FINAL_EXERCISES } from '../../data/modules/moduleExercises';
import { shuffleArray, shuffleQuizOptions } from '../../utils/shuffle';

interface ClassroomProjectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  studyStyle?: StudyStyle;
  language?: AppLanguage;
  focusModuleIds?: string[];
}

type ProjectorTab = 'dilemma' | 'quiz-race';
type VoteTuple = [number, number, number];

interface TeamState {
  id: string;
  nameEl: string;
  nameEn: string;
  colorClass: string;
  badgeClass: string;
  score: number;
  shieldUsed: boolean;
  doubleUsed: boolean;
  vetoUsed: boolean;
}

interface TurnFeedback {
  kind: 'veto' | 'correct' | 'shield' | 'wrong';
  teamId: string;
  pointsDelta?: number;
  doubled?: boolean;
}

interface ShuffledQuizItem extends QuizQuestion {
  unitNumber: number;
  moduleTitle: string;
}

const TEAM_TEMPLATES: Omit<TeamState, 'score' | 'shieldUsed' | 'doubleUsed' | 'vetoUsed'>[] = [
  {
    id: 'team-a',
    nameEl: 'Ομάδα Α',
    nameEn: 'Team A',
    colorClass: 'border-sky-400/60 bg-sky-950/60',
    badgeClass: 'bg-sky-500 text-slate-950',
  },
  {
    id: 'team-b',
    nameEl: 'Ομάδα Β',
    nameEn: 'Team B',
    colorClass: 'border-amber-400/60 bg-amber-950/50',
    badgeClass: 'bg-amber-400 text-slate-950',
  },
  {
    id: 'team-c',
    nameEl: 'Ομάδα Γ',
    nameEn: 'Team C',
    colorClass: 'border-emerald-400/60 bg-emerald-950/50',
    badgeClass: 'bg-emerald-400 text-slate-950',
  },
  {
    id: 'team-d',
    nameEl: 'Ομάδα Δ',
    nameEn: 'Team D',
    colorClass: 'border-rose-400/60 bg-rose-950/50',
    badgeClass: 'bg-rose-400 text-slate-950',
  },
];

function getTeamName(team: Pick<TeamState, 'nameEl' | 'nameEn'>, lang: AppLanguage): string {
  return lang === 'en' ? team.nameEn : team.nameEl;
}

function createTeams(count: number): TeamState[] {
  return TEAM_TEMPLATES.slice(0, count).map((t) => ({
    ...t,
    score: 0,
    shieldUsed: false,
    doubleUsed: false,
    vetoUsed: false,
  }));
}

function buildShuffledQuestionDeck(
  lang: AppLanguage,
  focusModuleIds?: string[]
): ShuffledQuizItem[] {
  if (lang === 'en') {
    return shuffleArray(PROJECTOR_QUIZ_EN).map((q) => {
      const shuffled = shuffleQuizOptions(q.options, q.correctIndex);
      return {
        id: q.id,
        question: q.question,
        options: shuffled.options,
        correctIndex: shuffled.correctIndex,
        explanation: q.explanation,
        unitNumber: 0,
        moduleTitle: q.topicLabel,
      };
    });
  }

  const seenQuestions = new Set<string>();
  const rawPool: ShuffledQuizItem[] = [];
  const focusSet =
    focusModuleIds && focusModuleIds.length > 0 ? new Set(focusModuleIds) : null;
  const sourceModules = focusSet
    ? CIVIC_MODULES.filter((m) => focusSet.has(m.id))
    : CIVIC_MODULES;
  const effectiveModules = sourceModules.length > 0 ? sourceModules : CIVIC_MODULES;

  for (const mod of effectiveModules) {
    for (const q of mod.quiz) {
      const key = q.question.trim().toLowerCase();
      if (!seenQuestions.has(key)) {
        seenQuestions.add(key);
        rawPool.push({ ...q, unitNumber: mod.unitNumber, moduleTitle: mod.title });
      }
    }
    const finalEx = MODULE_FINAL_EXERCISES[mod.id];
    if (finalEx) {
      for (const q of finalEx.quiz) {
        const key = q.question.trim().toLowerCase();
        if (!seenQuestions.has(key)) {
          seenQuestions.add(key);
          rawPool.push({ ...q, unitNumber: mod.unitNumber, moduleTitle: mod.title });
        }
      }
    }
  }

  return shuffleArray(rawPool).map((item) => {
    const shuffled = shuffleQuizOptions(item.options, item.correctIndex);
    return {
      ...item,
      options: shuffled.options,
      correctIndex: shuffled.correctIndex,
    };
  });
}

function formatSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function computePercents(votes: VoteTuple): [number, number, number] {
  const total = votes[0] + votes[1] + votes[2];
  if (total === 0) return [0, 0, 0];
  return [
    Math.round((votes[0] / total) * 100),
    Math.round((votes[1] / total) * 100),
    Math.round((votes[2] / total) * 100),
  ];
}

export function ClassroomProjectorModal({
  isOpen,
  onClose,
  studyStyle = 'standard',
  language = 'el',
  focusModuleIds,
}: ClassroomProjectorModalProps) {
  const lang = normalizeLang(language);
  const isEn = lang === 'en';
  const isCalm = studyStyle === 'calm';
  const dilemmas = useMemo(() => getProjectorDilemmas(lang), [lang]);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, isOpen, onClose);

  const [activeFocusIds, setActiveFocusIds] = useState<string[] | undefined>(focusModuleIds);
  const [activeTab, setActiveTab] = useState<ProjectorTab>(
    focusModuleIds && focusModuleIds.length > 0 ? 'quiz-race' : 'dilemma'
  );

  // --- Tab 1: Dilemma & Plot Twist state ---
  const [selectedDilemmaId, setSelectedDilemmaId] = useState(() => getProjectorDilemmas('el')[0].id);
  const [round1Votes, setRound1Votes] = useState<VoteTuple>([0, 0, 0]);
  const [round2Votes, setRound2Votes] = useState<VoteTuple>([0, 0, 0]);
  const [twistRevealed, setTwistRevealed] = useState(false);
  const [round1Snapshot, setRound1Snapshot] = useState<VoteTuple | null>(null);
  const [showCalmTimer, setShowCalmTimer] = useState(false);

  // Discussion timer (Tab 1)
  const [discussionDuration, setDiscussionDuration] = useState<number>(180);
  const [discussionRemaining, setDiscussionRemaining] = useState<number>(180);
  const [discussionRunning, setDiscussionRunning] = useState(false);

  // --- Tab 2: Team Quiz Race state ---
  const [teamCount, setTeamCount] = useState<number>(2);
  const [teams, setTeams] = useState<TeamState[]>(() => createTeams(2));
  const [activeTeamIndex, setActiveTeamIndex] = useState<number>(0);
  const [deck, setDeck] = useState<ShuffledQuizItem[]>(() =>
    buildShuffledQuestionDeck(lang, focusModuleIds)
  );
  const [questionIdx, setQuestionIdx] = useState<number>(0);
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState<number | null>(null);
  const [activeShield, setActiveShield] = useState<boolean>(false);
  const [activeDouble, setActiveDouble] = useState<boolean>(false);
  const [raceTimerEnabled, setRaceTimerEnabled] = useState<boolean>(!isCalm);
  const [raceSecondsLeft, setRaceSecondsLeft] = useState<number>(20);
  const [lastTurnFeedback, setLastTurnFeedback] = useState<TurnFeedback | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setActiveFocusIds(focusModuleIds);
    if (focusModuleIds && focusModuleIds.length > 0) {
      setActiveTab('quiz-race');
    }
  }, [isOpen, focusModuleIds]);

  useEffect(() => {
    setDeck(buildShuffledQuestionDeck(lang, activeFocusIds));
    setQuestionIdx(0);
    setSelectedAnswerIdx(null);
    setActiveShield(false);
    setActiveDouble(false);
    setRaceSecondsLeft(20);
    setLastTurnFeedback(null);
  }, [lang, activeFocusIds]);

  const selectedDilemma = useMemo(
    () => dilemmas.find((d) => d.id === selectedDilemmaId) ?? dilemmas[0],
    [dilemmas, selectedDilemmaId]
  );

  useEffect(() => {
    setRaceTimerEnabled(!isCalm);
  }, [isCalm]);

  const adjustVote = useCallback(
    (optionIndex: 0 | 1 | 2, delta: 1 | -1) => {
      if (twistRevealed) {
        setRound2Votes((prev) => {
          const next: VoteTuple = [...prev];
          next[optionIndex] = Math.max(0, next[optionIndex] + delta);
          return next;
        });
      } else {
        setRound1Votes((prev) => {
          const next: VoteTuple = [...prev];
          next[optionIndex] = Math.max(0, next[optionIndex] + delta);
          return next;
        });
      }
    },
    [twistRevealed]
  );

  // Keyboard 1 / 2 / 3 shortcuts for quick projector voting when not typing
  useEffect(() => {
    if (!isOpen || activeTab !== 'dilemma') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === '1') adjustVote(0, 1);
      if (e.key === '2') adjustVote(1, 1);
      if (e.key === '3') adjustVote(2, 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeTab, adjustVote]);

  // Discussion timer interval
  useEffect(() => {
    if (!isOpen || !discussionRunning) return;
    const id = window.setInterval(() => {
      setDiscussionRemaining((prev) => {
        if (prev <= 1) {
          setDiscussionRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isOpen, discussionRunning]);

  // Race 20s timer interval
  useEffect(() => {
    if (
      !isOpen ||
      activeTab !== 'quiz-race' ||
      isCalm ||
      !raceTimerEnabled ||
      selectedAnswerIdx !== null
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setRaceSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isOpen, activeTab, isCalm, raceTimerEnabled, selectedAnswerIdx]);

  const handleSelectDilemma = (id: string) => {
    setSelectedDilemmaId(id);
    setRound1Votes([0, 0, 0]);
    setRound2Votes([0, 0, 0]);
    setTwistRevealed(false);
    setRound1Snapshot(null);
    setDiscussionRunning(false);
    setDiscussionRemaining(discussionDuration);
  };

  const handleRevealTwist = () => {
    setRound1Snapshot([...round1Votes]);
    setRound2Votes([0, 0, 0]);
    setTwistRevealed(true);
  };

  const handleResetVotes = () => {
    setRound1Votes([0, 0, 0]);
    setRound2Votes([0, 0, 0]);
    setTwistRevealed(false);
    setRound1Snapshot(null);
  };

  const handleSetDiscussionMinutes = (minutes: number) => {
    const secs = minutes * 60;
    setDiscussionDuration(secs);
    setDiscussionRemaining(secs);
    setDiscussionRunning(false);
  };

  // --- Team Quiz Race Handlers ---
  const currentQuestion = deck[questionIdx % deck.length];
  const currentTeam = teams[activeTeamIndex] ?? teams[0];

  const handleChangeTeamCount = (count: number) => {
    setTeamCount(count);
    setTeams(createTeams(count));
    setActiveTeamIndex(0);
    setSelectedAnswerIdx(null);
    setActiveShield(false);
    setActiveDouble(false);
    setRaceSecondsLeft(20);
    setLastTurnFeedback(null);
  };

  const handleResetRace = () => {
    setTeams(createTeams(teamCount));
    setDeck(buildShuffledQuestionDeck(lang, activeFocusIds));
    setQuestionIdx(0);
    setActiveTeamIndex(0);
    setSelectedAnswerIdx(null);
    setActiveShield(false);
    setActiveDouble(false);
    setRaceSecondsLeft(20);
    setLastTurnFeedback(null);
  };

  const handleUseShield = () => {
    if (!currentTeam || currentTeam.shieldUsed || selectedAnswerIdx !== null) return;
    setTeams((prev) =>
      prev.map((t, idx) => (idx === activeTeamIndex ? { ...t, shieldUsed: true } : t))
    );
    setActiveShield(true);
  };

  const handleUseDouble = () => {
    if (!currentTeam || currentTeam.doubleUsed || selectedAnswerIdx !== null) return;
    setTeams((prev) =>
      prev.map((t, idx) => (idx === activeTeamIndex ? { ...t, doubleUsed: true } : t))
    );
    setActiveDouble(true);
  };

  const handleUseVeto = () => {
    if (!currentTeam || currentTeam.vetoUsed || selectedAnswerIdx !== null) return;
    setTeams((prev) =>
      prev.map((t, idx) => (idx === activeTeamIndex ? { ...t, vetoUsed: true } : t))
    );
    setQuestionIdx((prev) => (prev + 1) % deck.length);
    setRaceSecondsLeft(20);
    setLastTurnFeedback({ kind: 'veto', teamId: currentTeam.id });
  };

  const handleSelectQuizOption = (optionIdx: number) => {
    if (selectedAnswerIdx !== null || !currentQuestion || !currentTeam) return;
    setSelectedAnswerIdx(optionIdx);

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    const pointsDelta = isCorrect ? (activeDouble ? 20 : 10) : activeShield ? 0 : -5;

    setTeams((prev) =>
      prev.map((t, idx) =>
        idx === activeTeamIndex ? { ...t, score: Math.max(0, t.score + pointsDelta) } : t
      )
    );

    if (isCorrect) {
      setLastTurnFeedback({
        kind: 'correct',
        teamId: currentTeam.id,
        pointsDelta,
        doubled: activeDouble,
      });
    } else if (activeShield) {
      setLastTurnFeedback({ kind: 'shield', teamId: currentTeam.id });
    } else {
      setLastTurnFeedback({
        kind: 'wrong',
        teamId: currentTeam.id,
        pointsDelta,
      });
    }
  };

  const handleNextTurn = () => {
    setSelectedAnswerIdx(null);
    setActiveShield(false);
    setActiveDouble(false);
    setRaceSecondsLeft(20);
    setLastTurnFeedback(null);
    setActiveTeamIndex((prev) => (prev + 1) % teams.length);
    setQuestionIdx((prev) => (prev + 1) % deck.length);
  };

  if (!isOpen) return null;

  const lockedRound1 = round1Snapshot ?? round1Votes;
  const round1Percents = computePercents(lockedRound1);
  const round2Percents = computePercents(round2Votes);
  const round1Total = lockedRound1[0] + lockedRound1[1] + lockedRound1[2];
  const round2Total = round2Votes[0] + round2Votes[1] + round2Votes[2];

  const showDiscussionTimer = !isCalm || showCalmTimer;

  const feedbackText = useMemo(() => {
    if (!lastTurnFeedback) return null;
    const team = teams.find((t) => t.id === lastTurnFeedback.teamId) ?? currentTeam;
    const teamName = team ? getTeamName(team, lang) : '';
    switch (lastTurnFeedback.kind) {
      case 'veto':
        return isEn
          ? `⚖️ ${teamName} used Constitutional Veto — new question drawn!`
          : `⚖️ ${teamName} χρησιμοποίησε Συνταγματικό Βέτο — νέα ερώτηση!`;
      case 'correct':
        return isEn
          ? `✅ Correct! ${teamName} earns +${lastTurnFeedback.pointsDelta ?? 10} pts${
              lastTurnFeedback.doubled ? ' (⚡ Double Points!)' : ''
            }.`
          : `✅ Σωστά! ${teamName} κερδίζει +${lastTurnFeedback.pointsDelta ?? 10} πόντους${
              lastTurnFeedback.doubled ? ' (⚡ Διπλοί Πόντοι!)' : ''
            }.`;
      case 'shield':
        return isEn
          ? `🛡️ Incorrect answer, but Shield protected ${teamName} (0 penalty).`
          : `🛡️ Λάθος απάντηση, αλλά η Ασπίδα προστάτευσε την ${teamName} (0 ποινή).`;
      case 'wrong':
        return isEn
          ? `❌ Incorrect — ${teamName} (${lastTurnFeedback.pointsDelta ?? -5} pts).`
          : `❌ Λάθος απάντηση — ${teamName} (${lastTurnFeedback.pointsDelta ?? -5} πόντοι).`;
    }
  }, [lastTurnFeedback, teams, currentTeam, lang, isEn]);

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-slate-950 text-white outline-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="classroom-projector-title"
    >
      {/* Top Projector Bar */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/95 px-4 py-3 backdrop-blur sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500 text-slate-950 shadow-lg">
            <Presentation className="h-6 w-6" />
          </div>
          <div>
            <h2 id="classroom-projector-title" className="text-lg font-black tracking-tight sm:text-xl">
              {isEn ? 'Classroom Projector Mode' : 'Λειτουργία Προβολέα Τάξης'}
            </h2>
            <p className="text-xs font-medium text-slate-300">
              {isEn
                ? 'SocioSkool • Interactive Whiteboard & Plenary Activities'
                : 'SocioSkool • Δραστηριότητες Διαδραστικού Πίνακα & Ολομέλειας'}
            </p>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('dilemma')}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold transition ${
              activeTab === 'dilemma'
                ? 'bg-sky-500 text-slate-950 shadow-lg'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Vote className="h-4 w-4" />
            <span>{isEn ? 'Vote + Plot Twist' : 'Ψηφοφορία + Ανατροπή (Plot Twist)'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('quiz-race')}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold transition ${
              activeTab === 'quiz-race'
                ? 'bg-amber-400 text-slate-950 shadow-lg'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Trophy className="h-4 w-4" />
            <span>{isEn ? 'Team Squad Showdown' : 'Αγώνας Ομάδων Τάξης'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close classroom projector' : 'Κλείσιμο προβολέα τάξης'}
            className="ml-2 inline-flex items-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-sm font-bold text-slate-200 hover:bg-rose-600 hover:text-white"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">{isEn ? 'Close' : 'Κλείσιμο'}</span>
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
        {activeTab === 'dilemma' ? (
          <div className="space-y-6">
            {/* 6 Dilemma Selector */}
            <div className="flex flex-wrap gap-2">
              {dilemmas.map((d, index) => {
                const selected = d.id === selectedDilemma.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleSelectDilemma(d.id)}
                    className={`rounded-2xl border px-3.5 py-2 text-left text-xs font-extrabold transition sm:text-sm ${
                      selected
                        ? 'border-sky-400 bg-sky-500 text-slate-950 shadow-md'
                        : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white'
                    }`}
                  >
                    {index + 1}. {d.title}
                  </button>
                );
              })}
            </div>

            {/* Dilemma Hero Card */}
            <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 px-3.5 py-1 text-xs font-extrabold text-sky-300 sm:text-sm">
                  <Sparkles className="h-4 w-4" />
                  {selectedDilemma.axisLabel}
                </span>

                {/* Discussion Timer */}
                <div className="flex flex-wrap items-center gap-2">
                  {isCalm && !showCalmTimer ? (
                    <button
                      type="button"
                      onClick={() => setShowCalmTimer(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-300 hover:text-white"
                    >
                      <Clock className="h-3.5 w-3.5" />
                      <span>{isEn ? 'Optional timer' : 'Προαιρετικό χρονόμετρο'}</span>
                    </button>
                  ) : (
                    showDiscussionTimer && (
                      <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-950 px-3 py-1.5">
                        <Clock className="h-4 w-4 text-sky-400" />
                        <span className="font-mono text-lg font-black text-white">
                          {formatSeconds(discussionRemaining)}
                        </span>
                        {[3, 5, 10].map((mins) => (
                          <button
                            key={mins}
                            type="button"
                            onClick={() => handleSetDiscussionMinutes(mins)}
                            className={`rounded-lg px-2 py-1 text-xs font-bold ${
                              discussionDuration === mins * 60
                                ? 'bg-sky-500 text-slate-950'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            {mins}&apos;
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setDiscussionRunning((r) => !r)}
                          aria-label={
                            discussionRunning
                              ? isEn
                                ? 'Pause timer'
                                : 'Παύση χρονομέτρου'
                              : isEn
                                ? 'Start timer'
                                : 'Έναρξη χρονομέτρου'
                          }
                          className="rounded-lg bg-emerald-500 p-1.5 text-slate-950 hover:bg-emerald-400"
                        >
                          {discussionRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDiscussionRunning(false);
                            setDiscussionRemaining(discussionDuration);
                          }}
                          aria-label={isEn ? 'Reset timer' : 'Επαναφορά χρονομέτρου'}
                          className="rounded-lg bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )
                  )}
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-black leading-tight text-white sm:text-4xl">
                {selectedDilemma.title}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-slate-200 sm:text-xl">
                {selectedDilemma.scenario}
              </p>

              {/* Plot Twist Reveal Banner */}
              {twistRevealed && (
                <div className="mt-6 rounded-3xl border-2 border-amber-400 bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-rose-500/20 p-5 shadow-lg sm:p-6">
                  <div className="flex items-center gap-2 text-amber-300">
                    <Zap className="h-6 w-6 shrink-0" />
                    <span className="text-sm font-black uppercase tracking-wider sm:text-base">
                      {isEn ? 'Plot Twist' : 'Ανατροπή (Plot Twist)'}: {selectedDilemma.plotTwistTitle}
                    </span>
                  </div>
                  <p className="mt-2 text-lg font-bold leading-relaxed text-white sm:text-xl">
                    {selectedDilemma.plotTwistText}
                  </p>
                </div>
              )}

              {/* Voting Round Header */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                <div>
                  <span className="text-base font-black text-sky-300 sm:text-lg">
                    {twistRevealed
                      ? isEn
                        ? 'Round 2: Re-Vote After the Plot Twist'
                        : 'Γύρος 2: Νέα Ψήφος μετά την Ανατροπή'
                      : isEn
                        ? 'Round 1: Initial Class Vote'
                        : 'Γύρος 1: Αρχική Ψήφος Τάξης'}
                  </span>
                  <span className="ml-3 text-sm font-semibold text-slate-400">
                    {isEn
                      ? `(Total votes: ${twistRevealed ? round2Total : round1Total} • Keys 1, 2, 3)`
                      : `(Σύνολο ψήφων: ${twistRevealed ? round2Total : round1Total} • Πλήκτρα 1, 2, 3)`}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!twistRevealed && (
                    <button
                      type="button"
                      onClick={handleRevealTwist}
                      className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-sm font-black text-slate-950 shadow-lg hover:bg-amber-300 sm:text-base"
                    >
                      <Zap className="h-5 w-5" />
                      <span>{isEn ? '⚡ Reveal Plot Twist!' : '⚡ Αποκάλυψη Ανατροπής (Plot Twist!)'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleResetVotes}
                    className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-xs font-bold text-slate-300 hover:bg-slate-700 sm:text-sm"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>{isEn ? 'Reset Votes' : 'Μηδενισμός Ψήφων'}</span>
                  </button>
                </div>
              </div>

              {/* 3 Options with +1/-1 buttons and animated bars */}
              <div className="mt-4 space-y-4">
                {selectedDilemma.options.map((optText, idx) => {
                  const optionIdx = idx as 0 | 1 | 2;
                  const activeVotes = twistRevealed ? round2Votes[optionIdx] : round1Votes[optionIdx];
                  const activePct = twistRevealed
                    ? round2Percents[optionIdx]
                    : round1Percents[optionIdx];
                  const r1Pct = round1Percents[optionIdx];
                  const shift = round2Percents[optionIdx] - r1Pct;

                  return (
                    <div
                      key={optText}
                      className="rounded-2xl border border-slate-700 bg-slate-950/90 p-4 sm:p-5"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-base font-black text-slate-950">
                            {idx + 1}
                          </span>
                          <div>
                            <div className="text-lg font-extrabold text-white sm:text-xl">
                              {optText}
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-3 text-sm font-bold text-slate-300">
                              <span className="text-sky-300">
                                {activeVotes} {isEn ? 'votes' : 'ψήφοι'} ({activePct}%)
                              </span>
                              {twistRevealed && (
                                <>
                                  <span className="text-slate-500">•</span>
                                  <span className="text-slate-400">
                                    {isEn ? 'Round 1' : 'Γύρος 1'}: {lockedRound1[optionIdx]} ({r1Pct}%)
                                  </span>
                                  <span
                                    className={`rounded-full px-2.5 py-0.5 text-xs font-black ${
                                      shift > 0
                                        ? 'bg-emerald-500/20 text-emerald-300'
                                        : shift < 0
                                          ? 'bg-rose-500/20 text-rose-300'
                                          : 'bg-slate-800 text-slate-300'
                                    }`}
                                  >
                                    {isEn ? 'Opinion Shift' : 'Μετατόπιση Γνώμης'}:{' '}
                                    {shift > 0 ? `+${shift}%` : `${shift}%`}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => adjustVote(optionIdx, -1)}
                            aria-label={
                              isEn
                                ? `Remove vote from option ${idx + 1}`
                                : `Αφαίρεση ψήφου από επιλογή ${idx + 1}`
                            }
                            className="h-12 w-14 rounded-xl border border-slate-700 bg-slate-800 text-xl font-black text-slate-200 hover:bg-slate-700"
                          >
                            -1
                          </button>
                          <button
                            type="button"
                            onClick={() => adjustVote(optionIdx, 1)}
                            aria-label={
                              isEn
                                ? `Add vote to option ${idx + 1}`
                                : `Προσθήκη ψήφου στην επιλογή ${idx + 1}`
                            }
                            className="h-12 w-20 rounded-xl bg-sky-500 text-xl font-black text-slate-950 shadow-md hover:bg-sky-400"
                          >
                            +1
                          </button>
                        </div>
                      </div>

                      {/* Animated Percentage Bar */}
                      <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            twistRevealed ? 'bg-amber-400' : 'bg-sky-500'
                          }`}
                          style={{ width: `${activePct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Constitutional Reference & Debrief Prompt */}
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-indigo-400/40 bg-indigo-950/40 p-4">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-300">
                    <Scale className="h-4 w-4" />
                    <span>
                      {isEn
                        ? 'Constitutional & Institutional Compass'
                        : 'Συνταγματική & Θεσμική Πυξίδα'}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-100 sm:text-base">
                    {selectedDilemma.constitutionOrRightsRef}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-400/40 bg-emerald-950/40 p-4">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-300">
                    <Flame className="h-4 w-4" />
                    <span>
                      {isEn ? 'Class Reflection Prompt' : 'Ερώτημα Αναστοχασμού για την Τάξη'}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-100 sm:text-base">
                    {selectedDilemma.debriefPrompt}
                  </p>
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* TAB 2: Team Quiz Race */
          <div className="space-y-6">
            {activeFocusIds && activeFocusIds.length > 0 && !isEn && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-400/50 bg-amber-950/50 px-4 py-2.5 text-xs text-amber-100">
                <span className="font-bold">
                  🎯 Στοχευμένη Επανάληψη από Σαρωτή: {activeFocusIds.join(', ')}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveFocusIds(undefined)}
                  className="rounded-lg border border-amber-300/40 bg-amber-400/20 px-2.5 py-1 text-[11px] font-extrabold text-amber-100 hover:bg-amber-400/30"
                >
                  Επαναφορά σε Όλη την Ύλη
                </button>
              </div>
            )}
            {/* Race Controls & Scoreboard */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-800 bg-slate-900 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-200">
                  <Users className="h-4 w-4 text-amber-400" />
                  {isEn ? 'Number of Teams:' : 'Αριθμός Ομάδων:'}
                </span>
                {[2, 3, 4].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => handleChangeTeamCount(count)}
                    className={`rounded-xl px-3.5 py-1.5 text-sm font-black ${
                      teamCount === count
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {count}
                  </button>
                ))}
                {isEn && (
                  <span className="ml-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                    International Civics Quiz Bank (EN)
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!isCalm && (
                  <button
                    type="button"
                    onClick={() => setRaceTimerEnabled((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                      raceTimerEnabled
                        ? 'border-sky-400/50 bg-sky-500/20 text-sky-300'
                        : 'border-slate-700 bg-slate-800 text-slate-400'
                    }`}
                  >
                    <Clock className="h-4 w-4" />
                    <span>
                      {isEn
                        ? `20s Timer: ${raceTimerEnabled ? 'ON' : 'OFF'}`
                        : `Χρονόμετρο 20s: ${raceTimerEnabled ? 'Ενεργό' : 'Κλειστό'}`}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleResetRace}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-slate-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{isEn ? 'New Match' : 'Νέος Αγώνας'}</span>
                </button>
              </div>
            </div>

            {/* Big Team Scoreboard */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {teams.map((team, idx) => {
                const isTurn = idx === activeTeamIndex;
                return (
                  <div
                    key={team.id}
                    className={`rounded-3xl border-2 p-4 transition ${
                      isTurn
                        ? `${team.colorClass} ring-2 ring-white/70 shadow-xl`
                        : 'border-slate-800 bg-slate-900/70 opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`rounded-xl px-3 py-1 text-xs font-black ${team.badgeClass}`}>
                        {getTeamName(team, lang)}
                      </span>
                      {isTurn && (
                        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                          {isEn ? 'Your Turn!' : 'Σειρά της!'}
                        </span>
                      )}
                    </div>

                    <div className="mt-3 text-4xl font-black text-white">
                      {team.score} {isEn ? 'pts' : 'π.'}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold">
                      <span
                        className={`rounded-lg px-2 py-0.5 ${
                          team.shieldUsed ? 'bg-slate-800 text-slate-500 line-through' : 'bg-slate-800 text-sky-300'
                        }`}
                      >
                        {isEn ? '🛡️ Shield' : '🛡️ Ασπίδα'}
                      </span>
                      <span
                        className={`rounded-lg px-2 py-0.5 ${
                          team.doubleUsed ? 'bg-slate-800 text-slate-500 line-through' : 'bg-slate-800 text-amber-300'
                        }`}
                      >
                        ⚡ ×2
                      </span>
                      <span
                        className={`rounded-lg px-2 py-0.5 ${
                          team.vetoUsed ? 'bg-slate-800 text-slate-500 line-through' : 'bg-slate-800 text-emerald-300'
                        }`}
                      >
                        {isEn ? '⚖️ Veto' : '⚖️ Βέτο'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Question Card + Tactic Cards */}
            {currentQuestion && currentTeam && (
              <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-slate-800 px-3.5 py-1 text-xs font-bold text-sky-300 sm:text-sm">
                    {currentQuestion.unitNumber > 0
                      ? isEn
                        ? `Unit ${currentQuestion.unitNumber}: ${currentQuestion.moduleTitle} • Question #${questionIdx + 1}`
                        : `Ενότητα ${currentQuestion.unitNumber}: ${currentQuestion.moduleTitle} • Ερώτηση #${questionIdx + 1}`
                      : `${currentQuestion.moduleTitle} • ${isEn ? 'Question' : 'Ερώτηση'} #${questionIdx + 1}`}
                  </span>

                  {!isCalm && raceTimerEnabled && (
                    <div
                      className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-1.5 font-mono text-lg font-black ${
                        raceSecondsLeft <= 5
                          ? 'border-rose-400 bg-rose-500/20 text-rose-300'
                          : 'border-slate-700 bg-slate-950 text-white'
                      }`}
                    >
                      <Clock className="h-4 w-4" />
                      <span>{raceSecondsLeft}s</span>
                    </div>
                  )}
                </div>

                {/* Active Team Tactic Cards */}
                <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
                  <span className="mr-1 text-xs font-extrabold text-slate-300">
                    {isEn
                      ? `Tactical Cards (${getTeamName(currentTeam, lang)}):`
                      : `Κάρτες Τακτικής (${getTeamName(currentTeam, lang)}):`}
                  </span>

                  <button
                    type="button"
                    onClick={handleUseShield}
                    disabled={currentTeam.shieldUsed || selectedAnswerIdx !== null}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition ${
                      activeShield
                        ? 'bg-sky-500 text-slate-950'
                        : 'bg-slate-800 text-sky-300 hover:bg-slate-700 disabled:opacity-40'
                    }`}
                  >
                    <Shield className="h-4 w-4" />
                    <span>{isEn ? '🛡️ Shield (no penalty)' : '🛡️ Ασπίδα (χωρίς ποινή)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleUseDouble}
                    disabled={currentTeam.doubleUsed || selectedAnswerIdx !== null}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition ${
                      activeDouble
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-amber-300 hover:bg-slate-700 disabled:opacity-40'
                    }`}
                  >
                    <Zap className="h-4 w-4" />
                    <span>{isEn ? '⚡ Double Points' : '⚡ Διπλοί Πόντοι'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleUseVeto}
                    disabled={currentTeam.vetoUsed || selectedAnswerIdx !== null}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-2 text-xs font-extrabold text-emerald-300 transition hover:bg-slate-700 disabled:opacity-40"
                  >
                    <Gavel className="h-4 w-4" />
                    <span>
                      {isEn
                        ? '⚖️ Veto (swap question)'
                        : '⚖️ Συνταγματικό Βέτο (αλλαγή ερώτησης)'}
                    </span>
                  </button>
                </div>

                <h3 className="mt-5 text-2xl font-black leading-snug text-white sm:text-3xl">
                  {currentQuestion.question}
                </h3>

                {/* 4 Options */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {currentQuestion.options.map((option, idx) => {
                    const isPicked = selectedAnswerIdx === idx;
                    const isRight = idx === currentQuestion.correctIndex;
                    const letters = isEn ? ['A', 'B', 'C', 'D'] : ['Α', 'Β', 'Γ', 'Δ'];

                    let cardStyle =
                      'border-slate-700 bg-slate-950 text-white hover:border-sky-400 hover:bg-slate-800';
                    if (selectedAnswerIdx !== null) {
                      if (isRight) {
                        cardStyle = 'border-emerald-400 bg-emerald-500/20 text-emerald-100';
                      } else if (isPicked) {
                        cardStyle = 'border-rose-400 bg-rose-500/20 text-rose-100';
                      } else {
                        cardStyle = 'border-slate-800 bg-slate-950/60 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleSelectQuizOption(idx)}
                        disabled={selectedAnswerIdx !== null}
                        className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left text-base font-bold transition sm:p-5 sm:text-lg ${cardStyle}`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-sm font-black text-sky-300">
                          {letters[idx] ?? idx + 1}
                        </span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Turn Feedback & Explanation */}
                {(feedbackText || selectedAnswerIdx !== null) && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-700 bg-slate-950 p-4">
                    <div className="space-y-1">
                      {feedbackText && (
                        <div className="text-base font-black text-white">{feedbackText}</div>
                      )}
                      {selectedAnswerIdx !== null && (
                        <p className="text-sm text-slate-300">{currentQuestion.explanation}</p>
                      )}
                    </div>

                    {selectedAnswerIdx !== null && (
                      <button
                        type="button"
                        onClick={handleNextTurn}
                        className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-5 py-3 text-sm font-black text-slate-950 hover:bg-sky-400"
                      >
                        <span>
                          {isEn ? 'Next Team & Question' : 'Επόμενη Ομάδα & Ερώτηση'}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
