import type { AppLanguage, StudyStyle } from '../types';
import type { StudyStyleMeta } from './smartLinkService';
import { STYLE_META } from './smartLinkService';

export function normalizeLang(lang?: AppLanguage): AppLanguage {
  return lang === 'en' ? 'en' : 'el';
}

const STYLE_META_EN: Record<StudyStyle, StudyStyleMeta> = {
  standard: {
    id: 'standard',
    label: 'Full Explorer',
    shortLabel: 'Full',
    emoji: '🧭',
    description: 'Classic study mode with all interactive activities',
    highlights: [
      'Standard font size & layout',
      'All interactive activities & sound effects',
      'Free exploration across units & scenarios',
    ],
  },
  clear: {
    id: 'clear',
    label: 'Clear Reading',
    shortLabel: 'Clear',
    emoji: '📖',
    description:
      'Warm cream canvas, Noto Sans webfont, wide spacing (dyslexia & ADHD friendly)',
    highlights: [
      'Noto Sans font with generous letter & line spacing',
      'Larger readable text size',
      'Low-glare visual contrast',
    ],
  },
  calm: {
    id: 'calm',
    label: 'Calm Step-by-Step',
    shortLabel: 'Calm',
    emoji: '🌿',
    description:
      'Low-arousal layout, zero confetti or harsh sounds, reduced review load (autism/TEACCH friendly)',
    highlights: [
      'No sudden sounds or confetti effects',
      'Up to 3 review items per session',
      'Predictable, calm step-by-step flow',
    ],
  },
  simple: {
    id: 'simple',
    label: 'Simple Words',
    shortLabel: 'Simple',
    emoji: '✨',
    description: 'Extra-large typography, spacious controls & voice narration (TTS)',
    highlights: [
      'Extra-large typography & Noto Sans',
      'Voice narration (TTS) enabled by default',
      'Spacious, easy-to-tap controls',
    ],
  },
};

export function getStudyStyleMeta(lang?: AppLanguage): Record<StudyStyle, StudyStyleMeta> {
  return normalizeLang(lang) === 'en' ? STYLE_META_EN : STYLE_META;
}

export const AXIS_LABELS_EN: Record<string, { title: string; shortTitle: string }> = {
  'AXIS-1': { title: 'The Citizen & Society', shortTitle: 'Society' },
  'AXIS-2': { title: 'The Citizen & the State', shortTitle: 'Democracy' },
  'AXIS-3': { title: 'Rights, Elections & Local Governance', shortTitle: 'Rights' },
  'AXIS-4': { title: 'Europe & the International Community', shortTitle: 'Europe & World' },
};

