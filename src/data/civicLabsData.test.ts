import { describe, expect, it } from 'vitest';
import { getCivicLabsMeta } from '../types/civicLabs';
import { CIVIC_MODULES } from './modules';
import {
  BUDGET_CATEGORIES,
  CITIZEN_FACTIONS,
  COURTROOM_CASES,
  DEFAULT_MUNICIPAL_ALLOCATIONS,
  FACT_CHECK_POSTS,
  MUNICIPAL_SHOCK_EVENTS,
  RIGHTS_ADVISORS,
  RIGHTS_DESK_CASES,
  evaluateMunicipalBudget,
} from './civicLabsData';

describe('civicLabsData & 4 Interactive Labs integrity', () => {
  it('defines 4 bilingual Lab metadata records linked cleanly to curriculum modules & 3 skills each', () => {
    const validMods = new Set(CIVIC_MODULES.map((m) => m.id));
    const elMeta = getCivicLabsMeta('el');
    const enMeta = getCivicLabsMeta('en');

    expect(elMeta).toHaveLength(4);
    expect(enMeta).toHaveLength(4);
    expect(elMeta.map((m) => m.id)).toEqual(enMeta.map((m) => m.id));

    for (let i = 0; i < elMeta.length; i++) {
      expect(elMeta[i].moduleIds.length).toBeGreaterThanOrEqual(1);
      for (const modId of elMeta[i].moduleIds) {
        expect(validMods.has(modId)).toBe(true);
      }
      expect(elMeta[i].skills).toHaveLength(3);
      expect(enMeta[i].skills).toHaveLength(3);
      expect(elMeta[i].trophyTitle.trim().length).toBeGreaterThan(3);
      expect(enMeta[i].trophyTitle.trim().length).toBeGreaterThan(3);
    }
  });

  it('validates all 8 Rights Triage Desk cases against Constitutional Article Advisors', () => {
    const advisorIds = new Set(RIGHTS_ADVISORS.map((a) => a.id));
    expect(RIGHTS_ADVISORS).toHaveLength(6);
    expect(RIGHTS_DESK_CASES).toHaveLength(8);

    const constitutionalCount = RIGHTS_DESK_CASES.filter((c) => c.isConstitutionalRight).length;
    const privateCount = RIGHTS_DESK_CASES.filter((c) => !c.isConstitutionalRight).length;
    expect(constitutionalCount).toBe(6);
    expect(privateCount).toBe(2);

    for (const c of RIGHTS_DESK_CASES) {
      if (c.isConstitutionalRight) {
        expect(c.advisorId).not.toBeNull();
        expect(advisorIds.has(c.advisorId!)).toBe(true);
      } else {
        expect(c.advisorId).toBeNull();
      }
      expect(c.complaint.el.length).toBeGreaterThan(15);
      expect(c.complaint.en.length).toBeGreaterThan(15);
    }
  });

  it('validates all 6 Fact-Check Desk posts with 3 clues and valid actions', () => {
    expect(FACT_CHECK_POSTS).toHaveLength(6);
    for (const p of FACT_CHECK_POSTS) {
      expect(['publish', 'flag', 'reject']).toContain(p.correctAction);
      expect(p.sourceClue.el.length).toBeGreaterThan(10);
      expect(p.sourceClue.en.length).toBeGreaterThan(10);
      expect(p.manipulationClue.el.length).toBeGreaterThan(10);
      expect(p.crossCheckClue.en.length).toBeGreaterThan(10);
    }
  });

  it('evaluates Municipal Pie budgets accurately for balanced resilience vs zero-reserve deficit', () => {
    expect(BUDGET_CATEGORIES).toHaveLength(6);
    expect(CITIZEN_FACTIONS).toHaveLength(4);
    expect(MUNICIPAL_SHOCK_EVENTS).toHaveLength(3);

    const balanced = evaluateMunicipalBudget(DEFAULT_MUNICIPAL_ALLOCATIONS, 'heatwave-42c');
    expect(balanced.totalAllocated).toBe(100);
    expect(balanced.survivedCrisis).toBe(true);
    expect(balanced.deficitAmount).toBe(0);
    expect(['A', 'B']).toContain(balanced.ratingGrade);

    const zeroReserve = evaluateMunicipalBudget(
      {
        schools: 30,
        accessibility: 20,
        climate: 5,
        culture: 30,
        safety: 15,
        reserve: 0,
      },
      'heatwave-42c'
    );
    expect(zeroReserve.totalAllocated).toBe(100);
    expect(zeroReserve.survivedCrisis).toBe(false);
    expect(zeroReserve.deficitAmount).toBeGreaterThan(0);
  });

  it('validates all 4 Classroom Judge cases with 2 briefs, 2 exhibits, 3 rulings, and 3 rationales', () => {
    expect(COURTROOM_CASES).toHaveLength(4);
    for (const c of COURTROOM_CASES) {
      expect(c.evidenceCards).toHaveLength(2);
      expect(c.rulings).toHaveLength(3);
      expect(c.rationales).toHaveLength(3);
      expect(c.rulings.some((r) => r.id === c.recommendedRulingId)).toBe(true);
      expect(c.rationales.some((r) => r.id === c.recommendedRationaleId)).toBe(true);
      expect(c.realJurisprudence.el.length).toBeGreaterThan(20);
      expect(c.realJurisprudence.en.length).toBeGreaterThan(20);
    }
  });
});
