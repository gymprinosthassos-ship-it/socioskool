import { describe, expect, it } from 'vitest';
import type { StudentProgress } from '../types';
import {
  aggregateClassPasses,
  encodeStudentPassCompactQR,
  encodeStudentPassV2,
  exportClassSummaryCSV,
  exportPilotReportHTML,
  exportPilotReportJSON,
  generateDemoClassPasses,
  parseStudentPassPayload,
  type StudentPassV2,
} from './teacherScannerService';

function createSampleProgress(overrides: Partial<StudentProgress> = {}): StudentProgress {
  return {
    completedModules: ['MOD-01', 'MOD-02', 'MOD-04'],
    moduleStepProgress: {},
    quizScores: { 'MOD-01': 90, 'MOD-02': 85, 'MOD-04': 60 },
    xp: 420,
    streakDays: 3,
    unlockedBadges: [],
    teacherQuestions: [
      {
        id: 'tq-1',
        moduleId: 'MOD-04',
        moduleTitle: 'Η Πολιτεία και τα Πολιτεύματα',
        questionText: 'Ποια η διαφορά άμεσης και έμμεσης δημοκρατίας;',
        createdAt: '2026-10-10T10:00:00Z',
        answered: false,
      },
    ],
    completedScenarios: ['cameras-ai-school'],
    missedQuestionIds: ['q-04-1', 'q-04-2'],
    profile: {
      fullName: 'Μαρία Παπαδοπούλου',
      className: 'Γ2',
      schoolName: '2ο Γυμνάσιο',
      studyNotes: '',
    },
    ...overrides,
  };
}