export interface UIStrings {
  app: {
    teacherNotePrefix: string;
    closeNote: string;
    stopVoice: string;
    loading: string;
    backupSaved: string;
    backupInvalid: string;
    backupRestored: string;
  };
  nav: {
    modules: { label: string; shortLabel: string; mobileLabel: string };
    crisisSim: { label: string; shortLabel: string; mobileLabel: string };
    exercises: { label: string; shortLabel: string; mobileLabel: string };
    textbooks: { label: string; shortLabel: string; mobileLabel: string };
    learningPath: { label: string; shortLabel: string; mobileLabel: string };
  };
  header: {
    homeTitle: string;
    subtitlePill: string;
    studyGuide: string;
    studyGuideShort: string;
    studyGuideTitle: string;
    secondLook: string;
    secondLookTitle: string;
    teachers: string;
    teachersTitle: string;
    projector: string;
    scanner: string;
    smartLink: string;
    standards: string;
    accessibility: string;
    accessibilityTitle: string;
    languageLabel: string;
    udlStyleLabel: string;
    locked: string;
    darkMode: string;
    highContrast: string;
    dyslexiaFont: string;
    fontSize: string;
    fontNormal: string;
    fontLarge: string;
    fontXlarge: string;
    voiceLabel: string;
    soundsLabel: string;
    yes: string;
    no: string;
    backupTitle: string;
    exportBtn: string;
    importBtn: string;
    close: string;
    mainNavAria: string;
    mobileNavAria: string;
    levelLabel: string;
    creatorSubtitle: string;
  };
  browser: {
    crisisBadge: (doneCount: number) => string;
    crisisHeadline: string;
    crisisStartBtn: string;
    enNoticeTitle: string;
    enNoticeBody: string;
    searchPlaceholder: string;
    searchAria: string;
    randomUnit: string;
    allUnits: (count: number) => string;
    axisPrefix: (num: number, shortTitle: string) => string;
    noResults: string;
    unitLabel: (num: number) => string;
    completedLabel: string;
    continueStep: (step: number) => string;
    startLab: string;
    quickSummary: string;
    solon: string;
    askTeacher: string;
    listen: string;
    closeSummary: string;
  };
  learningPath: {
    levelPrefix: (level: number, title: string) => string;
    heading: string;
    unitsFraction: (done: number, total: number, pct: number) => string;
    qrPassTitle: string;
    qrPassDesc: string;
    questionsTitle: (count: number) => string;
    questionsDesc: string;
    certificateTitle: string;
    certificateReady: string;
    certificateLocked: (done: number, total: number) => string;
    secondLookTitle: (count: number) => string;
    secondLookDesc: string;
    crisisTitle: (done: number) => string;
    crisisDesc: string;
    scenarioTrophiesHeading: (unlocked: number, total: number) => string;
    trophyUnlockedStatus: string;
    trophyLockedHint: string;
    trophyThematicLabel: string;
    trophySkillsLabel: string;
    playToUnlockTrophy: string;
    teacherToolsTitle: string;
    projectorShort: string;
    scannerShort: string;
    smartLinkShort: string;
    standardsShort: string;
    nextRecommended: string;
    unitPrefix: (num: number, title: string) => string;
    continueBtn: string;
    badgesTitle: (unlocked: number, total: number) => string;
    unlockedBadge: string;
    requiredXp: (xp: number) => string;
    roadmapTitle: string;
    resetBtn: string;
    resetConfirm: string;
    stepOf5: (step: number) => string;
  };
  crisisSim: {
    completedBadge: string;
    listenBtn: string;
    stopListenBtn: string;
    briefingRoleLabel: string;
    initialMetersTitle: string;
    startBtn: string;
    replayBtn: string;
    pilotCardTitle: string;
    pilotCardSubtitle: string;
    pilotScaleHint: string;
    pilotSkipNote: string;
    pilotPostTitle: string;
    pilotPostSubtitle: string;
    pilotSaveBtn: string;
    pilotSavedLabel: (pre: number, post: number, delta: string) => string;
    roundOf: (round: number, total: number) => string;
    crisisAlertBanner: string;
    decisionEffectsTitle: string;
    institutionalCompass: string;
    nextRoundBtn: string;
    viewOutcomeBtn: string;
    newspaperMasthead: string;
    newspaperIssue: (roundCount: number) => string;
    yourArchetype: string;
    finalMetersTitle: string;
    keyTakeawaysTitle: string;
    decisionLogTitle: string;
    roundShort: (round: number) => string;
    debriefTitle: string;
    debriefSubtitle: string;
    rfcdcBadge: string;
    xpBanner: (xp: number) => string;
    tryAgainBtn: string;
    backToModulesBtn: string;
    otherScenariosLabel: string;
    allAxesFilter: string;
    trophiesCountLabel: (unlocked: number, total: number) => string;
    thematicUnitLabel: string;
    skillsCultivatedLabel: string;
    trophyBadgeLabel: string;
    trophyUnlockedBanner: string;
    trophyUnlockedProgress: (unlocked: number, total: number) => string;
    trophyLockedStatus: string;
  };
  smartLink: {
    title: string;
    step1: string;
    targetModule: string;
    targetScenario: string;
    selectModule: string;
    selectScenario: string;
    unitOption: (num: number, title: string) => string;
    scenarioOption: (idx: number, title: string) => string;
    step2: string;
    step3Lang: string;
    lockLabel: string;
    notePlaceholder: string;
    noteAria: string;
    instructionPrefix: string;
    copyBtn: string;
    copiedBtn: string;
    printBtn: string;
    closeAria: string;
    qrAlt: string;
  };
  homeworkPass: {
    title: string;
    closeAria: string;
    gdprToggle: string;
    aliasPlaceholder: string;
    aliasAria: string;
    fullNamePlaceholder: string;
    classPlaceholder: string;
    summaryLine: (xp: number, done: number, total: number) => string;
    latestModuleLine: (modId: string, score: number) => string;
    copyCode: string;
    copied: string;
    notesLabel: string;
    notesPlaceholder: string;
    defaultAlias: string;
    qrAlt: string;
  };
}

