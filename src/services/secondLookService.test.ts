// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  SECOND_LOOK_EVENT,
  getDueSecondLookItems,
  getLocalDateKey,
  getSecondLookStats,
  loadSecondLookItems,
  recordReviewOutcome,
  recordWrongAnswer,
  resolveSecondLookQuestion,
  saveSecondLookItems,
} from './secondLookService';
import { CIVIC_MODULES } from '../data/modules';
import { MODULE_FINAL_EXERCISES } from '../data/modules/moduleExercises';

describe('secondLookService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('records wrong answers in box 1 due today and increments wrongCount on repeats', () => {
    const listener = vi.fn();
    window.addEventListener(SECOND_LOOK_EVENT, listener);

    const first = recordWrongAnswer('MOD-01', 'q-01-1');
    expect(first).toHaveLength(1);
    expect(first[0]).toMatchObject({
      key: 'MOD-01::q-01-1',
      moduleId: 'MOD-01',
      questionId: 'q-01-1',
      box: 1,
      nextDueAt: getLocalDateKey(0),
      wrongCount: 1,
      streak: 0,
    });
    expect(listener).toHaveBeenCalledTimes(1);

    const second = recordWrongAnswer('MOD-01', 'q-01-1');
    expect(second).toHaveLength(1);
    expect(second[0].wrongCount).toBe(2);
    expect(second[0].box).toBe(1);
    expect(second[0].streak).toBe(0);

    window.removeEventListener(SECOND_LOOK_EVENT, listener);
  });

  it('promotes items through box 1 -> 2 -> 3 and removes mastered items', () => {
    recordWrongAnswer('MOD-01', 'q-01-1');
    const key = 'MOD-01::q-01-1';

    const afterBox1 = recordReviewOutcome(key, true);
    expect(afterBox1[0].box).toBe(2);
    expect(afterBox1[0].nextDueAt).toBe(getLocalDateKey(1));
    expect(afterBox1[0].streak).toBe(1);

    const afterBox2 = recordReviewOutcome(key, true);
    expect(afterBox2[0].box).toBe(3);
    expect(afterBox2[0].nextDueAt).toBe(getLocalDateKey(3));
    expect(afterBox2[0].streak).toBe(2);

    const afterBox3 = recordReviewOutcome(key, true);
    expect(afterBox3).toHaveLength(0);
    expect(loadSecondLookItems()).toHaveLength(0);
  });

  it('demotes an item back to box 1 on a wrong review answer', () => {
    recordWrongAnswer('MOD-02', 'q-02-1');
    const key = 'MOD-02::q-02-1';
    recordReviewOutcome(key, true); // -> box 2

    const demoted = recordReviewOutcome(key, false);
    expect(demoted[0]).toMatchObject({
      key,
      box: 1,
      nextDueAt: getLocalDateKey(0),
      wrongCount: 2,
      streak: 0,
    });
  });

  it('caps due items to 3 in calm mode and sorts by box asc then wrongCount desc', () => {
    saveSecondLookItems([
      {
        key: 'MOD-01::q1',
        moduleId: 'MOD-01',
        questionId: 'q1',
        box: 2,
        nextDueAt: getLocalDateKey(0),
        wrongCount: 5,
        streak: 1,
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
      {
        key: 'MOD-01::q2',
        moduleId: 'MOD-01',
        questionId: 'q2',
        box: 1,
        nextDueAt: getLocalDateKey(-1),
        wrongCount: 1,
        streak: 0,
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
      {
        key: 'MOD-01::q3',
        moduleId: 'MOD-01',
        questionId: 'q3',
        box: 1,
        nextDueAt: getLocalDateKey(0),
        wrongCount: 4,
        streak: 0,
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
      {
        key: 'MOD-01::q4',
        moduleId: 'MOD-01',
        questionId: 'q4',
        box: 1,
        nextDueAt: getLocalDateKey(0),
        wrongCount: 2,
        streak: 0,
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
      {
        key: 'MOD-01::future',
        moduleId: 'MOD-01',
        questionId: 'future',
        box: 2,
        nextDueAt: getLocalDateKey(2),
        wrongCount: 9,
        streak: 1,
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
    ]);

    const standardDue = getDueSecondLookItems('standard');
    expect(standardDue.map((i) => i.key)).toEqual([
      'MOD-01::q3',
      'MOD-01::q4',
      'MOD-01::q2',
      'MOD-01::q1',
    ]);

    const calmDue = getDueSecondLookItems('calm');
    expect(calmDue).toHaveLength(3);
    expect(calmDue.map((i) => i.key)).toEqual(['MOD-01::q3', 'MOD-01::q4', 'MOD-01::q2']);

    expect(getSecondLookStats()).toEqual({ dueCount: 4, totalCount: 5 });
  });

  it('resolves questions from CIVIC_MODULES and MODULE_FINAL_EXERCISES', () => {
    const firstMod = CIVIC_MODULES[0];
    const modQuestion = firstMod.quiz[0];
    const resolvedMod = resolveSecondLookQuestion({
      key: `${firstMod.id}::${modQuestion.id}`,
      moduleId: firstMod.id,
      questionId: modQuestion.id,
      box: 1,
      nextDueAt: getLocalDateKey(0),
      wrongCount: 1,
      streak: 0,
      updatedAt: '',
    });
    expect(resolvedMod).toEqual({
      moduleTitle: firstMod.title,
      question: modQuestion,
    });

    const finalQuizList = MODULE_FINAL_EXERCISES[firstMod.id]?.quiz ?? [];
    const finalOnlyQuestion =
      finalQuizList.find((fq) => !firstMod.quiz.some((mq) => mq.id === fq.id)) ??
      finalQuizList[0];
    const resolvedFinal = resolveSecondLookQuestion({
      key: `${firstMod.id}::${finalOnlyQuestion.id}`,
      moduleId: firstMod.id,
      questionId: finalOnlyQuestion.id,
      box: 1,
      nextDueAt: getLocalDateKey(0),
      wrongCount: 1,
      streak: 0,
      updatedAt: '',
    });
    expect(resolvedFinal).not.toBeNull();
    expect(resolvedFinal?.moduleTitle).toBe(firstMod.title);
    expect(resolvedFinal?.question.id).toBe(finalOnlyQuestion.id);

    const missing = resolveSecondLookQuestion({
      key: 'MOD-99::missing',
      moduleId: 'MOD-99',
      questionId: 'missing',
      box: 1,
      nextDueAt: getLocalDateKey(0),
      wrongCount: 1,
      streak: 0,
      updatedAt: '',
    });
    expect(missing).toBeNull();
  });
});
