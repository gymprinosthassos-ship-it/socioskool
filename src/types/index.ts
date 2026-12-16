export type ViewMode = 'modules' | 'module-view' | 'crisis-sim' | 'textbooks' | 'exercises' | 'learning-path';

export type AppLanguage = 'el' | 'en';

export type ThematicAxisId = 'AXIS-1' | 'AXIS-2' | 'AXIS-3' | 'AXIS-4';

export interface ThematicAxis {
  id: ThematicAxisId;
  number: number;
  title: string;
  shortTitle: string;
  icon: string;
  color: string;
  bgGradient: string;
  description: string;
  moduleCount: number;
}

export interface CoreConcept {
  id: string;
  term: string;
  shortDef: string;
  detailedExplanation: string;
  civicExample: string;
}

export interface CivicSource {
  id: string;
  title: string;
  institutionOrAuthor: string;
  dateOrEra: string;
  snippet: string;
  type: 'constitution' | 'law' | 'declaration' | 'philosophical' | 'case_study';
  criticalQuestions: {
    observe: string;
    analyze: string;
    deduce: string;
  };
}

export interface CategorizationCategory {
  id: string;
  label: string;
  icon?: string;
}

export interface CategorizationItem {
  id: string;
  text: string;
  categoryId: string;
  explanation?: string;
}

export interface CategorizationTask {
  title: string;
  instructions: string;
  categories: CategorizationCategory[];
  items: CategorizationItem[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ComprehensionQuestion {
  id: string;
  question: string;
  modelAnswer: string;
}

export interface ModuleFillBlankItem {
  id: string;
  before: string;
  answer: string;
  after: string;
}

export interface ModuleTrueFalseItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface ModuleWordSearchItem {
  word: string;
  hint: string;
}

export interface ModuleFinalExercises {
  comprehension: ComprehensionQuestion[];
  quiz: QuizQuestion[];
  wordSearch: ModuleWordSearchItem[];
  fillBlanks: ModuleFillBlankItem[];
  trueFalse: ModuleTrueFalseItem[];
}

export interface ActionTask {
  id: string;
  title: string;
  scenario: string;
  question: string;
  options: {
    text: string;
    feedback: string;
    isDemocraticOrConstructive: boolean;
  }[];
}

export interface ModuleData {
  id: string;
  axisId: ThematicAxisId;
  unitNumber: number;
  title: string;
  subtitle: string;
  bookPages: string;
  chapterTitle: string;
  introDilemma: {
    situation: string;
    question: string;
    solonQuote: string;
  };
  coreConcepts: CoreConcept[];
  sources: CivicSource[];
  categorization?: CategorizationTask;
  actionTask: ActionTask;
  quiz: QuizQuestion[];
}

export interface TeacherQuestion {
  id: string;
  moduleId: string;
  moduleTitle: string;
  questionText: string;
  createdAt: string;
  answered: boolean;
}

export interface StudentProfile {
  fullName: string;
  className: string;
  schoolName: string;
  studyNotes: string;
}

export type StudyStyle = 'standard' | 'clear' | 'calm' | 'simple';

export interface SmartLinkConfig {
  view?: ViewMode;
  moduleId?: string;
  scenarioId?: string;
  labId?: string;
  style: StudyStyle;
  language?: AppLanguage;
  locked?: boolean;
  teacherNote?: string;
}

export interface PilotRunRecord {
  scenarioId: string;
  lang: AppLanguage;
  studyStyle: StudyStyle;
  archetypeId: string;
  preScores?: [number, number, number];
  postScores?: [number, number, number];
  preAvg?: number;
  postAvg?: number;
  delta?: number;
  completedAt: string;
}

export interface SecondLookItem {
  key: string;
  moduleId: string;
  questionId: string;
  box: 1 | 2 | 3;
  nextDueAt: string;
  wrongCount: number;
  streak: number;
  updatedAt: string;
}

export interface StudentProgress {
  completedModules: string[];
  moduleStepProgress: Record<string, number>;
  quizScores: Record<string, number>;
  xp: number;
  streakDays: number;
  lastActiveDate?: string;
  unlockedBadges: string[];
  teacherQuestions: TeacherQuestion[];
  completedScenarios?: string[];
  completedLabs?: string[];
  missedQuestionIds?: string[];
  pilotRuns?: PilotRunRecord[];
  profile: StudentProfile;
}

export interface AccessibilitySettings {
  darkMode: boolean;
  fontSize: 'normal' | 'large' | 'xlarge';
  highContrast: boolean;
  dyslexiaFont: boolean;
  ttsEnabled: boolean;
  soundEnabled: boolean;
  studyStyle: StudyStyle;
  language?: AppLanguage;
}

export interface CivicBadge {
  id: string;
  name: string;
  icon: string;
  description: string;
  requiredXP: number;
  color: string;
}
