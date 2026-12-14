import type { ModuleData } from '../../types';
import { AXIS_1_MODULES } from './axis1Modules';
import { AXIS_2_MODULES } from './axis2Modules';
import { AXIS_3_MODULES } from './axis3Modules';
import { AXIS_4_MODULES } from './axis4Modules';

export const CIVIC_MODULES: ModuleData[] = [
  ...AXIS_1_MODULES,
  ...AXIS_2_MODULES,
  ...AXIS_3_MODULES,
  ...AXIS_4_MODULES,
];

export const ALL_CIVIC_MODULES = CIVIC_MODULES;
