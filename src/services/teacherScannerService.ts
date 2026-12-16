import type { AppLanguage, StudentProgress, StudyStyle } from '../types';
import { CIVIC_MODULES } from '../data/modules';
import { MODULE_FINAL_EXERCISES } from '../data/modules/moduleExercises';

export interface StudentPassTeacherQuestion {
  moduleId: string;
  moduleTitle: string;
  questionText: string;
}

export interface StudentPassPilotSummary {
  runs: number;
  preAvg?: number;
  postAvg?: number;
  delta?: number;
  lastArchetype?: string;
}

export interface StudentPassV2 {
  v: 2;
  app: 'SocioSkool';
  alias: string;
  className: string;
  xp: number;
  completedModules: string[];
  quizScores: Record<string, number>;
  missedQuestionIds: string[];
  completedScenarios: string[];
  completedLabs?: string[];
  teacherQuestions: StudentPassTeacherQuestion[];
  studyStyle?: StudyStyle;
  pilotSummary?: StudentPassPilotSummary;
  generatedAt: string;
}

export interface ModuleClassStat {
  moduleId: string;
  unitNumber: number;
  title: string;
  completedCount: number;
  avgScore: number;
  missedCount: number;
}

export interface AggregatedQuestion {
  moduleId: string;
  moduleTitle: string;
  questionText: string;
  count: number;
}

export interface PilotMetricsSummary {
  totalPilotRuns: number;
  prePostPairCount: number;
  avgPre: number | null;
  avgPost: number | null;
  avgDelta: number | null;
  studyStyleCounts: Record<StudyStyle, number>;
  archetypeCounts: Record<string, number>;
}

export interface ClassSummary {
  studentCount: number;
  avgXp: number;
  avgScore: number;
  scenarioCompletions: Record<string, number>;
  labCompletions: Record<string, number>;
  moduleStats: ModuleClassStat[];
  weakestModules: ModuleClassStat[];
  allQuestions: AggregatedQuestion[];
  pilotMetrics: PilotMetricsSummary;
}

const QUESTION_TO_MODULE_MAP: Map<string, string> = (() => {
  const map = new Map<string, string>();
  for (const mod of CIVIC_MODULES) {
    for (const q of mod.quiz) {
      map.set(q.id, mod.id);
    }
    const finalEx = MODULE_FINAL_EXERCISES[mod.id];
    if (finalEx) {
      for (const q of finalEx.quiz) map.set(q.id, mod.id);
      for (const q of finalEx.comprehension) map.set(q.id, mod.id);
      for (const q of finalEx.fillBlanks) map.set(q.id, mod.id);
      for (const q of finalEx.trueFalse) map.set(q.id, mod.id);
    }
  }
  return map;
})();

function resolveModuleIdFromQuestionId(questionId: string): string | null {
  const direct = QUESTION_TO_MODULE_MAP.get(questionId);
  if (direct) return direct;

  const modMatch = questionId.match(/MOD-(\d{2})/i);
  if (modMatch) {
    const candidate = `MOD-${modMatch[1]}`;
    if (CIVIC_MODULES.some((m) => m.id === candidate)) return candidate;
  }

  const numMatch = questionId.match(/(?:^|-)(\d{2})(?:-|$)/);
  if (numMatch) {
    const candidate = `MOD-${numMatch[1]}`;
    if (CIVIC_MODULES.some((m) => m.id === candidate)) return candidate;
  }

  return null;
}

function uniqueStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of value) {
    if (typeof item === 'string') {
      const trimmed = item.trim();
      if (trimmed && !seen.has(trimmed)) {
        seen.add(trimmed);
        result.push(trimmed);
      }
    }
  }
  return result;
}

function sanitizeQuizScores(value: unknown): Record<string, number> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const result: Record<string, number> = {};
  for (const [key, rawScore] of Object.entries(value)) {
    if (typeof rawScore === 'number' && Number.isFinite(rawScore)) {
      result[key] = Math.max(0, Math.min(100, Math.round(rawScore)));
    }
  }
  return result;
}

const VALID_STUDY_STYLES: readonly StudyStyle[] = ['standard', 'clear', 'calm', 'simple'];

const SCENARIO_ID_ORDER: readonly string[] = [
  'cameras-ai-school',
  'youth-budget-50k',
  'viral-deepfake-elections',
  'cyberbullying-group-chat',
  'intercultural-festival-clash',
  'school-constitution-crisis',
  'three-powers-checks-crisis',
  'erasmus-eu-citizenship',
  'un-humanitarian-mediation',
  'climate-heatwave-school',
];

const LAB_ID_ORDER: readonly string[] = [
  'lab-rights-desk',
  'lab-fact-check',
  'lab-municipal-pie',
  'lab-class-judge',
];

const ARCHETYPE_ID_ORDER: readonly string[] = [
  'rule-of-law-defender',
  'authoritarian-technocrat',
  'democratic-balancer',
  'pragmatic-economist',
  'institutional-crisis',
];

const STUDY_STYLE_TO_CODE: Record<StudyStyle, string> = {
  standard: 's',
  clear: 'c',
  calm: 'k',
  simple: 'p',
};

const CODE_TO_STUDY_STYLE: Record<string, StudyStyle> = {
  s: 'standard',
  c: 'clear',
  k: 'calm',
  p: 'simple',
};

function moduleIdToCompactRef(moduleId: string): number | string {
  const m = moduleId.match(/^MOD-(\d{2})$/i);
  if (m) {
    const num = Number.parseInt(m[1], 10);
    if (num >= 1 && num <= CIVIC_MODULES.length) return num;
  }
  return moduleId;
}

function compactRefToModuleId(ref: unknown): string {
  if (typeof ref === 'number' && Number.isInteger(ref) && ref >= 1 && ref <= 99) {
    return `MOD-${String(ref).padStart(2, '0')}`;
  }
  if (typeof ref === 'string') {
    const trimmed = ref.trim();
    if (/^\d{1,2}$/.test(trimmed)) {
      return `MOD-${trimmed.padStart(2, '0')}`;
    }
    if (trimmed) return trimmed;
  }
  return '';
}

function scenarioIdToCompactRef(scenarioId: string): number | string {
  const idx = SCENARIO_ID_ORDER.indexOf(scenarioId);
  return idx >= 0 ? idx + 1 : scenarioId;
}

function compactRefToScenarioId(ref: unknown): string {
  if (typeof ref === 'number' && Number.isInteger(ref) && ref >= 1 && ref <= SCENARIO_ID_ORDER.length) {
    return SCENARIO_ID_ORDER[ref - 1];
  }
  if (typeof ref === 'string' && ref.trim()) {
    return ref.trim();
  }
  return '';
}

function labIdToCompactRef(labId: string): number | string {
  const idx = LAB_ID_ORDER.indexOf(labId);
  return idx >= 0 ? idx + 1 : labId;
}

function compactRefToLabId(ref: unknown): string {
  if (typeof ref === 'number' && Number.isInteger(ref) && ref >= 1 && ref <= LAB_ID_ORDER.length) {
    return LAB_ID_ORDER[ref - 1];
  }
  if (typeof ref === 'string' && ref.trim()) {
    return ref.trim();
  }
  return '';
}

function sanitizeStudyStyle(value: unknown): StudyStyle | undefined {
  if (typeof value === 'string' && VALID_STUDY_STYLES.includes(value as StudyStyle)) {
    return value as StudyStyle;
  }
  return undefined;
}

function roundTwoDecimals(value: number): number {
  return Math.round(value * 100) / 100;
}

