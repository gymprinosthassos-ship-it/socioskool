import { describe, expect, it } from 'vitest';
import {
  SOLON_CURATED_FAQS,
  getAllGlossaryItems,
  getAllStudyFaqs,
  normalizeGreek,
  searchStudyGuide,
  tokenizeGreek,
} from './solonKnowledge';

describe('solonKnowledge (Study Guide & Glossary)', () => {
  it('normalizes Greek accents and final sigma consistently', () => {
    expect(normalizeGreek('Σύνταγμα της Ελλάδος')).toBe('συνταγμα τησ ελλαδοσ');
  });

  it('tokenizes Greek text while stripping punctuation', () => {
    expect(tokenizeGreek('Τι είναι η Ε.Ε.;')).toEqual(['τι', 'ειναι', 'η', 'ε', 'ε']);
  });

  it('returns all 71 study FAQs (11 curated + 60 comprehension)', () => {
    expect(SOLON_CURATED_FAQS).toHaveLength(11);
    const allFaqs = getAllStudyFaqs();
    expect(allFaqs).toHaveLength(71);
    expect(allFaqs.filter((f) => f.isKeyQuestion)).toHaveLength(11);
    expect(allFaqs.filter((f) => !f.isKeyQuestion)).toHaveLength(60);
  });

  it('extracts glossary items from all 12 modules', () => {
    const glossary = getAllGlossaryItems();
    expect(glossary.length).toBeGreaterThanOrEqual(36);
    const moduleIds = new Set(glossary.map((g) => g.moduleId));
    expect(moduleIds.size).toBe(12);
  });

  it('returns all items or module-scoped items when query is empty', () => {
    const all = searchStudyGuide('   ');
    expect(all.faqs).toHaveLength(71);
    expect(all.glossary.length).toBeGreaterThanOrEqual(36);

    const mod4 = searchStudyGuide('', 'MOD-04');
    expect(mod4.faqs.length).toBeGreaterThan(0);
    expect(mod4.faqs.every((f) => f.moduleId === 'MOD-04')).toBe(true);
    expect(mod4.glossary.every((g) => g.moduleId === 'MOD-04')).toBe(true);
  });

  it('finds the 17-years-old MOD-08 FAQ for inflected voting age queries', () => {
    const res1 = searchStudyGuide('σε ποια ηλικία μπορω να ψηφίσω?');
    expect(res1.faqs.length).toBeGreaterThan(0);
    expect(res1.faqs[0].moduleId).toBe('MOD-08');
    expect(res1.faqs[0].answer).toContain('17');

    const res2 = searchStudyGuide('ψηφίσω');
    expect(res2.faqs.some((f) => f.moduleId === 'MOD-08' && f.answer.includes('17'))).toBe(true);

    const res3 = searchStudyGuide('17');
    expect(res3.faqs.some((f) => f.moduleId === 'MOD-08' && f.answer.includes('17'))).toBe(true);
  });

  it('finds MOD-04 for Σύνταγμα and MOD-03 for στερεότυπο', () => {
    const constitution = searchStudyGuide('Σύνταγμα');
    expect(constitution.faqs.some((f) => f.moduleId === 'MOD-04')).toBe(true);
    expect(constitution.glossary.some((g) => g.moduleId === 'MOD-04' || g.moduleId === 'MOD-05')).toBe(true);

    const stereotype = searchStudyGuide('στερεότυπο');
    expect(stereotype.faqs.some((f) => f.moduleId === 'MOD-03')).toBe(true);
    expect(stereotype.glossary.some((g) => g.moduleId === 'MOD-03')).toBe(true);
  });

  it('handles Ε.Ε. acronym queries accurately', () => {
    const eu = searchStudyGuide('Τι είναι η Ε.Ε.;');
    expect(eu.faqs.some((f) => f.moduleId === 'MOD-10')).toBe(true);
  });

  it('returns 0 matches cleanly for profanity, off-topic sports, and gibberish', () => {
    expect(searchStudyGuide('σκατά')).toEqual({ faqs: [], glossary: [] });
    expect(searchStudyGuide('Champions League')).toEqual({ faqs: [], glossary: [] });
    expect(searchStudyGuide('ασδφγκλ')).toEqual({ faqs: [], glossary: [] });
    expect(searchStudyGuide('...?!')).toEqual({ faqs: [], glossary: [] });
  });

  it('handles filler-only queries gracefully without false-positive substring matches', () => {
    const onlyParticles = searchStudyGuide('ο η το');
    expect(onlyParticles.faqs.length).toBeLessThan(71);
  });
});
