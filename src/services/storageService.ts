import type { AccessibilitySettings, StudentProgress, TeacherQuestion } from '../types';

const PROGRESS_KEY = 'socioskool_progress';
const LEGACY_PROGRESS_KEY = 'sociolab_v2_progress';
const SETTINGS_KEY = 'socioskool_settings';
const LEGACY_SETTINGS_KEY = 'sociolab_v2_settings';

export const DEFAULT_PROGRESS: StudentProgress = {
  completedModules: [],
  moduleStepProgress: {},
  quizScores: {},
  xp: 0,
  streakDays: 1,
  unlockedBadges: [],
  teacherQuestions: [],
  completedScenarios: [],
  completedLabs: [],
  missedQuestionIds: [],
  pilotRuns: [],
  profile: {
    fullName: '',
    className: 'Γ΄ Γυμνασίου',
    schoolName: '',
    studyNotes: '',
  },
};

export const DEFAULT_SETTINGS: AccessibilitySettings = {
  darkMode: false,
  fontSize: 'normal',
  highContrast: false,
  dyslexiaFont: false,
  ttsEnabled: true,
  soundEnabled: true,
  studyStyle: 'standard',
  language: 'el',
};

export function loadProgress(): StudentProgress {
  try {
    let raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) {
      raw = localStorage.getItem(LEGACY_PROGRESS_KEY);
      if (raw) localStorage.setItem(PROGRESS_KEY, raw);
    }
    if (!raw) return structuredClone(DEFAULT_PROGRESS);
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      teacherQuestions: Array.isArray(parsed.teacherQuestions) ? parsed.teacherQuestions : [],
      completedScenarios: Array.isArray(parsed.completedScenarios) ? parsed.completedScenarios : [],
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
      missedQuestionIds: Array.isArray(parsed.missedQuestionIds) ? parsed.missedQuestionIds : [],
      pilotRuns: Array.isArray(parsed.pilotRuns) ? parsed.pilotRuns : [],
      profile: {
        ...DEFAULT_PROGRESS.profile,
        ...(parsed.profile ?? {}),
      },
    };
  } catch {
    return structuredClone(DEFAULT_PROGRESS);
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetProgress(): StudentProgress {
  const fresh = structuredClone(DEFAULT_PROGRESS);
  saveProgress(fresh);
  return fresh;
}

export function addTeacherQuestion(
  progress: StudentProgress,
  moduleId: string,
  moduleTitle: string,
  questionText: string
): StudentProgress {
  const newQ: TeacherQuestion = {
    id: `tq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    moduleId,
    moduleTitle,
    questionText: questionText.trim(),
    createdAt: new Date().toISOString(),
    answered: false,
  };
  const updated: StudentProgress = {
    ...progress,
    teacherQuestions: [newQ, ...progress.teacherQuestions],
  };
  saveProgress(updated);
  return updated;
}

export function toggleTeacherQuestionAnswered(
  progress: StudentProgress,
  questionId: string
): StudentProgress {
  const updated: StudentProgress = {
    ...progress,
    teacherQuestions: progress.teacherQuestions.map((q) =>
      q.id === questionId ? { ...q, answered: !q.answered } : q
    ),
  };
  saveProgress(updated);
  return updated;
}

export function deleteTeacherQuestion(
  progress: StudentProgress,
  questionId: string
): StudentProgress {
  const updated: StudentProgress = {
    ...progress,
    teacherQuestions: progress.teacherQuestions.filter((q) => q.id !== questionId),
  };
  saveProgress(updated);
  return updated;
}

export function loadSettings(): AccessibilitySettings {
  try {
    let raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      raw = localStorage.getItem(LEGACY_SETTINGS_KEY);
      if (raw) localStorage.setItem(SETTINGS_KEY, raw);
    }
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<AccessibilitySettings>) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: AccessibilitySettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors gracefully
  }
  applyAccessibilityToDOM(settings);
}

/**
 * Applies all accessibility classes consistently to <html> and <body>.
 * Fixes the legacy mismatches (font-dyslexia vs font-dyslexic, missing text-size-*).
 */
export function applyAccessibilityToDOM(settings: AccessibilitySettings): void {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  const body = document.body;

  html.lang = settings.language === 'en' ? 'en' : 'el';
  document.title =
    settings.language === 'en'
      ? 'SocioSkool — Digital Citizenship & Civics Lab'
      : 'SocioSkool — Ψηφιακό Εργαστήριο Πολιτειότητας & ΚΠΑ';
  html.classList.toggle('dark', settings.darkMode);
  body.classList.toggle('dark', settings.darkMode);

  body.classList.toggle('high-contrast', settings.highContrast);
  body.classList.toggle('font-dyslexic', settings.dyslexiaFont);

  html.classList.remove('text-size-normal', 'text-size-large', 'text-size-xlarge');
  html.classList.add(`text-size-${settings.fontSize}`);

  body.classList.remove('style-standard', 'style-clear', 'style-calm', 'style-simple');
  body.classList.add(`style-${settings.studyStyle ?? 'standard'}`);
}

export function exportBackupJSON(progress: StudentProgress, settings: AccessibilitySettings): string {
  return JSON.stringify(
    {
      app: 'socioskool',
      exportedAt: new Date().toISOString(),
      progress,
      settings,
    },
    null,
    2
  );
}

export function importBackupJSON(raw: string): {
  progress: StudentProgress;
  settings: AccessibilitySettings;
} | null {
  try {
    const parsed = JSON.parse(raw) as {
      app?: string;
      progress?: Partial<StudentProgress>;
      settings?: Partial<AccessibilitySettings>;
    };
    if ((parsed.app !== 'socioskool' && parsed.app !== 'sociolab-v2') || !parsed.progress) return null;

    const mergedProgress: StudentProgress = {
      ...DEFAULT_PROGRESS,
      ...parsed.progress,
      teacherQuestions: Array.isArray(parsed.progress.teacherQuestions)
        ? parsed.progress.teacherQuestions
        : [],
      completedScenarios: Array.isArray(parsed.progress.completedScenarios)
        ? parsed.progress.completedScenarios
        : [],
      completedLabs: Array.isArray(parsed.progress.completedLabs)
        ? parsed.progress.completedLabs
        : [],
      missedQuestionIds: Array.isArray(parsed.progress.missedQuestionIds)
        ? parsed.progress.missedQuestionIds
        : [],
      pilotRuns: Array.isArray(parsed.progress.pilotRuns)
        ? parsed.progress.pilotRuns
        : [],
      profile: {
        ...DEFAULT_PROGRESS.profile,
        ...(parsed.progress.profile ?? {}),
      },
    };
    const mergedSettings: AccessibilitySettings = {
      ...DEFAULT_SETTINGS,
      ...(parsed.settings ?? {}),
    };
    saveProgress(mergedProgress);
    saveSettings(mergedSettings);
    return { progress: mergedProgress, settings: mergedSettings };
  } catch {
    return null;
  }
}