function sanitizePilotSummary(value: unknown): StudentPassPilotSummary | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  const raw = value as Record<string, unknown>;
  const runs =
    typeof raw.runs === 'number' && Number.isFinite(raw.runs)
      ? Math.max(0, Math.round(raw.runs))
      : 0;
  if (runs <= 0) return undefined;

  const summary: StudentPassPilotSummary = { runs };
  if (typeof raw.preAvg === 'number' && Number.isFinite(raw.preAvg)) {
    summary.preAvg = roundTwoDecimals(Math.max(1, Math.min(5, raw.preAvg)));
  }
  if (typeof raw.postAvg === 'number' && Number.isFinite(raw.postAvg)) {
    summary.postAvg = roundTwoDecimals(Math.max(1, Math.min(5, raw.postAvg)));
  }
  if (typeof raw.delta === 'number' && Number.isFinite(raw.delta)) {
    summary.delta = roundTwoDecimals(Math.max(-4, Math.min(4, raw.delta)));
  } else if (summary.preAvg !== undefined && summary.postAvg !== undefined) {
    summary.delta = roundTwoDecimals(summary.postAvg - summary.preAvg);
  }
  if (typeof raw.lastArchetype === 'string' && raw.lastArchetype.trim()) {
    summary.lastArchetype = raw.lastArchetype.trim().slice(0, 64);
  }
  return summary;
}

function summarizePilotRuns(progress: StudentProgress): StudentPassPilotSummary | undefined {
  const runs = progress.pilotRuns ?? [];
  if (runs.length === 0) return undefined;

  const preValues = runs
    .map((r) => r.preAvg)
    .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
  const postValues = runs
    .map((r) => r.postAvg)
    .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
  const deltaValues = runs
    .map((r) => r.delta)
    .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));

  const summary: StudentPassPilotSummary = {
    runs: runs.length,
  };

  if (preValues.length > 0) {
    const sumPre = preValues.reduce((acc, v) => acc + v, 0);
    summary.preAvg = roundTwoDecimals(sumPre / preValues.length);
  }
  if (postValues.length > 0) {
    const sumPost = postValues.reduce((acc, v) => acc + v, 0);
    summary.postAvg = roundTwoDecimals(sumPost / postValues.length);
  }
  if (summary.preAvg !== undefined && summary.postAvg !== undefined) {
    summary.delta = roundTwoDecimals(summary.postAvg - summary.preAvg);
  } else if (deltaValues.length > 0) {
    const sumDelta = deltaValues.reduce((acc, v) => acc + v, 0);
    summary.delta = roundTwoDecimals(sumDelta / deltaValues.length);
  }

  const lastArch = runs[runs.length - 1]?.archetypeId?.trim();
  if (lastArch) {
    summary.lastArchetype = lastArch.slice(0, 64);
  }

  return summary;
}

/**
 * Encodes student progress into a compact v2 JSON payload suitable for QR scanning.
 */
export function encodeStudentPassV2(
  progress: StudentProgress,
  anonymousAlias?: string,
  studyStyle?: StudyStyle
): string {
  const alias = anonymousAlias?.trim() || progress.profile.fullName.trim() || 'Μαθητής/τρια';
  const className = progress.profile.className.trim() || 'Γ΄ Γυμνασίου';

  const latestQuestions = (progress.teacherQuestions ?? [])
    .slice(-6)
    .map((q) => ({
      moduleId: q.moduleId,
      moduleTitle: q.moduleTitle,
      questionText: q.questionText.trim().slice(0, 120),
    }))
    .filter((q) => q.questionText.length > 0);

  const missedQuestionIds = uniqueStringArray(progress.missedQuestionIds ?? []).slice(-15);
  const completedModules = uniqueStringArray(progress.completedModules ?? []);
  const completedScenarios = uniqueStringArray(progress.completedScenarios ?? []);
  const completedLabs = uniqueStringArray(progress.completedLabs ?? []);
  const quizScores = sanitizeQuizScores(progress.quizScores);
  const validStyle = sanitizeStudyStyle(studyStyle);
  const pilotSummary = summarizePilotRuns(progress);

  const payload: StudentPassV2 = {
    v: 2,
    app: 'SocioSkool',
    alias,
    className,
    xp: Math.max(0, Math.round(Number(progress.xp) || 0)),
    completedModules,
    quizScores,
    missedQuestionIds,
    completedScenarios,
    ...(completedLabs.length > 0 ? { completedLabs } : {}),
    teacherQuestions: latestQuestions,
    ...(validStyle ? { studyStyle: validStyle } : {}),
    ...(pilotSummary ? { pilotSummary } : {}),
    generatedAt: new Date().toISOString().slice(0, 10),
  };

  return JSON.stringify(payload);
}

/**
 * Encodes student progress into a compact v3 payload (~65-75% smaller) optimized for reliable webcam QR scanning.
 */
export function encodeStudentPassCompactQR(
  progress: StudentProgress,
  anonymousAlias?: string,
  studyStyle?: StudyStyle
): string {
  const alias = (anonymousAlias?.trim() || progress.profile.fullName.trim() || 'Μαθητής/τρια').slice(0, 48);
  const className = (progress.profile.className.trim() || 'Γ΄ Γυμνασίου').slice(0, 24);
  const completedModules = uniqueStringArray(progress.completedModules ?? []).map(moduleIdToCompactRef);
  const completedScenarios = uniqueStringArray(progress.completedScenarios ?? []).map(scenarioIdToCompactRef);
  const completedLabs = uniqueStringArray(progress.completedLabs ?? []).map(labIdToCompactRef);
  const missedQuestionIds = uniqueStringArray(progress.missedQuestionIds ?? []).slice(-10);

  const sanitizedScores = sanitizeQuizScores(progress.quizScores);
  const compactScores: Record<string, number> = {};
  for (const [modId, score] of Object.entries(sanitizedScores)) {
    compactScores[String(moduleIdToCompactRef(modId))] = score;
  }

  const latestQuestions = (progress.teacherQuestions ?? [])
    .slice(-3)
    .map((q) => {
      const txt = q.questionText.trim().slice(0, 65);
      return txt ? ([moduleIdToCompactRef(q.moduleId), txt] as const) : null;
    })
    .filter((item): item is readonly [number | string, string] => item !== null);

  const validStyle = sanitizeStudyStyle(studyStyle);
  const pilotSummary = summarizePilotRuns(progress);

  const compactPayload: Record<string, unknown> = {
    v: 3,
    a: 'SS',
    n: alias,
    c: className,
    x: Math.max(0, Math.round(Number(progress.xp) || 0)),
    m: completedModules,
    q: compactScores,
    w: missedQuestionIds,
    s: completedScenarios,
    t: latestQuestions,
    d: new Date().toISOString().slice(0, 10),
  };

  if (completedLabs.length > 0) {
    compactPayload.l = completedLabs;
  }

  if (validStyle) {
    compactPayload.u = STUDY_STYLE_TO_CODE[validStyle];
  }

  if (pilotSummary) {
    const archIdx = pilotSummary.lastArchetype ? ARCHETYPE_ID_ORDER.indexOf(pilotSummary.lastArchetype) : -1;
    compactPayload.p = [
      pilotSummary.runs,
      pilotSummary.preAvg ?? null,
      pilotSummary.postAvg ?? null,
      pilotSummary.delta ?? null,
      archIdx >= 0 ? archIdx : pilotSummary.lastArchetype ?? null,
    ];
  }

  return JSON.stringify(compactPayload);
}

/**
 * Parses both v2 QR pass JSON and legacy v1 HomeworkPassModal JSON payloads.
 */
