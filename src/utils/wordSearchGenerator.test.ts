import { describe, expect, it } from 'vitest';
import { generateModuleWordSearch } from './wordSearchGenerator';

describe('generateModuleWordSearch', () => {
  it('places all 5 Greek words cleanly into a 12x12 grid', () => {
    const words = [
      { word: 'ΚΟΙΝΩΝΙΑ', hint: 'hint 1' },
      { word: 'ΡΟΛΟΣ', hint: 'hint 2' },
      { word: 'ΚΑΝΟΝΑΣ', hint: 'hint 3' },
      { word: 'ΕΘΙΜΟ', hint: 'hint 4' },
      { word: 'ΝΟΜΟΣ', hint: 'hint 5' },
    ];
    const result = generateModuleWordSearch(words);
    expect(result.grid).toHaveLength(12);
    expect(result.placed).toHaveLength(5);

    for (const p of result.placed) {
      const formed = p.cells.map(([r, c]) => result.grid[r][c]).join('');
      expect(formed).toBe(p.word);
    }
  });
});
