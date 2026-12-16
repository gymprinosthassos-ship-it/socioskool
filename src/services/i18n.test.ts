import { describe, expect, it } from 'vitest';
import { getUIStrings, getStudyStyleMeta, normalizeLang } from './i18n';
import { getCrisisMetersMeta, getCrisisScenarios } from '../data/crisisScenarios';
import { PROJECTOR_QUIZ_EN, getProjectorDilemmas } from '../data/classroomProjectorData';
import {
  PILOT_CHECK_ITEMS,
  detectCrisisAlerts,
  evaluateCitizenArchetype,
} from '../types/crisisSim';

describe('SocioSkool 2.5 Bilingual (EL/EN) Integrity', () => {
  it('normalizes language safely and serves distinct EL and EN UI strings', () => {
    expect(normalizeLang(undefined)).toBe('el');
    expect(normalizeLang('en')).toBe('en');

    const el = getUIStrings('el');
    const en = getUIStrings('en');
    expect(el.header.studyGuide).toBe('Οδηγός Ύλης');
    expect(en.header.studyGuide).toBe('Study Guide');
    expect(en.crisisSim.newspaperMasthead).toBe('THE SCHOOL CHRONICLE');
    expect(el.crisisSim.newspaperMasthead).toBe('Η ΦΩΝΗ ΤΟΥ ΣΧΟΛΕΙΟΥ');

    const elStyles = getStudyStyleMeta('el');
    const enStyles = getStudyStyleMeta('en');
    expect(elStyles.clear.label).toBe('Καθαρή Ανάγνωση');
    expect(enStyles.clear.label).toBe('Clear Reading');
  });

  it('maintains 100% structural, ID, and meter-effect parity between EL and EN crisis scenarios', () => {
    const elScenarios = getCrisisScenarios('el');
    const enScenarios = getCrisisScenarios('en');

    expect(elScenarios).toHaveLength(10);
    expect(enScenarios).toHaveLength(10);
    expect(getCrisisMetersMeta('en')).toHaveLength(4);

    elScenarios.forEach((elS, sIdx) => {
      const enS = enScenarios[sIdx];
      expect(enS.id).toBe(elS.id);
      expect(enS.axisId).toBe(elS.axisId);
      expect(enS.moduleIds).toEqual(elS.moduleIds);
      expect(enS.skills).toHaveLength(3);
      expect(elS.skills).toHaveLength(3);
      expect(enS.trophy.id).toBe(elS.trophy.id);
      expect(enS.trophy.icon).toBe(elS.trophy.icon);
      expect(enS.trophy.color).toBe(elS.trophy.color);
      expect(enS.trophy.title.trim().length).toBeGreaterThan(3);
      expect(enS.initialMeters).toEqual(elS.initialMeters);
      expect(enS.turns).toHaveLength(5);
      expect(enS.debriefProtocol).toHaveLength(3);

      elS.turns.forEach((elTurn, tIdx) => {
        const enTurn = enS.turns[tIdx];
        expect(enTurn.id).toBe(elTurn.id);
        expect(enTurn.roundNumber).toBe(elTurn.roundNumber);
        expect(enTurn.choices).toHaveLength(3);

        elTurn.choices.forEach((elChoice, cIdx) => {
          const enChoice = enTurn.choices[cIdx];
          expect(enChoice.id).toBe(elChoice.id);
          expect(enChoice.effects).toEqual(elChoice.effects);
          expect(enChoice.label.trim().length).toBeGreaterThan(5);
          expect(enChoice.institutionalNote.trim().length).toBeGreaterThan(10);
        });
      });

      elS.debriefProtocol.forEach((elDeb, dIdx) => {
        expect(enS.debriefProtocol[dIdx].id).toBe(elDeb.id);
        expect(enS.debriefProtocol[dIdx].question.trim().length).toBeGreaterThan(10);
      });
    });
  });

  it('provides all 6 Classroom Projector dilemmas and English crisis alerts / archetypes', () => {
    const elDilemmas = getProjectorDilemmas('el');
    const enDilemmas = getProjectorDilemmas('en');
    expect(elDilemmas).toHaveLength(6);
    expect(enDilemmas).toHaveLength(6);
    expect(enDilemmas.map((d) => d.id)).toEqual(elDilemmas.map((d) => d.id));

    const alertsEn = detectCrisisAlerts({ safety: 20, rights: 20, trust: 20, budget: 20 }, 'en');
    expect(alertsEn).toHaveLength(4);
    expect(alertsEn[0].title).toContain('Data Protection Authority');

    const archEn = evaluateCitizenArchetype({ safety: 70, rights: 30, trust: 35, budget: 55 }, [], 'en');
    expect(archEn.id).toBe('authoritarian-technocrat');
    expect(archEn.title).toBe('Authoritarian Technocrat');

    expect(PILOT_CHECK_ITEMS.el).toHaveLength(3);
    expect(PILOT_CHECK_ITEMS.en).toHaveLength(3);

    expect(PROJECTOR_QUIZ_EN).toHaveLength(18);
    for (const q of PROJECTOR_QUIZ_EN) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
    }
  });
});
