import type {
  AccessibilitySettings,
  AppLanguage,
  SmartLinkConfig,
  StudyStyle,
  ViewMode,
} from '../types';

export interface StudyStyleMeta {
  id: StudyStyle;
  label: string;
  shortLabel: string;
  emoji: string;
  description: string;
  highlights: string[];
}

export const STUDY_STYLE_ORDER: StudyStyle[] = ['standard', 'clear', 'calm', 'simple'];

export const STYLE_META: Record<StudyStyle, StudyStyleMeta> = {
  standard: {
    id: 'standard',
    label: 'Πλήρης Εξερεύνηση',
    shortLabel: 'Πλήρης',
    emoji: '🧭',
    description: 'Κλασική μελέτη με όλες τις δραστηριότητες',
    highlights: [
      'Κανονικό μέγεθος γραμματοσειράς',
      'Όλες οι διαδραστικές δραστηριότητες & ήχοι',
      'Ελεύθερη πλοήγηση στην ύλη',
    ],
  },
  clear: {
    id: 'clear',
    label: 'Καθαρή Ανάγνωση',
    shortLabel: 'Καθαρή',
    emoji: '📖',
    description:
      'Κρεμ φόντο, ελληνική γραμματοσειρά Noto Sans, μεγάλα διαστήματα (ιδανικό για δυσλεξία/ΔΕΠΥ)',
    highlights: [
      'Γραμματοσειρά Noto Sans με αυξημένα διαστήματα',
      'Μεγαλύτερο μέγεθος κειμένου',
      'Ξεκούραστη οπτική αντίθεση',
    ],
  },
  calm: {
    id: 'calm',
    label: 'Ήρεμο Βήμα-Βήμα',
    shortLabel: 'Ήρεμο',
    emoji: '🌿',
    description:
      'Ήρεμη διάταξη, χωρίς κομφετί ή έντονους ήχους, μειωμένο φορτίο επανάληψης (ιδανικό για ΔΑΦ/TEACCH)',
    highlights: [
      'Χωρίς ήχους και κομφετί',
      'Έως 3 ερωτήσεις επανάληψης τη φορά',
      'Προβλέψιμη, ήρεμη ροή βήμα-βήμα',
    ],
  },
  simple: {
    id: 'simple',
    label: 'Με Απλά Λόγια',
    shortLabel: 'Απλά Λόγια',
    emoji: '✨',
    description: 'Μεγαλύτερα γράμματα, άνετα πλήκτρα & φωνητική ανάγνωση',
    highlights: [
      'Πολύ μεγάλα γράμματα & Noto Sans',
      'Ενεργοποιημένη φωνητική ανάγνωση (TTS)',
      'Ευρύχωρα και άνετα κουμπιά',
    ],
  },
};

const VALID_VIEWS: readonly ViewMode[] = [
  'modules',
  'module-view',
  'crisis-sim',
  'textbooks',
  'exercises',
  'learning-path',
];

const MAX_NOTE_LENGTH = 160;

export function getStyleAccessibilityPatch(style: StudyStyle): Partial<AccessibilitySettings> {
  switch (style) {
    case 'clear':
      return { studyStyle: 'clear', dyslexiaFont: true, fontSize: 'large' };
    case 'calm':
      return { studyStyle: 'calm', dyslexiaFont: false, soundEnabled: false, fontSize: 'normal' };
    case 'simple':
      return { studyStyle: 'simple', dyslexiaFont: true, fontSize: 'xlarge', ttsEnabled: true };
    case 'standard':
    default:
      return { studyStyle: 'standard', dyslexiaFont: false, fontSize: 'normal' };
  }
}

export function parseSmartLinkFromUrl(search?: string): SmartLinkConfig | null {
  const rawSearch =
    search !== undefined
      ? search
      : typeof window !== 'undefined'
        ? window.location.search
        : '';

  if (!rawSearch) return null;

  const params = new URLSearchParams(rawSearch.startsWith('?') ? rawSearch.slice(1) : rawSearch);

  const trackedKeys = ['view', 'module', 'scenario', 'lab', 'style', 'lang', 'lock', 'note'] as const;
  const hasAnyParam = trackedKeys.some((key) => {
    const val = params.get(key);
    return val !== null && val.trim() !== '';
  });

  if (!hasAnyParam) return null;

  const rawView = params.get('view')?.trim();
  const view = VALID_VIEWS.includes(rawView as ViewMode) ? (rawView as ViewMode) : undefined;

  const moduleId = params.get('module')?.trim() || undefined;
  const scenarioId = params.get('scenario')?.trim() || undefined;
  const labId = params.get('lab')?.trim() || undefined;

  const rawStyle = params.get('style')?.trim();
  const style: StudyStyle = STUDY_STYLE_ORDER.includes(rawStyle as StudyStyle)
    ? (rawStyle as StudyStyle)
    : 'standard';

  const rawLang = params.get('lang')?.trim().toLowerCase();
  const language: AppLanguage | undefined =
    rawLang === 'el' || rawLang === 'en' ? rawLang : undefined;

  const rawLock = params.get('lock')?.trim().toLowerCase();
  const locked = rawLock === '1' || rawLock === 'true' ? true : undefined;

  const rawNote = params.get('note')?.trim();
  const teacherNote = rawNote ? rawNote.slice(0, MAX_NOTE_LENGTH) : undefined;

  const config: SmartLinkConfig = { style };
  if (view) config.view = view;
  if (moduleId) config.moduleId = moduleId;
  if (scenarioId) config.scenarioId = scenarioId;
  if (labId) config.labId = labId;
  if (language) config.language = language;
  if (locked) config.locked = true;
  if (teacherNote) config.teacherNote = teacherNote;

  return config;
}

export function buildSmartLinkUrl(config: SmartLinkConfig, baseOrigin?: string): string {
  const origin =
    baseOrigin ||
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://socioskool.vercel.app');

  const params = new URLSearchParams();

  if (config.view) params.set('view', config.view);
  if (config.moduleId?.trim()) params.set('module', config.moduleId.trim());
  if (config.scenarioId?.trim()) params.set('scenario', config.scenarioId.trim());
  if (config.labId?.trim()) params.set('lab', config.labId.trim());
  if (config.style) params.set('style', config.style);
  if (config.language === 'en' || config.language === 'el') {
    params.set('lang', config.language);
  }
  if (config.locked) params.set('lock', '1');
  if (config.teacherNote?.trim()) {
    params.set('note', config.teacherNote.trim().slice(0, MAX_NOTE_LENGTH));
  }

  const cleanOrigin = origin.replace(/\/+$/, '');
  const qs = params.toString();
  return qs ? `${cleanOrigin}/?${qs}` : `${cleanOrigin}/`;
}
