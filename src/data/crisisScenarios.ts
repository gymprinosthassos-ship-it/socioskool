import type { AppLanguage } from '../types';
import type { CrisisMeterMeta, CrisisScenario } from '../types/crisisSim';
import {
  CRISIS_METERS_META,
  CRISIS_SCENARIOS,
  FLAGSHIP_CRISIS_SCENARIO,
  VIRAL_DEEPFAKE_SCENARIO,
  YOUTH_BUDGET_SCENARIO,
} from './crisisScenariosEl';
import { CRISIS_METERS_META_EN, CRISIS_SCENARIOS_EN } from './crisisScenariosEn';

export {
  CRISIS_METERS_META,
  CRISIS_SCENARIOS,
  FLAGSHIP_CRISIS_SCENARIO,
  VIRAL_DEEPFAKE_SCENARIO,
  YOUTH_BUDGET_SCENARIO,
};

export function getCrisisMetersMeta(lang: AppLanguage = 'el'): CrisisMeterMeta[] {
  return lang === 'en' ? CRISIS_METERS_META_EN : CRISIS_METERS_META;
}

export function getCrisisScenarios(lang: AppLanguage = 'el'): CrisisScenario[] {
  return lang === 'en' ? CRISIS_SCENARIOS_EN : CRISIS_SCENARIOS;
}