const EL_STRINGS: UIStrings = {
  app: {
    teacherNotePrefix: 'Σημείωση Εκπαιδευτικού:',
    closeNote: 'Κλείσιμο σημείωσης',
    stopVoice: 'Διακοπή Φωνής',
    loading: 'Φόρτωση...',
    backupSaved: 'Το αντίγραφο προόδου αποθηκεύτηκε!',
    backupInvalid: 'Μη έγκυρο αρχείο αντιγράφου.',
    backupRestored: 'Η πρόοδος επαναφέρθηκε επιτυχώς!',
  },
  nav: {
    modules: { label: 'Ενότητες', shortLabel: 'Ενότητες', mobileLabel: 'Ενότητες' },
    crisisSim: { label: 'Εργαστήρια & Κρίσεις', shortLabel: 'Εργαστήρια', mobileLabel: 'Εργαστήρια' },
    exercises: { label: 'Επανάληψη & Διαγώνισμα', shortLabel: 'Επανάληψη', mobileLabel: 'Επανάληψη' },
    textbooks: { label: 'Βιβλία & Πηγές', shortLabel: 'Βιβλία', mobileLabel: 'Βιβλία' },
    learningPath: { label: 'Πορεία', shortLabel: 'Πορεία', mobileLabel: 'Πορεία' },
  },
  header: {
    homeTitle: 'SocioSkool — Αρχική',
    subtitlePill: 'ΚΠΑ Γ΄',
    studyGuide: 'Οδηγός Ύλης',
    studyGuideShort: 'Οδηγός',
    studyGuideTitle: 'Οδηγός Ύλης — Γλωσσάρι & Ερωτήσεις ΚΠΑ',
    secondLook: 'Δεύτερη Ματιά',
    secondLookTitle: 'Δεύτερη Ματιά — Επανάληψη ερωτήσεων',
    teachers: 'Εκπαιδευτικοί',
    teachersTitle: 'Εργαλεία Καθηγητή (Προτζέκτορας, Σαρωτής QR, SmartLink)',
    projector: 'Προβολή Τάξης (Προτζέκτορας)',
    scanner: 'Σαρωτής QR & Διάγνωση Τάξης',
    smartLink: 'Έξυπνο Link (SmartLink UDL)',
    standards: 'Πρότυπα UDL, RFCDC & GDPR',
    accessibility: 'Προσβασιμότητα',
    accessibilityTitle: 'Ρυθμίσεις Προσβασιμότητας & Αντιγράφου',
    languageLabel: 'Γλώσσα Εφαρμογής',
    udlStyleLabel: 'Τρόπος Μελέτης (UDL)',
    locked: 'Κλειδωμένο',
    darkMode: 'Σκοτεινό Θέμα',
    highContrast: 'Υψηλή Αντίθεση',
    dyslexiaFont: 'Γραμματοσειρά Δυσλεξίας',
    fontSize: 'Μέγεθος Γραμμάτων',
    fontNormal: 'Κανονικό',
    fontLarge: 'Μεγάλο',
    fontXlarge: 'Πολύ Μεγάλο',
    voiceLabel: 'Φωνή',
    soundsLabel: 'Ήχοι',
    yes: 'ΝΑΙ',
    no: 'ΟΧΙ',
    backupTitle: 'Αντίγραφο Προόδου (Backup)',
    exportBtn: 'Εξαγωγή',
    importBtn: 'Εισαγωγή',
    close: 'Κλείσιμο',
    mainNavAria: 'Κύρια πλοήγηση',
    mobileNavAria: 'Πλοήγηση κινητού',
    levelLabel: 'Επίπεδο',
    creatorSubtitle: 'Ψηφιακό Εργαστήριο Κοινωνικής & Πολιτικής Αγωγής',
  },
  browser: {
    crisisBadge: (doneCount) => `ΝΕΟ • 10 ΣΕΝΑΡΙΑ + 4 ΔΙΑΔΡΑΣΤΙΚΑ ΕΡΓΑΣΤΗΡΙΑ (${doneCount}/10 ΣΕΝΑΡΙΑ)`,
    crisisHeadline: 'Έχω Δικαίωμα; • Fact-Check Ροής • Πίτα του Δήμου • Δικαστής + 10 Σενάρια Κρίσης!',
    crisisStartBtn: 'Άνοιξε τα Εργαστήρια',
    enNoticeTitle: '',
    enNoticeBody: '',
    searchPlaceholder: 'Αναζήτηση ενότητας, κεφαλαίου ή έννοιας (π.χ. Σύνταγμα, ΕΕ, ΟΗΕ)...',
    searchAria: 'Αναζήτηση ενοτήτων',
    randomUnit: 'Τυχαία Ενότητα',
    allUnits: (count) => `Όλες (${count})`,
    axisPrefix: (num, shortTitle) => `Άξονας ${num}: ${shortTitle}`,
    noResults: 'Δεν βρέθηκαν ενότητες που να ταιριάζουν με την αναζήτησή σου.',
    unitLabel: (num) => `Ενότητα ${num}`,
    completedLabel: 'Ολοκληρώθηκε',
    continueStep: (step) => `Συνέχεια (Βήμα ${step}/5)`,
    startLab: 'Έναρξη Εργαστηρίου',
    quickSummary: "2' Ουσία",
    solon: 'Σόλων',
    askTeacher: 'Απορία',
    listen: 'Ακρόαση',
    closeSummary: 'Κλείσιμο σύνοψης',
  },
  learningPath: {
    levelPrefix: (level, title) => `Επίπεδο ${level} • ${title}`,
    heading: 'Η Πορεία Μάθησής μου',
    unitsFraction: (done, total, pct) => `${done}/${total} Ενότητες (${pct}%)`,
    qrPassTitle: 'QR Πάσο Εργασίας',
    qrPassDesc: 'Κωδικός προόδου & σημειώσεις',
    questionsTitle: (count) => `Απορίες Τάξης (${count})`,
    questionsDesc: 'Ερωτήσεις για τον καθηγητή',
    certificateTitle: 'Πιστοποιητικό',
    certificateReady: 'Έτοιμο για εκτύπωση!',
    certificateLocked: (done, total) => `Κλειδωμένο (${done}/${total} ενότητες)`,
    secondLookTitle: (count) => `Δεύτερη Ματιά (${count})`,
    secondLookDesc: 'Έξυπνη επανάληψη λαθών (Leitner)',
    crisisTitle: (done) => `Σενάρια Κρίσης (${done}/10)`,
    crisisDesc: '10 προσομοιώσεις & τρόπαια δεξιοτήτων',
    scenarioTrophiesHeading: (unlocked, total) =>
      `Κατακτήσεις & Τρόπαια Σεναρίων Κρίσης (${unlocked}/${total})`,
    trophyUnlockedStatus: '✓ Κατακτήθηκε',
    trophyLockedHint: 'Ολοκλήρωσε το σενάριο 5 γύρων για κατάκτηση',
    trophyThematicLabel: 'Θεματική Ενότητα',
    trophySkillsLabel: 'Δεξιότητες',
    playToUnlockTrophy: 'Παίξε για Κατάκτηση →',
    teacherToolsTitle: 'Εργαλεία Καθηγητή',
    projectorShort: 'Προβολή',
    scannerShort: 'Σαρωτής QR',
    smartLinkShort: 'SmartLink',
    standardsShort: 'Πρότυπα UDL',
    nextRecommended: 'Προτεινόμενο Επόμενο Βήμα',
    unitPrefix: (num, title) => `Ενότητα ${num}: ${title}`,
    continueBtn: 'Συνέχεια',
    badgesTitle: (unlocked, total) => `Παράσημα Πολιτειότητας (${unlocked}/${total})`,
    unlockedBadge: '✓ Ξεκλειδώθηκε',
    requiredXp: (xp) => `Απαιτούνται ${xp} XP`,
    roadmapTitle: 'Χάρτης 12 Ενοτήτων',
    resetBtn: 'Μηδενισμός Προόδου',
    resetConfirm: 'Θέλεις σίγουρα να μηδενίσεις όλη την πρόοδο, τα XP και τις σημειώσεις σου;',
    stepOf5: (step) => `Βήμα ${step}/5`,
  },
  crisisSim: {
    completedBadge: 'Ολοκληρωμένο',
    listenBtn: 'Ακρόαση',
    stopListenBtn: 'Σίγαση',
    briefingRoleLabel: 'Ο Ρόλος σου στην Κρίση',
    initialMetersTitle: 'Αρχική Κατάσταση Δεικτών',
    startBtn: 'Ξεκίνα την Προσομοίωση (5 Γύροι)',
    replayBtn: 'Παίξε Ξανά (5 Γύροι)',
    pilotCardTitle: 'Προαιρετικός Έλεγχος Πιλοτικής Τάξης (15″)',
    pilotCardSubtitle: 'Ανώνυμος έλεγχος ετοιμότητας πριν το σενάριο (1 = καθόλου, 5 = απόλυτα).',
    pilotScaleHint: '1 = Χαμηλό • 5 = Υψηλό',
    pilotSkipNote: 'Μπορείς να ξεκινήσεις αμέσως — ο έλεγχος είναι προαιρετικός.',
    pilotPostTitle: 'Μετά-Αξιολόγηση Πιλοτικής Τάξης (Zero-PII)',
    pilotPostSubtitle: 'Τώρα που ολοκλήρωσες τους 5 γύρους, πώς νιώθεις; Θα συμπεριληφθεί ανώνυμα στο QR Πάσο.',
    pilotSaveBtn: 'Αποθήκευση Ανώνυμου Ελέγχου',
    pilotSavedLabel: (pre, post, delta) => `Καταχωρήθηκε ανώνυμα • Πριν: ${pre}/5 → Μετά: ${post}/5 (${delta})`,
    roundOf: (round, total) => `ΓΥΡΟΣ ${round} ΑΠΟ ${total}`,
    crisisAlertBanner: 'Συναγερμός Σχολικού Συμβουλίου',
    decisionEffectsTitle: 'Αποτέλεσμα Απόφασης',
    institutionalCompass: 'Θεσμική & Συνταγματική Πυξίδα',
    nextRoundBtn: 'Επόμενος Γύρος',
    viewOutcomeBtn: 'Δες το Τελικό Πρωτοσέλιδο',
    newspaperMasthead: 'Η ΦΩΝΗ ΤΟΥ ΣΧΟΛΕΙΟΥ',
    newspaperIssue: (roundCount) => `ΕΚΤΑΚΤΗ ΕΚΔΟΣΗ • ΑΠΟΛΟΓΙΣΜΟΣ ${roundCount} ΓΥΡΩΝ`,
    yourArchetype: 'Το Προφίλ Πολίτη σου',
    finalMetersTitle: 'Τελικοί Δείκτες Ισορροπίας',
    keyTakeawaysTitle: 'Βασικά Συμπεράσματα Πολιτειότητας',
    decisionLogTitle: 'Χρονικό των 5 Αποφάσεών σου',
    roundShort: (round) => `Γύρος ${round}`,
    debriefTitle: 'Οδηγός Συζήτησης στην Τάξη (RFCDC)',
    debriefSubtitle: 'Τρία ερωτήματα αναστοχασμού για ολομέλεια ή ομάδες εργασίας',
    rfcdcBadge: 'Συμβούλιο της Ευρώπης • RFCDC',
    xpBanner: (xp) => `Κέρδισες +${xp} XP Πολιτειότητας!`,
    tryAgainBtn: 'Νέα Προσπάθεια με Άλλες Επιλογές',
    backToModulesBtn: 'Επιστροφή στις Ενότητες',
    otherScenariosLabel: 'Επιλογή Σεναρίου Κρίσης (10)',
    allAxesFilter: 'Όλα (10)',
    trophiesCountLabel: (unlocked, total) => `${unlocked} / ${total} Τρόπαια`,
    thematicUnitLabel: 'Θεματική Ενότητα',
    skillsCultivatedLabel: 'Δεξιότητες που καλλιεργεί',
    trophyBadgeLabel: 'Τρόπαιο Κατάκτησης',
    trophyUnlockedBanner: 'Νέα Κατάκτηση • Τρόπαιο Ξεκλειδώθηκε!',
    trophyUnlockedProgress: (unlocked, total) => `Συλλογή Τροπαίων: ${unlocked}/${total}`,
    trophyLockedStatus: 'Ξεκλειδώνεται με την ολοκλήρωση',
  },
  smartLink: {
    title: 'Έξυπνος Σύνδεσμος Καθηγητή (QR & UDL)',
    step1: '1. Προορισμός Μαθητή',
    targetModule: 'Ενότητα ΚΠΑ (1–12)',
    targetScenario: 'Προσομοιωτής Κρίσης (1–10)',
    selectModule: 'Επιλογή Ενότητας',
    selectScenario: 'Επιλογή Σεναρίου Κρίσης',
    unitOption: (num, title) => `Ενότητα ${num}: ${title}`,
    scenarioOption: (idx, title) => `Σενάριο ${idx + 1}: ${title}`,
    step2: '2. Τρόπος Μελέτης (UDL Προσαρμογή)',
    step3Lang: '3. Γλώσσα Διεπαφής (SmartLink ?lang=)',
    lockLabel: 'Κλείδωμα τρόπου μελέτης (lock=1)',
    notePlaceholder: 'Σημείωση καθηγητή (προαιρετικό, έως 160 χαρ.)',
    noteAria: 'Σημείωση καθηγητή',
    instructionPrefix: 'Οδηγία: ',
    copyBtn: 'Αντιγραφή Συνδέσμου',
    copiedBtn: 'Αντιγράφηκε!',
    printBtn: 'Εκτύπωση Κάρτας',
    closeAria: 'Κλείσιμο δημιουργίας συνδέσμου',
    qrAlt: 'QR Κωδικός Έξυπνου Συνδέσμου',
  },
  homeworkPass: {
    title: 'QR Πάσο Εργασίας',
    closeAria: 'Κλείσιμο QR Πάσου',
    gdprToggle: 'Ανώνυμο ψευδώνυμο (GDPR)',
    aliasPlaceholder: 'Κωδικός/ψευδώνυμο (π.χ. Μαθητής #12)',
    aliasAria: 'Ανώνυμο ψευδώνυμο',
    fullNamePlaceholder: 'Ονοματεπώνυμο μαθητή',
    classPlaceholder: 'Τμήμα (π.χ. Γ1)',
    summaryLine: (xp, done, total) => `${xp} XP • ${done}/${total} Ενότητες`,
    latestModuleLine: (modId, score) => `Τελευταία ενότητα: ${modId} (Βαθμός: ${score}%)`,
    copyCode: 'Αντιγραφή Κωδικού Πάσου',
    copied: 'Αντιγράφηκε!',
    notesLabel: 'Προσωπικές Σημειώσεις Μελέτης',
    notesPlaceholder: 'Γράψε εδώ βασικά σημεία που θέλεις να θυμάσαι...',
    defaultAlias: 'Μαθητής #12',
    qrAlt: 'QR Κωδικός Προόδου',
  },
};