export function parseStudentPassPayload(raw: string): StudentPassV2 | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return null;
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return null;
  }

  const obj = parsed as Record<string, unknown>;
  const today = new Date().toISOString().slice(0, 10);

  if (obj.v === 3 && obj.a === 'SS') {
    const alias = typeof obj.n === 'string' && obj.n.trim() ? obj.n.trim() : 'Μαθητής/τρια';
    const className =
      typeof obj.c === 'string' && obj.c.trim() ? obj.c.trim() : 'Γ΄ Γυμνασίου';
    const xp = typeof obj.x === 'number' && Number.isFinite(obj.x) ? Math.max(0, Math.round(obj.x)) : 0;

    const completedModules: string[] = [];
    const seenMods = new Set<string>();
    if (Array.isArray(obj.m)) {
      for (const ref of obj.m) {
        const modId = compactRefToModuleId(ref);
        if (modId && !seenMods.has(modId)) {
          seenMods.add(modId);
          completedModules.push(modId);
        }
      }
    }

    const quizScores: Record<string, number> = {};
    if (obj.q && typeof obj.q === 'object' && !Array.isArray(obj.q)) {
      for (const [k, rawScore] of Object.entries(obj.q as Record<string, unknown>)) {
        const modId = compactRefToModuleId(k);
        if (modId && typeof rawScore === 'number' && Number.isFinite(rawScore)) {
          quizScores[modId] = Math.max(0, Math.min(100, Math.round(rawScore)));
        }
      }
    }

    const completedScenarios: string[] = [];
    const seenScenarios = new Set<string>();
    if (Array.isArray(obj.s)) {
      for (const ref of obj.s) {
        const scId = compactRefToScenarioId(ref);
        if (scId && !seenScenarios.has(scId)) {
          seenScenarios.add(scId);
          completedScenarios.push(scId);
        }
      }
    }

    const completedLabs: string[] = [];
    const seenLabs = new Set<string>();
    if (Array.isArray(obj.l)) {
      for (const ref of obj.l) {
        const labId = compactRefToLabId(ref);
        if (labId && !seenLabs.has(labId)) {
          seenLabs.add(labId);
          completedLabs.push(labId);
        }
      }
    }

    const teacherQuestions: StudentPassTeacherQuestion[] = [];
    if (Array.isArray(obj.t)) {
      for (const entry of obj.t.slice(-6)) {
        if (Array.isArray(entry) && entry.length >= 2) {
          const modId = compactRefToModuleId(entry[0]) || 'MOD-01';
          const questionText = typeof entry[1] === 'string' ? entry[1].trim().slice(0, 120) : '';
          if (questionText) {
            const moduleTitle = CIVIC_MODULES.find((m) => m.id === modId)?.title ?? modId;
            teacherQuestions.push({ moduleId: modId, moduleTitle, questionText });
          }
        }
      }
    }

    const studyStyle =
      typeof obj.u === 'string' && CODE_TO_STUDY_STYLE[obj.u]
        ? CODE_TO_STUDY_STYLE[obj.u]
        : sanitizeStudyStyle(obj.u);

    let pilotSummary: StudentPassPilotSummary | undefined;
    if (Array.isArray(obj.p) && typeof obj.p[0] === 'number' && obj.p[0] > 0) {
      const archRaw = obj.p[4];
      const lastArchetype =
        typeof archRaw === 'number' && archRaw >= 0 && archRaw < ARCHETYPE_ID_ORDER.length
          ? ARCHETYPE_ID_ORDER[archRaw]
          : typeof archRaw === 'string'
          ? archRaw
          : undefined;
      pilotSummary = sanitizePilotSummary({
        runs: obj.p[0],
        ...(typeof obj.p[1] === 'number' ? { preAvg: obj.p[1] } : {}),
        ...(typeof obj.p[2] === 'number' ? { postAvg: obj.p[2] } : {}),
        ...(typeof obj.p[3] === 'number' ? { delta: obj.p[3] } : {}),
        ...(lastArchetype ? { lastArchetype } : {}),
      });
    }

    return {
      v: 2,
      app: 'SocioSkool',
      alias,
      className,
      xp,
      completedModules,
      quizScores,
      missedQuestionIds: uniqueStringArray(obj.w).slice(-15),
      completedScenarios,
      completedLabs,
      teacherQuestions,
      ...(studyStyle ? { studyStyle } : {}),
      ...(pilotSummary ? { pilotSummary } : {}),
      generatedAt: typeof obj.d === 'string' && obj.d.trim() ? obj.d.trim() : today,
    };
  }

  if (obj.app !== 'SocioSkool') {
    return null;
  }

  if (obj.v === 2) {
    const alias =
      typeof obj.alias === 'string' && obj.alias.trim() ? obj.alias.trim() : 'Μαθητής/τρια';
    const className =
      typeof obj.className === 'string' && obj.className.trim()
        ? obj.className.trim()
        : 'Γ΄ Γυμνασίου';
    const xp =
      typeof obj.xp === 'number' && Number.isFinite(obj.xp) ? Math.max(0, Math.round(obj.xp)) : 0;

    const rawQuestions = Array.isArray(obj.teacherQuestions) ? obj.teacherQuestions : [];
    const teacherQuestions: StudentPassTeacherQuestion[] = [];
    for (const item of rawQuestions.slice(-6)) {
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        const q = item as Record<string, unknown>;
        const questionText = typeof q.questionText === 'string' ? q.questionText.trim().slice(0, 120) : '';
        if (questionText) {
          const moduleId = typeof q.moduleId === 'string' && q.moduleId.trim() ? q.moduleId.trim() : 'MOD-01';
          const fallbackTitle = CIVIC_MODULES.find((m) => m.id === moduleId)?.title ?? moduleId;
          const moduleTitle =
            typeof q.moduleTitle === 'string' && q.moduleTitle.trim() ? q.moduleTitle.trim() : fallbackTitle;
          teacherQuestions.push({ moduleId, moduleTitle, questionText });
        }
      }
    }

    const studyStyle = sanitizeStudyStyle(obj.studyStyle);
    const pilotSummary = sanitizePilotSummary(obj.pilotSummary);

    return {
      v: 2,
      app: 'SocioSkool',
      alias,
      className,
      xp,
      completedModules: uniqueStringArray(obj.completedModules),
      quizScores: sanitizeQuizScores(obj.quizScores),
      missedQuestionIds: uniqueStringArray(obj.missedQuestionIds).slice(-15),
      completedScenarios: uniqueStringArray(obj.completedScenarios),
      completedLabs: uniqueStringArray(obj.completedLabs),
      teacherQuestions,
      ...(studyStyle ? { studyStyle } : {}),
      ...(pilotSummary ? { pilotSummary } : {}),
      generatedAt: typeof obj.generatedAt === 'string' && obj.generatedAt.trim() ? obj.generatedAt.trim() : today,
    };
  }

  // Legacy v1 HomeworkPassModal compatibility:
  // { app: 'SocioSkool', student, class, xp, completed, latestModule: { id, title?, score }, generatedAt }
  const hasV1Shape =
    'student' in obj || 'latestModule' in obj || typeof obj.completed === 'number';
  if (!hasV1Shape) {
    return null;
  }

  const alias =
    typeof obj.student === 'string' && obj.student.trim() ? obj.student.trim() : 'Μαθητής/τρια';
  const className =
    typeof obj.class === 'string' && obj.class.trim() ? obj.class.trim() : 'Γ΄ Γυμνασίου';
  const xp =
    typeof obj.xp === 'number' && Number.isFinite(obj.xp) ? Math.max(0, Math.round(obj.xp)) : 0;

  const latestMod =
    obj.latestModule && typeof obj.latestModule === 'object' && !Array.isArray(obj.latestModule)
      ? (obj.latestModule as Record<string, unknown>)
      : null;

  const latestModId =
    latestMod && typeof latestMod.id === 'string' && latestMod.id.trim() ? latestMod.id.trim() : '';
  const latestModScore =
    latestMod && typeof latestMod.score === 'number' && Number.isFinite(latestMod.score)
      ? Math.max(0, Math.min(100, Math.round(latestMod.score)))
      : null;

  const completedCount =
    typeof obj.completed === 'number' && Number.isFinite(obj.completed) ? obj.completed : 0;

  const completedModules: string[] = [];
  if (Array.isArray(obj.completed)) {
    completedModules.push(...uniqueStringArray(obj.completed));
  } else if (completedCount > 0 && latestModId) {
    completedModules.push(latestModId);
  }

  const quizScores: Record<string, number> = {};
  if (latestModId && latestModScore !== null && (latestModScore > 0 || completedCount > 0)) {
    quizScores[latestModId] = latestModScore;
  }

  return {
    v: 2,
    app: 'SocioSkool',
    alias,
    className,
    xp,
    completedModules,
    quizScores,
    missedQuestionIds: [],
    completedScenarios: [],
    teacherQuestions: [],
    generatedAt: typeof obj.generatedAt === 'string' && obj.generatedAt.trim() ? obj.generatedAt.trim() : today,
  };
}

