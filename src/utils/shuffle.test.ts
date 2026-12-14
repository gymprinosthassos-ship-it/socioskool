import { describe, expect, it } from 'vitest';
import { shuffleQuizOptions } from './shuffle';

describe('shuffleQuizOptions', () => {
  it('preserves all options and tracks the correct index accurately', () => {
    const options = ['Α', 'Β', 'Γ', 'Δ'];
    for (let i = 0; i < 20; i++) {
      const result = shuffleQuizOptions(options, 2);
      expect(result.options).toHaveLength(4);
      expect(new Set(result.options)).toEqual(new Set(options));
      expect(result.options[result.correctIndex]).toBe('Γ');
    }
  });
});