const EN_STRINGS: UIStrings = {
  app: {
    teacherNotePrefix: 'Teacher Note:',
    closeNote: 'Dismiss note',
    stopVoice: 'Stop Voice',
    loading: 'Loading...',
    backupSaved: 'Progress backup downloaded!',
    backupInvalid: 'Invalid backup file.',
    backupRestored: 'Progress restored successfully!',
  },
  nav: {
    modules: { label: 'Units', shortLabel: 'Units', mobileLabel: 'Units' },
    crisisSim: { label: 'Civic Labs & Crises', shortLabel: 'Labs', mobileLabel: 'Labs' },
    exercises: { label: 'Practice & Exam', shortLabel: 'Practice', mobileLabel: 'Practice' },
    textbooks: { label: 'Books & Sources', shortLabel: 'Books', mobileLabel: 'Books' },
    learningPath: { label: 'My Path', shortLabel: 'Path', mobileLabel: 'Path' },
  },
  header: {
    homeTitle: 'SocioSkool — Home',
    subtitlePill: 'Civics Lab',
    studyGuide: 'Study Guide',
    studyGuideShort: 'Guide',
    studyGuideTitle: 'Offline Study Guide — Glossary & Civics Q&A',
    secondLook: 'Second Look',
    secondLookTitle: 'Second Look — Spaced repetition review',
    teachers: 'Teachers',
    teachersTitle: 'Teacher Tools (Projector, QR Scanner, SmartLink, Standards)',
    projector: 'Classroom Projector & Squads',
    scanner: 'Teacher QR Scanner & Impact Report',
    smartLink: 'Teacher SmartLink (QR & UDL)',
    standards: 'UDL 3.0, RFCDC & GDPR Standards',
    accessibility: 'Accessibility',
    accessibilityTitle: 'Accessibility, Language & Backup Settings',
    languageLabel: 'Interface Language',
    udlStyleLabel: 'Study Style (UDL)',
    locked: 'Locked',
    darkMode: 'Dark Theme',
    highContrast: 'High Contrast',
    dyslexiaFont: 'Dyslexia-Friendly Font',
    fontSize: 'Text Size',
    fontNormal: 'Normal',
    fontLarge: 'Large',
    fontXlarge: 'Extra Large',
    voiceLabel: 'Voice',
    soundsLabel: 'Sounds',
    yes: 'ON',
    no: 'OFF',
    backupTitle: 'Progress Backup (JSON)',
    exportBtn: 'Export',
    importBtn: 'Import',
    close: 'Close',
    mainNavAria: 'Main navigation',
    mobileNavAria: 'Mobile navigation',
    levelLabel: 'Level',
    creatorSubtitle: 'Digital Citizenship & Civic Education Lab',
  },
  browser: {
    crisisBadge: (doneCount) => `NEW • 10 SCENARIOS + 4 INTERACTIVE CIVIC LABS (${doneCount}/10 SCENARIOS)`,
    crisisHeadline: 'Do I Have a Right? • NewsFeed Fact-Check • Municipal Pie • Classroom Judge + 10 Scenarios!',
    crisisStartBtn: 'Open Civic Labs',
    enNoticeTitle: 'Greek National Curriculum Pack (el-GR)',
    enNoticeBody:
      'The 12 textbook units below follow the Greek National Civics Curriculum (el-GR). Full English international experiences are ready in Crisis Simulator, Classroom Projector, SmartLink UDL, Standards Sheet, and Teacher QR Diagnostics.',
    searchPlaceholder: 'Search units, chapters, or civic concepts...',
    searchAria: 'Search curriculum units',
    randomUnit: 'Random Unit',
    allUnits: (count) => `All (${count})`,
    axisPrefix: (num, shortTitle) => `Axis ${num}: ${shortTitle}`,
    noResults: 'No curriculum units match your search query.',
    unitLabel: (num) => `Unit ${num}`,
    completedLabel: 'Completed',
    continueStep: (step) => `Continue (Step ${step}/5)`,
    startLab: 'Start Lab',
    quickSummary: "2' Core",
    solon: 'Solon',
    askTeacher: 'Ask',
    listen: 'Listen',
    closeSummary: 'Close summary',
  },
  learningPath: {
    levelPrefix: (level, title) => `Level ${level} • ${title}`,
    heading: 'My Learning Path',
    unitsFraction: (done, total, pct) => `${done}/${total} Units (${pct}%)`,
    qrPassTitle: 'QR Homework Pass',
    qrPassDesc: 'Anonymous progress code & notes',
    questionsTitle: (count) => `Class Questions (${count})`,
    questionsDesc: 'Questions saved for teacher',
    certificateTitle: 'Certificate',
    certificateReady: 'Ready to print!',
    certificateLocked: (done, total) => `Locked (${done}/${total} units)`,
    secondLookTitle: (count) => `Second Look (${count})`,
    secondLookDesc: 'Leitner spaced-repetition queue',
    crisisTitle: (done) => `Crisis Scenarios (${done}/10)`,
    crisisDesc: '10 5-turn simulations & skill trophies',
    scenarioTrophiesHeading: (unlocked, total) =>
      `Crisis Scenario Achievements & Trophies (${unlocked}/${total})`,
    trophyUnlockedStatus: '✓ Unlocked',
    trophyLockedHint: 'Complete this 5-turn scenario to unlock',
    trophyThematicLabel: 'Thematic Unit',
    trophySkillsLabel: 'Skills',
    playToUnlockTrophy: 'Play to Unlock →',
    teacherToolsTitle: 'Teacher & Pilot Tools',
    projectorShort: 'Projector',
    scannerShort: 'QR Scanner',
    smartLinkShort: 'SmartLink',
    standardsShort: 'UDL Standards',
    nextRecommended: 'Recommended Next Step',
    unitPrefix: (num, title) => `Unit ${num}: ${title}`,
    continueBtn: 'Continue',
    badgesTitle: (unlocked, total) => `Citizenship Badges (${unlocked}/${total})`,
    unlockedBadge: '✓ Unlocked',
    requiredXp: (xp) => `Requires ${xp} XP`,
    roadmapTitle: '12-Unit Curriculum Map',
    resetBtn: 'Reset Progress',
    resetConfirm: 'Reset all progress, XP, pilot records, and notes on this device?',
    stepOf5: (step) => `Step ${step}/5`,
  },
  crisisSim: {
    completedBadge: 'Completed',
    listenBtn: 'Listen',
    stopListenBtn: 'Mute',
    briefingRoleLabel: 'Your Role in This Crisis',
    initialMetersTitle: 'Starting Balance Meters',
    startBtn: 'Start Simulation (5 Turns)',
    replayBtn: 'Play Again (5 Turns)',
    pilotCardTitle: 'Optional Classroom Pilot Check (15s)',
    pilotCardSubtitle: 'Anonymous pre-scenario confidence check (1 = low, 5 = high).',
    pilotScaleHint: '1 = Low • 5 = High',
    pilotSkipNote: 'You can start right away — this check is completely optional.',
    pilotPostTitle: 'Post-Scenario Pilot Reflection (Zero-PII)',
    pilotPostSubtitle: 'Now that you completed all 5 rounds, rate your confidence again. Saved anonymously in your QR Pass.',
    pilotSaveBtn: 'Save Anonymous Reflection',
    pilotSavedLabel: (pre, post, delta) => `Saved anonymously • Pre: ${pre}/5 → Post: ${post}/5 (${delta})`,
    roundOf: (round, total) => `ROUND ${round} OF ${total}`,
    crisisAlertBanner: 'Institutional Crisis Alert',
    decisionEffectsTitle: 'Decision Outcome',
    institutionalCompass: 'Constitutional & Institutional Compass',
    nextRoundBtn: 'Next Round',
    viewOutcomeBtn: 'View Final Front Page',
    newspaperMasthead: 'THE SCHOOL CHRONICLE',
    newspaperIssue: (roundCount) => `SPECIAL EDITION • ${roundCount}-ROUND REVIEW`,
    yourArchetype: 'Your Citizen Profile',
    finalMetersTitle: 'Final Balance Meters',
    keyTakeawaysTitle: 'Key Civic Takeaways',
    decisionLogTitle: 'Timeline of Your 5 Decisions',
    roundShort: (round) => `Round ${round}`,
    debriefTitle: 'Classroom Debrief Protocol (RFCDC)',
    debriefSubtitle: 'Three reflection prompts for plenary or small-group discussion',
    rfcdcBadge: 'Council of Europe • RFCDC',
    xpBanner: (xp) => `You earned +${xp} Citizenship XP!`,
    tryAgainBtn: 'Try Again with Different Choices',
    backToModulesBtn: 'Back to Units',
    otherScenariosLabel: 'Select Crisis Scenario (10)',
    allAxesFilter: 'All (10)',
    trophiesCountLabel: (unlocked, total) => `${unlocked} / ${total} Trophies`,
    thematicUnitLabel: 'Thematic Unit',
    skillsCultivatedLabel: 'Skills Cultivated',
    trophyBadgeLabel: 'Achievement Trophy',
    trophyUnlockedBanner: 'Achievement Unlocked • Trophy Earned!',
    trophyUnlockedProgress: (unlocked, total) => `Trophy Collection: ${unlocked}/${total}`,
    trophyLockedStatus: 'Unlocked upon completion',
  },
  smartLink: {
    title: 'Teacher SmartLink Builder (QR & UDL)',
    step1: '1. Student Destination',
    targetModule: 'Civics Unit (1–12)',
    targetScenario: 'Crisis Simulator (1–10)',
    selectModule: 'Select Curriculum Unit',
    selectScenario: 'Select Crisis Scenario',
    unitOption: (num, title) => `Unit ${num}: ${title}`,
    scenarioOption: (idx, title) => `Scenario ${idx + 1}: ${title}`,
    step2: '2. Study Style (UDL Adaptation)',
    step3Lang: '3. Target Interface Language (?lang=)',
    lockLabel: 'Lock study style on launch (lock=1)',
    notePlaceholder: 'Teacher instruction note (optional, max 160 chars)',
    noteAria: 'Teacher note',
    instructionPrefix: 'Note: ',
    copyBtn: 'Copy SmartLink',
    copiedBtn: 'Copied!',
    printBtn: 'Print QR Card',
    closeAria: 'Close SmartLink builder',
    qrAlt: 'SmartLink QR Code',
  },
  homeworkPass: {
    title: 'QR Homework Pass',
    closeAria: 'Close QR Homework Pass',
    gdprToggle: 'Anonymous alias (Zero-PII GDPR)',
    aliasPlaceholder: 'Alias / Code (e.g., Student #12)',
    aliasAria: 'Anonymous alias',
    fullNamePlaceholder: 'Student full name',
    classPlaceholder: 'Class (e.g., Grade 9A)',
    summaryLine: (xp, done, total) => `${xp} XP • ${done}/${total} Units`,
    latestModuleLine: (modId, score) => `Latest unit: ${modId} (Score: ${score}%)`,
    copyCode: 'Copy Pass JSON',
    copied: 'Copied!',
    notesLabel: 'Personal Study Notes',
    notesPlaceholder: 'Write key takeaways you want to remember...',
    defaultAlias: 'Student #12',
    qrAlt: 'Progress QR Code',
  },
};

export function getUIStrings(lang?: AppLanguage): UIStrings {
  return normalizeLang(lang) === 'en' ? EN_STRINGS : EL_STRINGS;
}
