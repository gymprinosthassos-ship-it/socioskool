import { useEffect, useState } from 'react';
import type { AppLanguage } from '../types';
import type { CrisisMeterMeta, CrisisScenario } from '../types/crisisSim';
import { CRISIS_METERS_META, CRISIS_SCENARIOS } from './crisisScenariosEl';

interface LocalizedScenarioPack {
  scenarios: CrisisScenario[];
  metersMeta: CrisisMeterMeta[];
}

let cachedEnPack: LocalizedScenarioPack | null = null;
let inflightEnPromise: Promise<LocalizedScenarioPack> | null = null;

export async function loadCrisisScenarios(lang: AppLanguage = 'el'): Promise<LocalizedScenarioPack> {
  if (lang !== 'en') {
    return {
      scenarios: CRISIS_SCENARIOS,
      metersMeta: CRISIS_METERS_META,
    };
  }
  if (cachedEnPack) {
    return cachedEnPack;
  }
  if (!inflightEnPromise) {
    inflightEnPromise = import('./crisisScenariosEn').then((mod) => {
      cachedEnPack = {
        scenarios: mod.CRISIS_SCENARIOS_EN,
        metersMeta: mod.CRISIS_METERS_META_EN,
      };
      return cachedEnPack;
    });
  }
  return inflightEnPromise;
}

export function useLocalizedCrisisScenarios(lang: AppLanguage = 'el'): LocalizedScenarioPack {
  const [pack, setPack] = useState<LocalizedScenarioPack>(() => {
    if (lang === 'en' && cachedEnPack) {
      return cachedEnPack;
    }
    return {
      scenarios: CRISIS_SCENARIOS,
      metersMeta: CRISIS_METERS_META,
    };
  });

  useEffect(() => {
    let active = true;
    if (lang !== 'en') {
      setPack({
        scenarios: CRISIS_SCENARIOS,
        metersMeta: CRISIS_METERS_META,
      });
      return () => {
        active = false;
      };
    }

    if (cachedEnPack) {
      setPack(cachedEnPack);
      return () => {
        active = false;
      };
    }

    void loadCrisisScenarios('en').then((enPack) => {
      if (active) {
        setPack(enPack);
      }
    });

    return () => {
      active = false;
    };
  }, [lang]);

  return pack;
}