function createEmptyPilotMetrics(): PilotMetricsSummary {
  return {
    totalPilotRuns: 0,
    prePostPairCount: 0,
    avgPre: null,
    avgPost: null,
    avgDelta: null,
    studyStyleCounts: { standard: 0, clear: 0, calm: 0, simple: 0 },
    archetypeCounts: {},
  };
}

/**
 * Aggregates scanned class passes into KPIs, per-module statistics, top 3 weak modules, merged questions, and pilot metrics.
 */
export function aggregateClassPasses(passes: StudentPassV2[]): ClassSummary {
  const studentCount = passes.length;
  if (studentCount === 0) {
    return {
      studentCount: 0,
      avgXp: 0,
      avgScore: 0,
      scenarioCompletions: {},
      labCompletions: {},
      moduleStats: CIVIC_MODULES.map((m) => ({
        moduleId: m.id,
        unitNumber: m.unitNumber,
        title: m.title,
        completedCount: 0,
        avgScore: 0,
        missedCount: 0,
      })),
      weakestModules: [],
      allQuestions: [],
      pilotMetrics: createEmptyPilotMetrics(),
    };
  }

  let totalXp = 0;
  let totalScoreSum = 0;
  let totalScoreCount = 0;

  let totalPilotRuns = 0;
  let prePostPairCount = 0;
  let sumPre = 0;
  let sumPost = 0;
  const studyStyleCounts: Record<StudyStyle, number> = {
    standard: 0,
    clear: 0,
    calm: 0,
    simple: 0,
  };
  const archetypeCounts: Record<string, number> = {};

  const scenarioCompletions: Record<string, number> = {};
  const labCompletions: Record<string, number> = {};
  const completedCounts: Record<string, number> = {};
  const scoreSums: Record<string, number> = {};
  const scoreCounts: Record<string, number> = {};
  const missedCounts: Record<string, number> = {};
  const questionMap = new Map<string, AggregatedQuestion>();

  for (const pass of passes) {
    totalXp += pass.xp;

    const validStyle = sanitizeStudyStyle(pass.studyStyle);
    if (validStyle) {
      studyStyleCounts[validStyle] += 1;
    }

    if (pass.pilotSummary && pass.pilotSummary.runs > 0) {
      totalPilotRuns += pass.pilotSummary.runs;
      if (
        typeof pass.pilotSummary.preAvg === 'number' &&
        Number.isFinite(pass.pilotSummary.preAvg) &&
        typeof pass.pilotSummary.postAvg === 'number' &&
        Number.isFinite(pass.pilotSummary.postAvg)
      ) {
        prePostPairCount += 1;
        sumPre += pass.pilotSummary.preAvg;
        sumPost += pass.pilotSummary.postAvg;
      }
      const arch = pass.pilotSummary.lastArchetype?.trim();
      if (arch) {
        archetypeCounts[arch] = (archetypeCounts[arch] ?? 0) + 1;
      }
    }

    for (const modId of pass.completedModules) {
      completedCounts[modId] = (completedCounts[modId] ?? 0) + 1;
    }

    for (const [modId, score] of Object.entries(pass.quizScores)) {
      if (typeof score === 'number' && Number.isFinite(score)) {
        scoreSums[modId] = (scoreSums[modId] ?? 0) + score;
        scoreCounts[modId] = (scoreCounts[modId] ?? 0) + 1;
        totalScoreSum += score;
        totalScoreCount += 1;
      }
    }

    for (const qId of pass.missedQuestionIds) {
      const modId = resolveModuleIdFromQuestionId(qId);
      if (modId) {
        missedCounts[modId] = (missedCounts[modId] ?? 0) + 1;
      }
    }

    for (const scenarioId of pass.completedScenarios) {
      scenarioCompletions[scenarioId] = (scenarioCompletions[scenarioId] ?? 0) + 1;
    }

    for (const labId of pass.completedLabs ?? []) {
      labCompletions[labId] = (labCompletions[labId] ?? 0) + 1;
    }

    for (const q of pass.teacherQuestions) {
      const trimmedText = q.questionText.trim();
      if (!trimmedText) continue;
      const key = `${q.moduleId}::${trimmedText.toLowerCase()}`;
      const existing = questionMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        questionMap.set(key, {
          moduleId: q.moduleId,
          moduleTitle: q.moduleTitle,
          questionText: trimmedText,
          count: 1,
        });
      }
    }
  }

  const moduleStats: ModuleClassStat[] = CIVIC_MODULES.map((m) => {
    const scCount = scoreCounts[m.id] ?? 0;
    const avg = scCount > 0 ? Math.round((scoreSums[m.id] ?? 0) / scCount) : 0;
    return {
      moduleId: m.id,
      unitNumber: m.unitNumber,
      title: m.title,
      completedCount: completedCounts[m.id] ?? 0,
      avgScore: avg,
      missedCount: missedCounts[m.id] ?? 0,
    };
  });

  const activeModules = moduleStats.filter(
    (m) => m.missedCount > 0 || (scoreCounts[m.moduleId] ?? 0) > 0
  );

  const weakestModules = [...activeModules]
    .sort((a, b) => {
      // Prioritize modules with missed questions first
      if (a.missedCount !== b.missedCount) {
        return b.missedCount - a.missedCount;
      }
      // Then lowest average quiz score among attempted modules
      const aScored = (scoreCounts[a.moduleId] ?? 0) > 0;
      const bScored = (scoreCounts[b.moduleId] ?? 0) > 0;
      if (aScored !== bScored) return aScored ? -1 : 1;
      if (a.avgScore !== b.avgScore) return a.avgScore - b.avgScore;
      return a.unitNumber - b.unitNumber;
    })
    .slice(0, 3);

  const allQuestions = Array.from(questionMap.values()).sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    return a.moduleId.localeCompare(b.moduleId);
  });

  const avgPre = prePostPairCount > 0 ? roundTwoDecimals(sumPre / prePostPairCount) : null;
  const avgPost = prePostPairCount > 0 ? roundTwoDecimals(sumPost / prePostPairCount) : null;
  const avgDelta =
    avgPre !== null && avgPost !== null ? roundTwoDecimals(avgPost - avgPre) : null;

  return {
    studentCount,
    avgXp: Math.round(totalXp / studentCount),
    avgScore: totalScoreCount > 0 ? Math.round(totalScoreSum / totalScoreCount) : 0,
    scenarioCompletions,
    labCompletions,
    moduleStats,
    weakestModules,
    allQuestions,
    pilotMetrics: {
      totalPilotRuns,
      prePostPairCount,
      avgPre,
      avgPost,
      avgDelta,
      studyStyleCounts,
      archetypeCounts,
    },
  };
}

