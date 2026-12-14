import { describe, expect, it } from 'vitest';
import { CIVIC_AXES } from '../civicAxesData';
import { CIVIC_MODULES } from './index';
import { MODULE_FINAL_EXERCISES } from './moduleExercises';
import { generateModuleWordSearch } from '../../utils/wordSearchGenerator';

describe('CIVIC_MODULES curriculum integrity', () => {
  it('contains all 12 modules MOD-01 through MOD-12 with 3 modules per axis', () => {
    expect(CIVIC_MODULES).toHaveLength(12);
    const expectedIds = Array.from({ length: 12 }, (_, i) => `MOD-${String(i + 1).padStart(2, '0')}`);
    expect(CIVIC_MODULES.map((m) => m.id)).toEqual(expectedIds);

    for (const axis of CIVIC_AXES) {
      const count = CIVIC_MODULES.filter((m) => m.axisId === axis.id).length;
      expect(count).toBe(axis.moduleCount);
    }
  });

  it('ensures every module has valid concepts, sources, categorization, actionTask, and quiz', () => {
    for (const mod of CIVIC_MODULES) {
      expect(mod.coreConcepts.length).toBeGreaterThanOrEqual(3);
      expect(mod.sources.length).toBeGreaterThanOrEqual(1);
      expect(mod.quiz.length).toBeGreaterThanOrEqual(2);

      // Topic-specific Step 3 categorization
      expect(mod.categorization).toBeDefined();
      const catIds = new Set(mod.categorization!.categories.map((c) => c.id));
      expect(mod.categorization!.items.length).toBeGreaterThanOrEqual(4);
      for (const item of mod.categorization!.items) {
        expect(catIds.has(item.categoryId)).toBe(true);
      }

      // Action task has at least one constructive option
      expect(mod.actionTask.options.some((o) => o.isDemocraticOrConstructive)).toBe(true);

      // Quiz questions have valid correctIndex
      for (const q of mod.quiz) {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }

      // 5x5 Final Exercises per module
      const finalEx = MODULE_FINAL_EXERCISES[mod.id];
      expect(finalEx).toBeDefined();
      expect(finalEx.comprehension).toHaveLength(5);
      expect(finalEx.quiz).toHaveLength(5);
      expect(finalEx.wordSearch).toHaveLength(5);
      expect(finalEx.fillBlanks).toHaveLength(5);
      expect(finalEx.trueFalse).toHaveLength(5);

      const ws = generateModuleWordSearch(finalEx.wordSearch);
      for (const p of ws.placed) {
        expect(p.cells.map(([r, c]) => ws.grid[r][c]).join('')).toBe(p.word);
      }
      for (const q of finalEx.quiz) {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }
    }
  });
});
