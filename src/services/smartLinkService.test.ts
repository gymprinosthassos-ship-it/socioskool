// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import {
  STYLE_META,
  STUDY_STYLE_ORDER,
  buildSmartLinkUrl,
  getStyleAccessibilityPatch,
  parseSmartLinkFromUrl,
} from './smartLinkService';

describe('smartLinkService', () => {
  it('defines metadata for all 4 study styles in order', () => {
    expect(STUDY_STYLE_ORDER).toEqual(['standard', 'clear', 'calm', 'simple']);
    for (const style of STUDY_STYLE_ORDER) {
      expect(STYLE_META[style].id).toBe(style);
      expect(STYLE_META[style].label.length).toBeGreaterThan(0);
      expect(STYLE_META[style].highlights.length).toBeGreaterThan(0);
    }
  });

  it('builds and parses round-trip URLs for a module with lock=1 and note', () => {
    const url = buildSmartLinkUrl(
      {
        view: 'module-view',
        moduleId: 'MOD-04',
        style: 'clear',
        locked: true,
        teacherNote: 'Διάβασε την εισαγωγή και το βήμα 2.',
      },
      'https://socioskool.vercel.app'
    );

    const parsed = parseSmartLinkFromUrl(new URL(url).search);
    expect(parsed).toEqual({
      view: 'module-view',
      moduleId: 'MOD-04',
      style: 'clear',
      locked: true,
      teacherNote: 'Διάβασε την εισαγωγή και το βήμα 2.',
    });
  });

  it('builds and parses round-trip URLs for a crisis scenario', () => {
    const url = buildSmartLinkUrl(
      {
        view: 'crisis-sim',
        scenarioId: 'youth-budget-50k',
        style: 'calm',
        language: 'en',
        locked: true,
        teacherNote: 'Συζητήστε σε ομάδες των 3.',
      },
      'https://socioskool.vercel.app'
    );

    const parsed = parseSmartLinkFromUrl(new URL(url).search);
    expect(parsed).toEqual({
      view: 'crisis-sim',
      scenarioId: 'youth-budget-50k',
      style: 'calm',
      language: 'en',
      locked: true,
      teacherNote: 'Συζητήστε σε ομάδες των 3.',
    });
  });

  it('returns null when no relevant smart link query params are present', () => {
    expect(parseSmartLinkFromUrl('')).toBeNull();
    expect(parseSmartLinkFromUrl('?utm_source=classroom&foo=bar')).toBeNull();
  });

  it('falls back safely on invalid view/style, supports lock=true, and caps note at 160 chars', () => {
    const longNote = 'Α'.repeat(200);
    const parsed = parseSmartLinkFromUrl(
      `?view=unknown-view&style=neon&lock=true&module=MOD-02&note=${encodeURIComponent(longNote)}`
    );

    expect(parsed).toEqual({
      style: 'standard',
      moduleId: 'MOD-02',
      locked: true,
      teacherNote: 'Α'.repeat(160),
    });
    expect(parsed?.view).toBeUndefined();
  });

  it('returns the expected accessibility patches for each study style', () => {
    expect(getStyleAccessibilityPatch('standard')).toEqual({
      studyStyle: 'standard',
      dyslexiaFont: false,
      fontSize: 'normal',
    });
    expect(getStyleAccessibilityPatch('clear')).toEqual({
      studyStyle: 'clear',
      dyslexiaFont: true,
      fontSize: 'large',
    });
    expect(getStyleAccessibilityPatch('calm')).toEqual({
      studyStyle: 'calm',
      dyslexiaFont: false,
      soundEnabled: false,
      fontSize: 'normal',
    });
    expect(getStyleAccessibilityPatch('simple')).toEqual({
      studyStyle: 'simple',
      dyslexiaFont: true,
      fontSize: 'xlarge',
      ttsEnabled: true,
    });
  });
});
