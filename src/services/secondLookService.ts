import type { QuizQuestion, SecondLookItem, StudyStyle } from '../types';
import { CIVIC_MODULES } from '../data/modules';
import { MODULE_FINAL_EXERCISES } from '../data/modules/moduleExercises';

const SECOND_LOOK_STORAGE_KEY = 'socioskool_second_look_v1';
export const SECOND_LOOK_EVENT = 'socioskool:secondlook-updated';

const CALM_MODE_REVIEW_CAP = 3;

export function getLocalDateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function makeItemKey(moduleId: string, questionId: string): string {
  return `${moduleId}::${questionId}`;
}

export function loadSecondLookItems(): SecondLookItem[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SECOND_LOOK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SecondLookItem[]) : [];
  } catch {
    return [];
  }
}

export function saveSecondLookItems(items: SecondLookItem[]): void {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(SECOND_LOOK_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent(SECOND_LOOK_EVENT));
  }
}

export function recordWrongAnswer(moduleId: string, questionId: string): SecondLookItem[] {
  const items = loadSecondLookItems();
  const key = makeItemKey(moduleId, questionId);
  const today = getLocalDateKey(0);
  const nowIso = new Date().toISOString();

  const existingIndex = items.findIndex((item) => item.key === key);
  let nextItems: SecondLookItem[];

  if (existingIndex >= 0) {
    nextItems = items.map((item, idx) =>
      idx === existingIndex
        ? {
            ...item,
            box: 1,
            nextDueAt: today,
            wrongCount: item.wrongCount + 1,
            streak: 0,
            updatedAt: nowIso,
          }
        : item
    );
  } else {
    const created: SecondLookItem = {
      key,
      moduleId,
      questionId,
      box: 1,
      nextDueAt: today,
      wrongCount: 1,
      streak: 0,
      updatedAt: nowIso,
    };
    nextItems = [...items, created];
  }

  saveSecondLookItems(nextItems);
  return nextItems;
}

export function recordReviewOutcome(key: string, correct: boolean): SecondLookItem[] {
  const items = loadSecondLookItems();
  const target = items.find((item) => item.key === key);
  if (!target) return items;

  const nowIso = new Date().toISOString();
  let nextItems: SecondLookItem[];

  if (correct) {
    if (target.box === 3) {
      // Mastered: remove from spaced repetition queue
      nextItems = items.filter((item) => item.key !== key);
    } else {
      const nextBox: 2 | 3 = target.box === 1 ? 2 : 3;
      const offsetDays = nextBox === 2 ? 1 : 3;
      nextItems = items.map((item) =>
        item.key === key
          ? {
              ...item,
              box: nextBox,
              nextDueAt: getLocalDateKey(offsetDays),
              streak: item.streak + 1,
              updatedAt: nowIso,
            }
          : item
      );
    }
  } else {
    nextItems = items.map((item) =>
      item.key === key
        ? {
            ...item,
            box: 1,
            nextDueAt: getLocalDateKey(0),
            wrongCount: item.wrongCount + 1,
            streak: 0,
            updatedAt: nowIso,
          }
        : item
    );
  }

  saveSecondLookItems(nextItems);
  return nextItems;
}

export function getDueSecondLookItems(studyStyle?: StudyStyle): SecondLookItem[] {
  const today = getLocalDateKey(0);
  const due = loadSecondLookItems()
    .filter((item) => item.nextDueAt <= today)
    .sort((a, b) => {
      if (a.box !== b.box) return a.box - b.box;
      return b.wrongCount - a.wrongCount;
    });

  if (studyStyle === 'calm') {
    return due.slice(0, CALM_MODE_REVIEW_CAP);
  }
  return due;
}

export function getSecondLookStats(): { dueCount: number; totalCount: number } {
  const items = loadSecondLookItems();
  const today = getLocalDateKey(0);
  const dueCount = items.filter((item) => item.nextDueAt <= today).length;
  return { dueCount, totalCount: items.length };
}

export function resolveSecondLookQuestion(
  item: SecondLookItem
): { moduleTitle: string; question: QuizQuestion } | null {
  const mod = CIVIC_MODULES.find((m) => m.id === item.moduleId);
  if (!mod) return null;

  const moduleQuestion = mod.quiz.find((q) => q.id === item.questionId);
  if (moduleQuestion) {
    return { moduleTitle: mod.title, question: moduleQuestion };
  }

  const finalQuestion = MODULE_FINAL_EXERCISES[item.moduleId]?.quiz?.find(
    (q) => q.id === item.questionId
  );
  if (finalQuestion) {
    return { moduleTitle: mod.title, question: finalQuestion };
  }

  return null;
}
