// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import {
  addTeacherQuestion,
  applyAccessibilityToDOM,
  DEFAULT_PROGRESS,
  DEFAULT_SETTINGS,
  deleteTeacherQuestion,
  exportBackupJSON,
  importBackupJSON,
  loadProgress,
  loadSettings,
  saveProgress,
  saveSettings,
  toggleTeacherQuestionAnswered,
} from './storageService';

describe('storageService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
    document.body.className = '';
  });

  it('applies accessibility classes consistently to html and body', () => {
    applyAccessibilityToDOM({
      ...DEFAULT_SETTINGS,
      darkMode: true,
      highContrast: true,
      dyslexiaFont: true,
      fontSize: 'xlarge',
      studyStyle: 'clear',
    });

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.body.classList.contains('dark')).toBe(true);
    expect(document.body.classList.contains('high-contrast')).toBe(true);
    expect(document.body.classList.contains('font-dyslexic')).toBe(true);
    expect(document.body.classList.contains('style-clear')).toBe(true);
    expect(document.documentElement.classList.contains('text-size-xlarge')).toBe(true);
  });

  it('manages teacher questions inside unified StudentProgress', () => {
    let progress = loadProgress();
    progress = addTeacherQuestion(progress, 'MOD-01', 'Κοινωνικοποίηση', 'Τι είναι η δευτερογενής κοινωνικοποίηση;');
    expect(progress.teacherQuestions).toHaveLength(1);
    expect(progress.teacherQuestions[0].answered).toBe(false);

    const qId = progress.teacherQuestions[0].id;
    progress = toggleTeacherQuestionAnswered(progress, qId);
    expect(progress.teacherQuestions[0].answered).toBe(true);

    progress = deleteTeacherQuestion(progress, qId);
    expect(progress.teacherQuestions).toHaveLength(0);
  });

  it('exports and imports backup JSON cleanly', () => {
    const progress = {
      ...structuredClone(DEFAULT_PROGRESS),
      xp: 450,
      completedModules: ['MOD-01', 'MOD-02'],
    };
    const settings = { ...DEFAULT_SETTINGS, dyslexiaFont: true, fontSize: 'large' as const };
    saveProgress(progress);
    saveSettings(settings);

    const backup = exportBackupJSON(progress, settings);
    expect(JSON.parse(backup).app).toBe('socioskool');
    localStorage.clear();

    const restored = importBackupJSON(backup);
    expect(restored).not.toBeNull();
    expect(loadProgress().xp).toBe(450);
    expect(loadProgress().completedModules).toEqual(['MOD-01', 'MOD-02']);
    expect(loadSettings().dyslexiaFont).toBe(true);
    expect(loadSettings().fontSize).toBe('large');
  });

  it('migrates legacy sociolab_v2 storage keys and imports legacy backups', () => {
    localStorage.setItem('sociolab_v2_progress', JSON.stringify({ ...DEFAULT_PROGRESS, xp: 120 }));
    localStorage.setItem('sociolab_v2_settings', JSON.stringify({ ...DEFAULT_SETTINGS, darkMode: true }));

    expect(loadProgress().xp).toBe(120);
    expect(loadSettings().darkMode).toBe(true);

    const legacyBackup = JSON.stringify({
      app: 'sociolab-v2',
      progress: { ...DEFAULT_PROGRESS, xp: 300 },
      settings: { ...DEFAULT_SETTINGS, highContrast: true },
    });
    const restored = importBackupJSON(legacyBackup);
    expect(restored?.progress.xp).toBe(300);
    expect(restored?.settings.highContrast).toBe(true);
  });
});