describe('teacherScannerService', () => {
  it('encodes and parses v2 student pass payloads round-trip with caps and alias override', () => {
    const longQuestions = Array.from({ length: 8 }, (_, idx) => ({
      id: `tq-${idx + 1}`,
      moduleId: 'MOD-04',
      moduleTitle: 'Η Πολιτεία και τα Πολιτεύματα',
      questionText: `Ερώτηση #${idx + 1}: ${'Α'.repeat(140)}`,
      createdAt: '2026-10-10T10:00:00Z',
      answered: false,
    }));
    const manyMissed = Array.from({ length: 20 }, (_, idx) => `q-04-${idx + 1}`);

    const progress = createSampleProgress({
      teacherQuestions: longQuestions,
      missedQuestionIds: manyMissed,
    });

    const encoded = encodeStudentPassV2(progress, 'Κωδικός-07');
    const decoded = parseStudentPassPayload(encoded);

    expect(decoded).not.toBeNull();
    expect(decoded?.v).toBe(2);
    expect(decoded?.app).toBe('SocioSkool');
    expect(decoded?.alias).toBe('Κωδικός-07');
    expect(decoded?.className).toBe('Γ2');
    expect(decoded?.xp).toBe(420);
    expect(decoded?.completedModules).toEqual(['MOD-01', 'MOD-02', 'MOD-04']);
    expect(decoded?.quizScores).toEqual({ 'MOD-01': 90, 'MOD-02': 85, 'MOD-04': 60 });
    expect(decoded?.completedScenarios).toEqual(['cameras-ai-school']);

    // Capped to latest 6 questions, max 120 chars each
    expect(decoded?.teacherQuestions).toHaveLength(6);
    expect(decoded?.teacherQuestions[0].questionText.startsWith('Ερώτηση #3:')).toBe(true);
    for (const q of decoded?.teacherQuestions ?? []) {
      expect(q.questionText.length).toBeLessThanOrEqual(120);
    }

    // Capped to latest 15 missedQuestionIds
    expect(decoded?.missedQuestionIds).toHaveLength(15);
    expect(decoded?.missedQuestionIds[0]).toBe('q-04-6');
    expect(decoded?.missedQuestionIds[14]).toBe('q-04-20');
  });

  it('parses legacy v1 HomeworkPassModal JSON payloads gracefully and rejects invalid payloads', () => {
    const legacyV1 = JSON.stringify({
      app: 'SocioSkool',
      student: 'Νίκος Α.',
      class: 'Γ1',
      xp: 310,
      completed: 4,
      latestModule: {
        id: 'MOD-04',
        title: 'Η Πολιτεία και τα Πολιτεύματα',
        score: 75,
      },
      generatedAt: '2026-10-12',
    });

    const parsed = parseStudentPassPayload(legacyV1);
    expect(parsed).not.toBeNull();
    expect(parsed?.v).toBe(2);
    expect(parsed?.alias).toBe('Νίκος Α.');
    expect(parsed?.className).toBe('Γ1');
    expect(parsed?.xp).toBe(310);
    expect(parsed?.completedModules).toEqual(['MOD-04']);
    expect(parsed?.quizScores).toEqual({ 'MOD-04': 75 });
    expect(parsed?.missedQuestionIds).toEqual([]);
    expect(parsed?.completedScenarios).toEqual([]);
    expect(parsed?.teacherQuestions).toEqual([]);

    expect(parseStudentPassPayload('not-json')).toBeNull();
    expect(parseStudentPassPayload(JSON.stringify({ app: 'OtherApp', v: 2 }))).toBeNull();
    expect(parseStudentPassPayload('   ')).toBeNull();
  });

  it('aggregates class passes across all 12 modules, top-3 weakest modules, and merged questions', () => {
    const passes: StudentPassV2[] = [
      {
        v: 2,
        app: 'SocioSkool',
        alias: 'Μαθητής 1',
        className: 'Γ1',
        xp: 500,
        completedModules: ['MOD-01', 'MOD-04', 'MOD-06'],
        quizScores: { 'MOD-01': 90, 'MOD-04': 55, 'MOD-06': 60, 'MOD-08': 65 },
        missedQuestionIds: ['q-04-1', 'q-04-2', 'q-06-1'],
        completedScenarios: ['cameras-ai-school'],
        teacherQuestions: [
          {
            moduleId: 'MOD-04',
            moduleTitle: 'Η Πολιτεία και τα Πολιτεύματα',
            questionText: 'Τι είναι η Προεδρευόμενη Δημοκρατία;',
          },
        ],
        generatedAt: '2026-10-12',
      },
      {
        v: 2,
        app: 'SocioSkool',
        alias: 'Μαθητής 2',
        className: 'Γ1',
        xp: 700,
        completedModules: ['MOD-01', 'MOD-04', 'MOD-08'],
        quizScores: { 'MOD-01': 94, 'MOD-04': 65, 'MOD-06': 50, 'MOD-08': 55 },
        missedQuestionIds: ['q-04-1', 'q-08-1', 'q-08-2'],
        completedScenarios: ['cameras-ai-school'],
        teacherQuestions: [
          {
            moduleId: 'MOD-04',
            moduleTitle: 'Η Πολιτεία και τα Πολιτεύματα',
            questionText: 'Τι είναι η Προεδρευόμενη Δημοκρατία;',
          },
          {
            moduleId: 'MOD-06',
            moduleTitle: 'Η Διάκριση των Τριών Εξουσιών',
            questionText: 'Ποιος ελέγχει τη νομοθετική εξουσία;',
          },
        ],
        generatedAt: '2026-10-12',
      },
    ];

    const summary = aggregateClassPasses(passes);

    expect(summary.studentCount).toBe(2);
    expect(summary.avgXp).toBe(600);
    expect(summary.avgScore).toBe(67); // (90+55+60+65 + 94+65+50+55)/8 = 534/8 = 66.75 -> 67
    expect(summary.scenarioCompletions).toEqual({ 'cameras-ai-school': 2 });
    expect(summary.moduleStats).toHaveLength(12);

    expect(summary.weakestModules).toHaveLength(3);
    expect(summary.weakestModules.map((m) => m.moduleId)).toEqual(['MOD-04', 'MOD-08', 'MOD-06']);

    expect(summary.allQuestions).toHaveLength(2);
    expect(summary.allQuestions[0].questionText).toBe('Τι είναι η Προεδρευόμενη Δημοκρατία;');
    expect(summary.allQuestions[0].count).toBe(2);
  });

  it('generates 8 realistic demo passes for class Γ1 with weak areas in MOD-04/MOD-06/MOD-08', () => {
    const demo = generateDemoClassPasses();
    expect(demo).toHaveLength(8);
    expect(demo.every((p) => p.className === 'Γ1' && p.v === 2 && p.app === 'SocioSkool')).toBe(true);

    const summary = aggregateClassPasses(demo);
    expect(summary.studentCount).toBe(8);
    expect(summary.weakestModules.map((m) => m.moduleId).sort()).toEqual([
      'MOD-04',
      'MOD-06',
      'MOD-08',
    ]);
    expect(summary.allQuestions.length).toBeGreaterThan(0);
    expect(summary.scenarioCompletions['cameras-ai-school']).toBeGreaterThan(0);
  });

  it('exports class summary CSV with UTF-8 BOM and Greek headers', () => {
    const summary = aggregateClassPasses(generateDemoClassPasses());
    const csv = exportClassSummaryCSV(summary);

    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain('Σύνοψη Τάξης');
    expect(csv).toContain('Μέσος Όρος Κουίζ (%)');
    expect(csv).toContain('MOD-04');
    expect(csv).toContain('Απορία Μαθητών');
  });

  it('encodes pilotRuns + studyStyle in v2 pass and exports English/Greek Pilot Impact reports', () => {
    const progress = createSampleProgress({
      pilotRuns: [
        {
          scenarioId: 'youth-budget-50k',
          lang: 'en',
          studyStyle: 'clear',
          archetypeId: 'democratic-balancer',
          preScores: [3, 3, 3],
          postScores: [4, 5, 5],
          preAvg: 3,
          postAvg: 4.67,
          delta: 1.67,
          completedAt: '2026-12-14T22:00:00Z',
        },
      ],
    });

    const encoded = encodeStudentPassV2(progress, 'EU-Student-01', 'clear');
    const decoded = parseStudentPassPayload(encoded);

    expect(decoded?.studyStyle).toBe('clear');
    expect(decoded?.pilotSummary?.runs).toBe(1);
    expect(decoded?.pilotSummary?.preAvg).toBe(3);
    expect(decoded?.pilotSummary?.postAvg).toBe(4.67);
    expect(decoded?.pilotSummary?.delta).toBe(1.67);

    const demoSummary = aggregateClassPasses(generateDemoClassPasses());
    expect(demoSummary.pilotMetrics.prePostPairCount).toBeGreaterThan(0);
    expect(demoSummary.pilotMetrics.avgDelta).toBeGreaterThan(0);
    expect(demoSummary.pilotMetrics.studyStyleCounts.clear).toBeGreaterThan(0);

    const reportJson = JSON.parse(exportPilotReportJSON(demoSummary, 'en'));
    expect(reportJson.appVersion).toBe('2.5');
    expect(reportJson.zeroPii).toBe(true);
    expect(reportJson.pilotMetrics.prePostPairCount).toBeGreaterThan(0);

    const reportHtml = exportPilotReportHTML(demoSummary, 'en');
    expect(reportHtml).toContain('SocioSkool');
    expect(reportHtml).toContain('Zero-PII');
    expect(reportHtml).toContain('Pre');

    const demoEn = generateDemoClassPasses('en');
    expect(demoEn).toHaveLength(8);
    expect(demoEn[0].alias).toBe('Student #1');
    expect(demoEn[0].className).toBe('Grade 9A');
    expect(demoEn[0].teacherQuestions[0].questionText).toContain('Parliament');
    const demoEnSummary = aggregateClassPasses(demoEn);
    expect(demoEnSummary.weakestModules.map((m) => m.moduleId).sort()).toEqual([
      'MOD-04',
      'MOD-06',
      'MOD-08',
    ]);
    expect(demoEnSummary.pilotMetrics.avgDelta).toBeGreaterThan(0);
  });

  it('encodes max-load progress into compact QR v3 (<750 bytes) and round-trips losslessly', () => {
    const fullModules = Array.from({ length: 12 }, (_, i) => `MOD-${String(i + 1).padStart(2, '0')}`);
    const fullScores = Object.fromEntries(fullModules.map((id, i) => [id, 75 + (i % 25)]));
    const fullScenarios = [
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
    const progress = createSampleProgress({
      completedModules: fullModules,
      quizScores: fullScores,
      missedQuestionIds: Array.from({ length: 15 }, (_, i) => `q-0${(i % 9) + 1}-${i}`),
      completedScenarios: fullScenarios,
      teacherQuestions: [
        {
          id: 'tq-1',
          moduleId: 'MOD-04',
          moduleTitle: 'Η Πολιτεία και τα Πολιτεύματα',
          questionText: 'Ποια η διαφορά Προεδρευόμενης από Προεδρικής Δημοκρατίας στην πράξη;',
          createdAt: '2026-12-16T10:00:00Z',
          answered: false,
        },
        {
          id: 'tq-2',
          moduleId: 'MOD-06',
          moduleTitle: 'Η Διάκριση των Τριών Εξουσιών',
          questionText: 'Πώς ελέγχονται οι τρεις εξουσίες μεταξύ τους σε μια κρίση;',
          createdAt: '2026-12-16T10:05:00Z',
          answered: false,
        },
        {
          id: 'tq-3',
          moduleId: 'MOD-12',
          moduleTitle: 'Παγκοσμιοποίηση & Βιώσιμη Ανάπτυξη',
          questionText: 'Τι σημαίνει Ατζέντα 2030 και δίκαιη πράσινη μετάβαση για τα σχολεία;',
          createdAt: '2026-12-16T10:10:00Z',
          answered: false,
        },
      ],
      pilotRuns: [
        {
          scenarioId: 'climate-heatwave-school',
          lang: 'el',
          studyStyle: 'calm',
          archetypeId: 'rule-of-law-defender',
          preScores: [3, 3, 4],
          postScores: [5, 5, 5],
          preAvg: 3.33,
          postAvg: 5,
          delta: 1.67,
          completedAt: '2026-12-16T10:15:00Z',
        },
      ],
    });

    const compact = encodeStudentPassCompactQR(progress, 'Μαθητής #12', 'calm');
    const v2 = encodeStudentPassV2(progress, 'Μαθητής #12', 'calm');
    const compactBytes = new TextEncoder().encode(compact).length;
    const v2Bytes = new TextEncoder().encode(v2).length;

    expect(compactBytes).toBeLessThan(750);
    expect(compactBytes).toBeLessThan(v2Bytes * 0.55);

    const decoded = parseStudentPassPayload(compact);
    expect(decoded).not.toBeNull();
    expect(decoded?.alias).toBe('Μαθητής #12');
    expect(decoded?.completedModules).toEqual(fullModules);
    expect(decoded?.completedScenarios).toEqual(fullScenarios);
    expect(decoded?.quizScores['MOD-12']).toBe(fullScores['MOD-12']);
    expect(decoded?.studyStyle).toBe('calm');
    expect(decoded?.pilotSummary?.lastArchetype).toBe('rule-of-law-defender');
    expect(decoded?.teacherQuestions).toHaveLength(3);
  });
});