const DEMO_QUESTIONS_EN: Record<string, { moduleTitle: string; questionText: string }> = {
  'MOD-04': {
    moduleTitle: 'Polity & Constitutional Regimes',
    questionText: 'What is the key difference between a parliamentary republic and a presidential republic?',
  },
  'MOD-06': {
    moduleTitle: 'Separation of the Three Powers',
    questionText: 'How does Parliament hold the government accountable through a vote of confidence?',
  },
  'MOD-08': {
    moduleTitle: 'Elections, Parties & Participation',
    questionText: 'How do simple proportional representation and reinforced proportional voting differ?',
  },
};

const DEMO_QUESTION_OVERRIDES_EN: Record<string, string> = {
  'Πώς ελέγχει η Βουλή την Κυβέρνηση στην πράξη με την ψήφο εμπιστοσύνης;':
    'How does Parliament hold the government accountable through a vote of confidence?',
  'Ποια η διαφορά Προεδρευόμενης από Προεδρικής Δημοκρατίας;':
    'What is the key difference between a parliamentary republic and a presidential republic?',
  'Τι σημαίνει «απλή αναλογική» vs «ενισχυμένη αναλογική» στις εκλογές;':
    'How do simple proportional representation and reinforced proportional voting differ?',
  'Γιατί τα δικαστήρια πρέπει να είναι ανεξάρτητα από τους υπουργούς;':
    'Why must the judiciary remain independent from government ministers?',
  'Μπορεί να υπάρχει δημοκρατία χωρίς Σύνταγμα;':
    'Can a modern democracy function sustainably without a constitution?',
};

/**
 * Generates 8 realistic anonymous student passes for classroom demo / evaluation.
 */
export function generateDemoClassPasses(lang: AppLanguage = 'el'): StudentPassV2[] {
  const passes = buildGreekDemoClassPasses();
  if (lang !== 'en') return passes;
  return passes.map((p, idx) => ({
    ...p,
    alias: `Student #${idx + 1}`,
    className: 'Grade 9A',
    teacherQuestions: p.teacherQuestions.map((q) => ({
      moduleId: q.moduleId,
      moduleTitle: DEMO_QUESTIONS_EN[q.moduleId]?.moduleTitle ?? q.moduleTitle,
      questionText: DEMO_QUESTION_OVERRIDES_EN[q.questionText] ?? q.questionText,
    })),
  }));
}

