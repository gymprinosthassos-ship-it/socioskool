import { describe, expect, it } from 'vitest';
import {
  applyChoiceToMeters,
  detectCrisisAlerts,
  evaluateCitizenArchetype,
} from '../types/crisisSim';
import {
  CRISIS_SCENARIOS,
  FLAGSHIP_CRISIS_SCENARIO,
  VIRAL_DEEPFAKE_SCENARIO,
  YOUTH_BUDGET_SCENARIO,
} from './crisisScenarios';
import { CIVIC_MODULES } from './modules';

describe('crisisScenarios & CrisisSimulator engine', () => {
  it('exports 10 distinct scenarios spanning all 4 axes with expected unique IDs', () => {
    expect(CRISIS_SCENARIOS).toHaveLength(10);
    expect(CRISIS_SCENARIOS.map((s) => s.id)).toEqual([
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
    ]);
    expect(new Set(CRISIS_SCENARIOS.map((s) => s.id)).size).toBe(10);
    expect(CRISIS_SCENARIOS).toContain(FLAGSHIP_CRISIS_SCENARIO);
    expect(CRISIS_SCENARIOS).toContain(YOUTH_BUDGET_SCENARIO);
    expect(CRISIS_SCENARIOS).toContain(VIRAL_DEEPFAKE_SCENARIO);

    const coveredAxes = new Set(CRISIS_SCENARIOS.map((s) => s.axisId));
    expect(coveredAxes).toEqual(new Set(['AXIS-1', 'AXIS-2', 'AXIS-3', 'AXIS-4']));
  });

  it('links every scenario to valid curriculum modules, 3 skills, and a unique trophy', () => {
    const validModuleIds = new Set(CIVIC_MODULES.map((m) => m.id));
    const seenTrophyIds = new Set<string>();

    for (const scenario of CRISIS_SCENARIOS) {
      expect(scenario.axisLabel.trim().length).toBeGreaterThan(5);
      expect(scenario.moduleLabel.trim().length).toBeGreaterThan(5);
      expect(scenario.moduleIds.length).toBeGreaterThanOrEqual(1);
      for (const modId of scenario.moduleIds) {
        expect(validModuleIds.has(modId)).toBe(true);
      }

      expect(scenario.skills).toHaveLength(3);
      for (const skill of scenario.skills) {
        expect(skill.trim().length).toBeGreaterThan(3);
      }

      expect(seenTrophyIds.has(scenario.trophy.id)).toBe(false);
      seenTrophyIds.add(scenario.trophy.id);
      expect(scenario.trophy.title.trim().length).toBeGreaterThan(3);
      expect(scenario.trophy.icon.trim().length).toBeGreaterThan(0);
      expect(scenario.trophy.color).toContain('from-');
    }
  });

  it('defines 5 turns x 3 real-tradeoff choices, unique choice IDs, and 3 RFCDC debrief questions for every scenario', () => {
    const globalChoiceIds = new Set<string>();

    for (const scenario of CRISIS_SCENARIOS) {
      expect(scenario.turns).toHaveLength(5);
      const scenarioChoiceIds = new Set<string>();

      for (const turn of scenario.turns) {
        expect(turn.choices).toHaveLength(3);
        for (const choice of turn.choices) {
          expect(scenarioChoiceIds.has(choice.id)).toBe(false);
          expect(globalChoiceIds.has(choice.id)).toBe(false);
          scenarioChoiceIds.add(choice.id);
          globalChoiceIds.add(choice.id);

          const deltas = Object.values(choice.effects).filter(
            (v): v is number => v !== undefined && v !== 0
          );
          // Real tradeoffs: every choice impacts >= 2 meters and includes both gain and cost
          expect(deltas.length).toBeGreaterThanOrEqual(2);
          expect(deltas.some((d) => d > 0)).toBe(true);
          expect(deltas.some((d) => d < 0)).toBe(true);
        }
      }

      expect(scenario.debriefProtocol).toHaveLength(3);
      for (const debrief of scenario.debriefProtocol) {
        expect(debrief.rfcdcCompetence).toContain('RFCDC');
        expect(debrief.question.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('clamps meter values strictly between 0 and 100', () => {
    const maxed = applyChoiceToMeters(
      { safety: 90, rights: 10, trust: 50, budget: 95 },
      { safety: 30, rights: -40, trust: 0, budget: 20 }
    );
    expect(maxed).toEqual({ safety: 100, rights: 0, trust: 50, budget: 100 });
  });

  it('triggers institutional crisis alerts when any meter drops to <= 25', () => {
    expect(detectCrisisAlerts({ safety: 50, rights: 50, trust: 50, budget: 50 })).toHaveLength(0);

    const alerts = detectCrisisAlerts({ safety: 60, rights: 20, trust: 25, budget: 50 });
    expect(alerts.map((a) => a.meterId)).toEqual(['rights', 'trust']);
  });

  it('evaluates all 5 distinct citizen archetypes cleanly', () => {
    expect(
      evaluateCitizenArchetype({ safety: 20, rights: 20, trust: 30, budget: 40 }, []).id
    ).toBe('institutional-crisis');

    expect(
      evaluateCitizenArchetype({ safety: 80, rights: 30, trust: 35, budget: 50 }, []).id
    ).toBe('authoritarian-technocrat');

    expect(
      evaluateCitizenArchetype({ safety: 60, rights: 75, trust: 70, budget: 50 }, []).id
    ).toBe('rule-of-law-defender');

    expect(
      evaluateCitizenArchetype({ safety: 55, rights: 50, trust: 55, budget: 75 }, []).id
    ).toBe('pragmatic-economist');

    expect(
      evaluateCitizenArchetype({ safety: 60, rights: 58, trust: 60, budget: 55 }, []).id
    ).toBe('democratic-balancer');
  });
});
