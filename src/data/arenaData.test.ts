import { describe, expect, it } from 'vitest';
import { CONSTITUTION_10_ARTICLES, WORD_GUESS_ITEMS } from './arenaData';

describe('Arena datasets integrity', () => {
  it('contains 10 items in each unique arena exercise set', () => {
    expect(CONSTITUTION_10_ARTICLES).toHaveLength(10);
    expect(WORD_GUESS_ITEMS).toHaveLength(10);
  });
});
