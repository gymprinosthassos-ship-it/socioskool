import type { ModuleFinalExercises } from '../../types';
import { MODULE_EXERCISES_PART_1 } from './moduleExercisesPart1';
import { MODULE_EXERCISES_PART_2 } from './moduleExercisesPart2';

export const MODULE_FINAL_EXERCISES: Record<string, ModuleFinalExercises> = {
  ...MODULE_EXERCISES_PART_1,
  ...MODULE_EXERCISES_PART_2,
};