function buildGreekDemoClassPasses(): StudentPassV2[] {
  const today = new Date().toISOString().slice(0, 10);
  return [
    {
      v: 2,
      app: 'SocioSkool',
      alias: 'Μαθητής #1',
      className: 'Γ1',
      xp: 860,
      completedModules: ['MOD-01', 'MOD-02', 'MOD-03', 'MOD-04', 'MOD-05', 'MOD-06', 'MOD-07', 'MOD-08'],
      quizScores: {
        'MOD-01': 95,
        'MOD-02': 90,
        'MOD-03': 88,
        'MOD-04': 62,
        'MOD-05': 84,
        'MOD-06': 58,
        'MOD-07': 92,
        'MOD-08': 65,
      },
      missedQuestionIds: ['q-04-2', 'q-06-1', 'q-08-2'],
      completedScenarios: [
        'cameras-ai-school',
        'cyberbullying-group-chat',
        'school-constitution-crisis',
        'climate-heatwave-school',
      ],
      studyStyle: 'standard',
      pilotSummary: {
        runs: 2,
        preAvg: 3.3,
        postAvg: 4.4,
        delta: 1.1,
        lastArchetype: 'rule-of-law-defender',
      },
      teacherQuestions: [
        {
          moduleId: 'MOD-06',
          moduleTitle: 'Η Διάκριση των Τριών Εξουσιών',
          questionText: 'Πώς ελέγχει η Βουλή την Κυβέρνηση στην πράξη με την ψήφο εμπιστοσύνης;',
        },
        {
          moduleId: 'MOD-04',
          moduleTitle: 'Η Πολιτεία και τα Πολιτεύματα',
          questionText: 'Ποια η διαφορά Προεδρευόμενης από Προεδρικής Δημοκρατίας;',
        },
      ],
      generatedAt: today,
    },
    {
      v: 2,
      app: 'SocioSkool',
      alias: 'Μαθητής #2',
      className: 'Γ1',
      xp: 640,
      completedModules: ['MOD-01', 'MOD-02', 'MOD-03', 'MOD-04', 'MOD-05', 'MOD-06'],
      quizScores: {
        'MOD-01': 85,
        'MOD-02': 82,
        'MOD-03': 80,
        'MOD-04': 55,
        'MOD-05': 78,
        'MOD-06': 60,
      },
      missedQuestionIds: ['q-04-1', 'q-04-2', 'q-06-2'],
      completedScenarios: ['cameras-ai-school', 'intercultural-festival-clash'],
      studyStyle: 'clear',
      pilotSummary: {
        runs: 1,
        preAvg: 3.1,
        postAvg: 4.2,
        delta: 1.1,
        lastArchetype: 'democratic-balancer',
      },
      teacherQuestions: [
        {
          moduleId: 'MOD-04',
          moduleTitle: 'Η Πολιτεία και τα Πολιτεύματα',
          questionText: 'Ποια η διαφορά Προεδρευόμενης από Προεδρικής Δημοκρατίας;',
        },
      ],
      generatedAt: today,
    },
    {
      v: 2,
      app: 'SocioSkool',
      alias: 'Μαθητής #3',
      className: 'Γ1',
      xp: 920,
      completedModules: ['MOD-01', 'MOD-02', 'MOD-03', 'MOD-04', 'MOD-05', 'MOD-06', 'MOD-07', 'MOD-08', 'MOD-09'],
      quizScores: {
        'MOD-01': 98,
        'MOD-02': 94,
        'MOD-03': 91,
        'MOD-04': 72,
        'MOD-05': 89,
        'MOD-06': 70,
        'MOD-07': 95,
        'MOD-08': 68,
        'MOD-09': 90,
      },
      missedQuestionIds: ['q-06-1', 'q-08-1'],
      completedScenarios: [
        'cameras-ai-school',
        'youth-budget-50k',
        'viral-deepfake-elections',
        'three-powers-checks-crisis',
        'erasmus-eu-citizenship',
      ],
      studyStyle: 'standard',
      pilotSummary: {
        runs: 2,
        preAvg: 3.5,
        postAvg: 4.6,
        delta: 1.1,
        lastArchetype: 'rule-of-law-defender',
      },
      teacherQuestions: [
        {
          moduleId: 'MOD-08',
          moduleTitle: 'Εκλογές, Πολιτικά Κόμματα & Συμμετοχή',
          questionText: 'Τι σημαίνει «απλή αναλογική» vs «ενισχυμένη αναλογική» στις εκλογές;',
        },
      ],
      generatedAt: today,
    },
    {
      v: 2,
      app: 'SocioSkool',
      alias: 'Μαθητής #4',
      className: 'Γ1',
      xp: 510,
      completedModules: ['MOD-01', 'MOD-02', 'MOD-04', 'MOD-05', 'MOD-06'],
      quizScores: {
        'MOD-01': 80,
        'MOD-02': 78,
        'MOD-04': 50,
        'MOD-05': 75,
        'MOD-06': 54,
      },
      missedQuestionIds: ['q-04-1', 'q-06-1', 'q-06-2'],
      completedScenarios: [],
      studyStyle: 'calm',
      teacherQuestions: [
        {
          moduleId: 'MOD-06',
          moduleTitle: 'Η Διάκριση των Τριών Εξουσιών',
          questionText: 'Γιατί τα δικαστήρια πρέπει να είναι ανεξάρτητα από τους υπουργούς;',
        },
      ],
      generatedAt: today,
    },
    {
      v: 2,
      app: 'SocioSkool',
      alias: 'Μαθητής #5',
      className: 'Γ1',
      xp: 770,
      completedModules: ['MOD-01', 'MOD-02', 'MOD-03', 'MOD-04', 'MOD-05', 'MOD-07', 'MOD-08'],
      quizScores: {
        'MOD-01': 90,
        'MOD-02': 86,
        'MOD-03': 84,
        'MOD-04': 64,
        'MOD-05': 82,
        'MOD-07': 88,
        'MOD-08': 59,
      },
      missedQuestionIds: ['q-04-2', 'q-08-1', 'q-08-2'],
      completedScenarios: ['cameras-ai-school', 'youth-budget-50k', 'un-humanitarian-mediation'],
      studyStyle: 'clear',
      pilotSummary: {
        runs: 1,
        preAvg: 3.2,
        postAvg: 4.3,
        delta: 1.1,
        lastArchetype: 'pragmatic-economist',
      },
      teacherQuestions: [
        {
          moduleId: 'MOD-08',
          moduleTitle: 'Εκλογές, Πολιτικά Κόμματα & Συμμετοχή',
          questionText: 'Τι σημαίνει «απλή αναλογική» vs «ενισχυμένη αναλογική» στις εκλογές;',
        },
      ],
      generatedAt: today,
    },
    {
      v: 2,
      app: 'SocioSkool',
      alias: 'Μαθητής #6',
      className: 'Γ1',
      xp: 430,
      completedModules: ['MOD-01', 'MOD-02', 'MOD-03', 'MOD-04'],
      quizScores: {
        'MOD-01': 76,
        'MOD-02': 74,
        'MOD-03': 79,
        'MOD-04': 48,
      },
      missedQuestionIds: ['q-04-1', 'q-04-2'],
      completedScenarios: [],
      studyStyle: 'simple',
      teacherQuestions: [
        {
          moduleId: 'MOD-04',
          moduleTitle: 'Η Πολιτεία και τα Πολιτεύματα',
          questionText: 'Μπορεί να υπάρχει δημοκρατία χωρίς Σύνταγμα;',
        },
      ],
      generatedAt: today,
    },
    {
      v: 2,
      app: 'SocioSkool',
      alias: 'Μαθητής #7',
      className: 'Γ1',
      xp: 710,
      completedModules: ['MOD-01', 'MOD-02', 'MOD-03', 'MOD-05', 'MOD-06', 'MOD-08'],
      quizScores: {
        'MOD-01': 88,
        'MOD-02': 85,
        'MOD-03': 82,
        'MOD-05': 80,
        'MOD-06': 61,
        'MOD-08': 62,
      },
      missedQuestionIds: ['q-06-2', 'q-08-2'],
      completedScenarios: ['cameras-ai-school', 'school-constitution-crisis'],
      studyStyle: 'calm',
      pilotSummary: {
        runs: 1,
        preAvg: 3.1,
        postAvg: 4.1,
        delta: 1.0,
        lastArchetype: 'democratic-balancer',
      },
      teacherQuestions: [
        {
          moduleId: 'MOD-06',
          moduleTitle: 'Η Διάκριση των Τριών Εξουσιών',
          questionText: 'Πώς ελέγχει η Βουλή την Κυβέρνηση στην πράξη με την ψήφο εμπιστοσύνης;',
        },
      ],
      generatedAt: today,
    },
    {
      v: 2,
      app: 'SocioSkool',
      alias: 'Μαθητής #8',
      className: 'Γ1',
      xp: 685,
      completedModules: ['MOD-01', 'MOD-02', 'MOD-03', 'MOD-04', 'MOD-06', 'MOD-07', 'MOD-08'],
      quizScores: {
        'MOD-01': 84,
        'MOD-02': 88,
        'MOD-03': 85,
        'MOD-04': 60,
        'MOD-06': 56,
        'MOD-07': 90,
        'MOD-08': 64,
      },
      missedQuestionIds: ['q-04-1', 'q-06-1', 'q-08-1'],
      completedScenarios: [
        'cameras-ai-school',
        'cyberbullying-group-chat',
        'viral-deepfake-elections',
        'climate-heatwave-school',
      ],
      studyStyle: 'standard',
      pilotSummary: {
        runs: 1,
        preAvg: 3.4,
        postAvg: 4.5,
        delta: 1.1,
        lastArchetype: 'democratic-balancer',
      },
      teacherQuestions: [],
      generatedAt: today,
    },
  ];
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Exports a UTF-8 BOM CSV summary of class progress (including Pilot & UDL metrics) for Excel.
 */
export function exportClassSummaryCSV(summary: ClassSummary, lang: AppLanguage = 'el'): string {
  const isEn = lang === 'en';
  const lines: string[] = [];

  lines.push([isEn ? 'Class Summary' : 'Σύνοψη Τάξης', isEn ? 'Value' : 'Τιμή'].map(escapeCsvCell).join(','));
  lines.push([isEn ? 'Students' : 'Μαθητές', summary.studentCount].map(escapeCsvCell).join(','));
  lines.push([isEn ? 'Average Quiz Score (%)' : 'Μέσος Όρος Κουίζ (%)', summary.avgScore].map(escapeCsvCell).join(','));
  lines.push([isEn ? 'Average XP' : 'Μέσο XP', summary.avgXp].map(escapeCsvCell).join(','));

  const totalScenarios = Object.values(summary.scenarioCompletions).reduce((acc, n) => acc + n, 0);
  lines.push(
    [isEn ? 'Completed Crisis Scenarios' : 'Ολοκληρωμένα Σενάρια Κρίσης', totalScenarios]
      .map(escapeCsvCell)
      .join(',')
  );

  lines.push('');
  lines.push([isEn ? 'Pilot & UDL Metrics' : 'Πιλοτικά Δεδομένα & UDL', isEn ? 'Value' : 'Τιμή'].map(escapeCsvCell).join(','));
  lines.push([isEn ? 'Total Pilot Runs' : 'Συνολικές Πιλοτικές Εκτελέσεις', summary.pilotMetrics.totalPilotRuns].map(escapeCsvCell).join(','));
  lines.push([isEn ? 'Pre-Post Pairs' : 'Ζεύγη Προ/Μετά Αξιολόγησης', summary.pilotMetrics.prePostPairCount].map(escapeCsvCell).join(','));
  lines.push([isEn ? 'Pre-Scenario Confidence (1-5)' : 'Πριν το Σενάριο (1-5)', summary.pilotMetrics.avgPre ?? '-'].map(escapeCsvCell).join(','));
  lines.push([isEn ? 'Post-Scenario Confidence (1-5)' : 'Μετά το Σενάριο (1-5)', summary.pilotMetrics.avgPost ?? '-'].map(escapeCsvCell).join(','));
  lines.push([isEn ? 'Confidence Shift (Delta)' : 'Μετατόπιση Εμπιστοσύνης (Δ)', summary.pilotMetrics.avgDelta ?? '-'].map(escapeCsvCell).join(','));
  lines.push(
    [
      isEn ? 'UDL Style: Full Explorer (standard)' : 'Τρόπος Μελέτης: Πλήρης (standard)',
      summary.pilotMetrics.studyStyleCounts.standard,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  lines.push(
    [
      isEn ? 'UDL Style: Clear Reading (clear)' : 'Τρόπος Μελέτης: Καθαρή Ανάγνωση (clear)',
      summary.pilotMetrics.studyStyleCounts.clear,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  lines.push(
    [
      isEn ? 'UDL Style: Calm Step-by-Step (calm)' : 'Τρόπος Μελέτης: Ήρεμο Βήμα-Βήμα (calm)',
      summary.pilotMetrics.studyStyleCounts.calm,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  lines.push(
    [
      isEn ? 'UDL Style: Simple Words (simple)' : 'Τρόπος Μελέτης: Με Απλά Λόγια (simple)',
      summary.pilotMetrics.studyStyleCounts.simple,
    ]
      .map(escapeCsvCell)
      .join(',')
  );

  lines.push('');

  lines.push(
    (isEn
      ? ['Unit', 'Title', 'Completions', 'Average Score (%)', 'Missed Questions']
      : ['Ενότητα', 'Τίτλος', 'Ολοκληρώσεις', 'Μέσος Όρος (%)', 'Λάθος Απαντήσεις']
    )
      .map(escapeCsvCell)
      .join(',')
  );
  for (const mod of summary.moduleStats) {
    lines.push(
      [
        `${mod.moduleId} (${isEn ? 'Unit' : 'Εν.'} ${mod.unitNumber})`,
        mod.title,
        mod.completedCount,
        mod.avgScore,
        mod.missedCount,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
  }

  lines.push('');
  lines.push(
    (isEn
      ? ['Unit', 'Student Question', 'Mentions']
      : ['Ενότητα', 'Απορία Μαθητών', 'Αναφορές']
    )
      .map(escapeCsvCell)
      .join(',')
  );
  for (const q of summary.allQuestions) {
    lines.push([q.moduleTitle, q.questionText, q.count].map(escapeCsvCell).join(','));
  }

  return `\uFEFF${lines.join('\r\n')}`;
}

/**
 * Exports a structured Zero-PII JSON research evidence payload for pilot evaluation.
 */
export function exportPilotReportJSON(summary: ClassSummary, lang: AppLanguage = 'el'): string {
  const totalScenarios = Object.values(summary.scenarioCompletions).reduce((acc, n) => acc + n, 0);
  const payload = {
    schema: 'socioskool.pilot-report.v1',
    app: 'SocioSkool',
    appVersion: '2.5',
    zeroPii: true,
    language: lang,
    generatedAt: new Date().toISOString(),
    kpis: {
      studentCount: summary.studentCount,
      avgScorePercent: summary.avgScore,
      avgXp: summary.avgXp,
      completedScenariosTotal: totalScenarios,
      scenarioCompletions: summary.scenarioCompletions,
      aggregatedQuestionsCount: summary.allQuestions.length,
    },
    pilotMetrics: summary.pilotMetrics,
    weakestModules: summary.weakestModules,
  };

  return JSON.stringify(payload, null, 2);
}

function escapeHtml(text: string | number): string {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ARCHETYPE_LABELS: Record<string, { el: string; en: string }> = {
  'rule-of-law-defender': { el: '⚖️ Υπερασπιστής Κράτους Δικαίου', en: '⚖️ Rule-of-Law Defender' },
  'democratic-balancer': { el: '🏛️ Δημοκρατικός Ισορροπιστής', en: '🏛️ Democratic Balancer' },
  'pragmatic-economist': { el: '💶 Οικονομικός Πραγματιστής', en: '💶 Pragmatic Economist' },
  'authoritarian-technocrat': { el: '📷 Αυταρχικός Τεχνοκράτης', en: '📷 Authoritarian Technocrat' },
  'institutional-crisis': { el: '🚨 Θεσμική Κρίση', en: '🚨 Institutional Crisis' },
};

/**
 * Exports a clean standalone printable A4 HTML Impact Brief for eTwinning / Erasmus+ / HundrED documentation.
 */
export function exportPilotReportHTML(summary: ClassSummary, lang: AppLanguage = 'el'): string {
  const isEn = lang === 'en';
  const dateStr = new Date().toISOString().slice(0, 10);
  const totalScenarios = Object.values(summary.scenarioCompletions).reduce((acc, n) => acc + n, 0);
  const { pilotMetrics } = summary;

  const deltaFormatted =
    pilotMetrics.avgDelta !== null
      ? `${pilotMetrics.avgDelta >= 0 ? '+' : ''}${pilotMetrics.avgDelta.toFixed(2)}`
      : '—';

  const styleLabels: Record<StudyStyle, string> = isEn
    ? {
        standard: '🧭 Full Explorer (Standard)',
        clear: '📖 Clear Reading (Dyslexia/ADHD)',
        calm: '🌿 Calm Step-by-Step (TEACCH)',
        simple: '✨ Simple Words + TTS',
      }
    : {
        standard: '🧭 Πλήρης Εξερεύνηση (Standard)',
        clear: '📖 Καθαρή Ανάγνωση (Δυσλεξία/ΔΕΠΥ)',
        calm: '🌿 Ήρεμο Βήμα-Βήμα (ΔΑΦ/TEACCH)',
        simple: '✨ Με Απλά Λόγια + TTS',
      };

  const udlRows = (Object.keys(pilotMetrics.studyStyleCounts) as StudyStyle[])
    .map((style) => {
      const count = pilotMetrics.studyStyleCounts[style];
      const pct = summary.studentCount > 0 ? Math.round((count / summary.studentCount) * 100) : 0;
      return `<tr><td>${escapeHtml(styleLabels[style])}</td><td><strong>${count}</strong></td><td>${pct}%</td></tr>`;
    })
    .join('');

  const archetypeEntries = Object.entries(pilotMetrics.archetypeCounts);
  const archetypeHtml =
    archetypeEntries.length > 0
      ? archetypeEntries
          .map(([id, count]) => {
            const label = ARCHETYPE_LABELS[id]?.[isEn ? 'en' : 'el'] ?? id;
            return `<span class="pill">${escapeHtml(label)}: <strong>${count}</strong></span>`;
          })
          .join(' ')
      : `<span class="muted">${escapeHtml(isEn ? 'No archetype data recorded yet.' : 'Δεν καταγράφηκαν αρχέτυπα ακόμα.')}</span>`;

  const weakestHtml =
    summary.weakestModules.length > 0
      ? summary.weakestModules
          .map(
            (m, i) => `
          <div class="priority-card">
            <div class="priority-rank">#${i + 1} • ${escapeHtml(isEn ? `Unit ${m.unitNumber}` : `Ενότητα ${m.unitNumber}`)}</div>
            <div class="priority-title">${escapeHtml(m.title)}</div>
            <div class="priority-meta">${escapeHtml(
              isEn
                ? `Avg Quiz: ${m.avgScore}% • Missed: ${m.missedCount} • Completed: ${m.completedCount}/${summary.studentCount}`
                : `Μ.Ο. Κουίζ: ${m.avgScore}% • Λάθη: ${m.missedCount} • Ολοκληρώσεις: ${m.completedCount}/${summary.studentCount}`
            )}</div>
          </div>`
          )
          .join('')
      : `<p class="muted">${escapeHtml(isEn ? 'No module review priorities detected.' : 'Δεν καταγράφηκαν ελλείψεις ενοτήτων.')}</p>`;

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'el'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(isEn ? 'SocioSkool Pilot Impact Brief' : 'SocioSkool Πιλοτική Αναφορά Αντίκτυπου')}</title>
  <style>
    @page { size: A4; margin: 16mm; }
    * { box-sizing: border-box; }
    body { font-family: 'Noto Sans', 'Inter', system-ui, -apple-system, sans-serif; color: #0f172a; margin: 0; padding: 24px; background: #f8fafc; line-height: 1.45; }
    .sheet { max-width: 820px; margin: 0 auto; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 16px; padding: 28px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 2px solid #0f2b5c; padding-bottom: 14px; }
    .title { font-size: 22px; font-weight: 800; color: #0f2b5c; margin: 0; }
    .subtitle { font-size: 12px; color: #475569; margin: 4px 0 0; }
    .badge { display: inline-block; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; border-radius: 999px; padding: 4px 10px; font-size: 11px; font-weight: 700; white-space: nowrap; }
    .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 18px; }
    .kpi { border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px; background: #f8fafc; }
    .kpi-label { font-size: 11px; color: #475569; font-weight: 700; }
    .kpi-value { font-size: 22px; font-weight: 900; color: #0f172a; margin-top: 4px; }
    .delta-box { margin-top: 18px; border: 1px solid #bae6fd; background: #f0f9ff; border-radius: 12px; padding: 16px; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
    .delta-num { font-size: 26px; font-weight: 900; color: #0369a1; }
    h2 { font-size: 14px; font-weight: 800; color: #0f2b5c; margin: 22px 0 10px; text-transform: uppercase; letter-spacing: 0.03em; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #e2e8f0; }
    th { background: #f1f5f9; font-weight: 800; color: #334155; }
    .priorities { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .priority-card { border: 1px solid #fde68a; background: #fffbeb; border-radius: 12px; padding: 12px; }
    .priority-rank { font-size: 11px; font-weight: 800; color: #92400e; }
    .priority-title { font-size: 13px; font-weight: 800; margin-top: 4px; color: #0f172a; }
    .priority-meta { font-size: 11px; color: #475569; margin-top: 6px; }
    .pill { display: inline-block; background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 999px; padding: 4px 10px; font-size: 11px; margin: 3px 4px 3px 0; }
    .muted { font-size: 12px; color: #64748b; }
    .footer { margin-top: 22px; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #64748b; display: flex; justify-content: space-between; }
    .print-bar { max-width: 820px; margin: 0 auto 12px; text-align: right; }
    .print-btn { background: #0f2b5c; color: #fff; border: none; border-radius: 10px; padding: 8px 14px; font-size: 12px; font-weight: 700; cursor: pointer; }
    @media print { body { background: #fff; padding: 0; } .sheet { border: none; padding: 0; } .print-bar { display: none; } }
  </style>
</head>
<body>
  <div class="print-bar">
    <button class="print-btn" onclick="window.print()">${escapeHtml(isEn ? 'Print / Save as PDF' : 'Εκτύπωση / Αποθήκευση PDF')}</button>
  </div>
  <main class="sheet">
    <div class="header">
      <div>
        <h1 class="title">${escapeHtml(isEn ? 'SocioSkool — Classroom Pilot Impact Brief' : 'SocioSkool — Πιλοτική Αναφορά Αντίκτυπου Τάξης')}</h1>
        <p class="subtitle">${escapeHtml(isEn ? `Evidence Summary for eTwinning / Erasmus+ / HundrED • Generated ${dateStr}` : `Τεκμηρίωση για eTwinning / Erasmus+ / HundrED • Ημερομηνία: ${dateStr}`)}</p>
      </div>
      <span class="badge">${escapeHtml(isEn ? 'Zero-PII GDPR Compliant' : 'Zero-PII • Συμβατό με GDPR')}</span>
    </div>

    <section class="kpis">
      <div class="kpi"><div class="kpi-label">${escapeHtml(isEn ? 'Students Scanned' : 'Μαθητές')}</div><div class="kpi-value">${summary.studentCount}</div></div>
      <div class="kpi"><div class="kpi-label">${escapeHtml(isEn ? 'Avg Quiz Score' : 'Μ.Ο. Κουίζ')}</div><div class="kpi-value">${summary.avgScore}%</div></div>
      <div class="kpi"><div class="kpi-label">${escapeHtml(isEn ? 'Average XP' : 'Μέσο XP')}</div><div class="kpi-value">${summary.avgXp}</div></div>
      <div class="kpi"><div class="kpi-label">${escapeHtml(isEn ? 'Crisis Scenarios' : 'Σενάρια Κρίσης')}</div><div class="kpi-value">${totalScenarios}</div></div>
    </section>

    <section class="delta-box">
      <div>
        <div style="font-size:12px;font-weight:800;color:#0369a1;">${escapeHtml(isEn ? 'CIVIC CONFIDENCE SHIFT (PRE → POST SCENARIO)' : 'ΜΕΤΑΤΟΠΙΣΗ ΠΟΛΙΤΙΚΗΣ ΕΜΠΙΣΤΟΣΥΝΗΣ (ΠΡΙΝ → ΜΕΤΑ)')}</div>
        <div style="font-size:13px;margin-top:4px;">${escapeHtml(
          pilotMetrics.prePostPairCount > 0
            ? isEn
              ? `Pre: ${pilotMetrics.avgPre}/5 → Post: ${pilotMetrics.avgPost}/5 across ${pilotMetrics.prePostPairCount} student pairs (${pilotMetrics.totalPilotRuns} total pilot runs)`
              : `Πριν: ${pilotMetrics.avgPre}/5 → Μετά: ${pilotMetrics.avgPost}/5 σε ${pilotMetrics.prePostPairCount} ζεύγη μαθητών (${pilotMetrics.totalPilotRuns} συνολικές εκτελέσεις)`
            : isEn
              ? 'No pre/post pairs recorded in the current pass set.'
              : 'Δεν καταγράφηκαν ζεύγη προ/μετά αξιολόγησης στα παρόντα πάσα.'
        )}</div>
      </div>
      <div class="delta-num">${escapeHtml(deltaFormatted)}</div>
    </section>

    <h2>${escapeHtml(isEn ? 'UDL Study Style Adoption (CAST UDL 3.0)' : 'Υιοθέτηση Προφίλ Μελέτης (CAST UDL 3.0)')}</h2>
    <table>
      <thead><tr><th>${escapeHtml(isEn ? 'Study Style' : 'Τρόπος Μελέτης')}</th><th>${escapeHtml(isEn ? 'Students' : 'Μαθητές')}</th><th>${escapeHtml(isEn ? 'Share' : 'Ποσοστό')}</th></tr></thead>
      <tbody>${udlRows}</tbody>
    </table>

    <h2>${escapeHtml(isEn ? 'Citizen Archetype Distribution (RFCDC)' : 'Κατανομή Αρχετύπων Πολίτη (RFCDC)')}</h2>
    <div>${archetypeHtml}</div>

    <h2>${escapeHtml(isEn ? 'Top 3 Class Review Priorities' : 'Top 3 Προτεραιότητες Επανάληψης Τάξης')}</h2>
    <div class="priorities">${weakestHtml}</div>

    <footer class="footer">
      <span>SocioSkool v2.5 • Offline-First Civics &amp; Digital Citizenship Lab</span>
      <span>${escapeHtml(isEn ? '100% Client-Side • Zero Student PII Stored' : '100% Τοπικά • Χωρίς Προσωπικά Δεδομένα')}</span>
    </footer>
  </main>
</body>
</html>`;
}
