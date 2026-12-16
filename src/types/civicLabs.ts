import type { AppLanguage } from './index';

export type CivicLabId =
  | 'lab-rights-desk'
  | 'lab-fact-check'
  | 'lab-municipal-pie'
  | 'lab-class-judge';

export interface BilingualText {
  el: string;
  en: string;
}

export interface CivicLabMeta {
  id: CivicLabId;
  icon: string;
  color: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  axisLabel: string;
  moduleIds: string[];
  moduleLabel: string;
  skills: [string, string, string];
  trophyTitle: string;
}

// 1. Rights Triage Desk ("Έχω Δικαίωμα;")
export interface RightsAdvisor {
  id: string;
  articleLabel: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  icon: string;
}

export interface RightsCase {
  id: string;
  clientName: BilingualText;
  clientEmoji: string;
  complaint: BilingualText;
  isConstitutionalRight: boolean;
  advisorId: string | null;
  constitutionalRef: BilingualText;
  explanation: BilingualText;
}

// 2. Fact-Check & Disinformation Desk ("Αρχισυντάκτης Ροής")
export type FactCheckAction = 'publish' | 'flag' | 'reject';

export interface FactCheckPost {
  id: string;
  handle: string;
  authorLabel: BilingualText;
  timestamp: BilingualText;
  headline: BilingualText;
  body: BilingualText;
  sharesLabel: string;
  sourceClue: BilingualText;
  manipulationClue: BilingualText;
  crossCheckClue: BilingualText;
  tacticTag: BilingualText;
  correctAction: FactCheckAction;
  feedback: BilingualText;
}

// 3. Municipal Pie Interactive Budget Lab ("Η Πίτα του Δήμου")
export type BudgetCategoryId =
  | 'schools'
  | 'accessibility'
  | 'climate'
  | 'culture'
  | 'safety'
  | 'reserve';

export type MunicipalBudgetAllocations = Record<BudgetCategoryId, number>;

export interface BudgetCategory {
  id: BudgetCategoryId;
  label: BilingualText;
  shortLabel: BilingualText;
  icon: string;
  hex: string;
  description: BilingualText;
}

export type CitizenFactionId = 'youth' | 'families' | 'seniors' | 'eco';

export interface CitizenFaction {
  id: CitizenFactionId;
  label: BilingualText;
  emoji: string;
  weights: Partial<MunicipalBudgetAllocations>;
}

export interface MunicipalShockEvent {
  id: string;
  title: BilingualText;
  description: BilingualText;
  icon: string;
  requiredReserve: number;
  requiredKeyCategory: BudgetCategoryId;
  requiredKeyMinimum: number;
  survivedLesson: BilingualText;
  deficitLesson: BilingualText;
}

export interface MunicipalEvaluationResult {
  totalAllocated: number;
  factionScores: Record<CitizenFactionId, number>;
  resilienceScore: number;
  survivedCrisis: boolean;
  deficitAmount: number;
  ratingGrade: 'A' | 'B' | 'C' | 'D';
  summaryEl: string;
  summaryEn: string;
  lessonEl: string;
  lessonEn: string;
}

// 4. Classroom Constitutional Judge ("Ο Δικαστής της Τάξης")
export interface CourtroomEvidenceCard {
  id: string;
  title: BilingualText;
  content: BilingualText;
}

export interface CourtroomOption {
  id: string;
  label: BilingualText;
}

export interface CourtroomCase {
  id: string;
  title: BilingualText;
  rightA: BilingualText;
  rightB: BilingualText;
  caseSummary: BilingualText;
  briefA: BilingualText;
  briefB: BilingualText;
  evidenceCards: [CourtroomEvidenceCard, CourtroomEvidenceCard];
  rulings: [CourtroomOption, CourtroomOption, CourtroomOption];
  rationales: [CourtroomOption, CourtroomOption, CourtroomOption];
  recommendedRulingId: string;
  recommendedRationaleId: string;
  realJurisprudence: BilingualText;
}

export const CIVIC_LABS_META_EL: CivicLabMeta[] = [
  {
    id: 'lab-rights-desk',
    icon: '⚖️',
    color: 'from-emerald-500 to-teal-600',
    title: 'Έχω Δικαίωμα; — Γραφείο Συνταγματικής Υπεράσπισης',
    shortTitle: 'Έχω Δικαίωμα;',
    subtitle: 'Κρίνε 8 υποθέσεις πολιτών & σύνδεσέ τες με το σωστό Άρθρο του Συντάγματος',
    axisLabel: 'Άξονας 2–3 • Σύνταγμα & Δικαιώματα',
    moduleIds: ['MOD-05', 'MOD-07'],
    moduleLabel: 'Ενότητες 5 & 7: Σύνταγμα & Ανθρώπινα Δικαιώματα',
    skills: ['Διάκριση Συνταγματικών Δικαιωμάτων', 'Συνταγματική Τεκμηρίωση', 'Υπεράσπιση Πολίτη'],
    trophyTitle: 'Συνήγορος του Πολίτη',
  },
  {
    id: 'lab-fact-check',
    icon: '🕵️',
    color: 'from-sky-500 to-blue-700',
    title: 'Αρχισυντάκτης Ροής — Κυνήγι Fake News & Χειραγώγησης',
    shortTitle: 'Fact-Check Ροής',
    subtitle: 'Έλεγξε 6 αναρτήσεις με 3 μεγεθυντικούς φακούς & προστάτεψε την αλήθεια',
    axisLabel: 'Άξονας 1 & 3 • ΜΜΕ, Κοινωνία & Εκλογές',
    moduleIds: ['MOD-02', 'MOD-03', 'MOD-08'],
    moduleLabel: 'Ενότητες 2, 3 & 8: ΜΜΕ, Στερεότυπα & Ενημέρωση',
    skills: ['Διασταύρωση Πηγών (Fact-Checking)', 'Ανίχνευση Προπαγάνδας', 'Δημοσιογραφική Ευθύνη'],
    trophyTitle: 'Ελεγκτής Αλήθειας',
  },
  {
    id: 'lab-municipal-pie',
    icon: '🥧',
    color: 'from-amber-500 to-orange-600',
    title: 'Η Πίτα του Δήμου — Διαδραστικός Προϋπολογισμός 100.000€',
    shortTitle: 'Πίτα του Δήμου',
    subtitle: 'Μοίρασε 6 κονδύλια, άκουσε 4 ομάδες πολιτών & άντεξε στο απρόοπτο του έτους',
    axisLabel: 'Άξονας 3–4 • Αυτοδιοίκηση & Βιωσιμότητα',
    moduleIds: ['MOD-09', 'MOD-12'],
    moduleLabel: 'Ενότητες 9 & 12: Τοπική Αυτοδιοίκηση & Βιωσιμότητα',
    skills: ['Συμμετοχικός Προϋπολογισμός', 'Ισορροπία Κοινωνικών Ομάδων', 'Ανθεκτικότητα σε Κρίσεις'],
    trophyTitle: 'Δημοτικός Οικονομολόγος',
  },
  {
    id: 'lab-class-judge',
    icon: '👨‍⚖️',
    color: 'from-indigo-600 to-purple-700',
    title: 'Ο Δικαστής της Τάξης — Σύγκρουση Δύο Δικαιωμάτων',
    shortTitle: 'Δικαστής Τάξης',
    subtitle: 'Άκουσε 2 αγορεύσεις, άνοιξε αποδείξεις & έκδωσε δίκαιη συνταγματική ετυμηγορία',
    axisLabel: 'Άξονας 2–4 • Δικαιοσύνη & Ευρωπαϊκό Δίκαιο',
    moduleIds: ['MOD-05', 'MOD-06', 'MOD-07', 'MOD-10'],
    moduleLabel: 'Ενότητες 5, 6, 7 & 10: Δικαιοσύνη & Αναλογικότητα',
    skills: ['Αρχή Αναλογικότητας', 'Ζύγιση Συγκρουόμενων Δικαιωμάτων', 'Δικαστική Αιτιολόγηση'],
    trophyTitle: 'Δίκαιος Δικαστής',
  },
];

export const CIVIC_LABS_META_EN: CivicLabMeta[] = [
  {
    id: 'lab-rights-desk',
    icon: '⚖️',
    color: 'from-emerald-500 to-teal-600',
    title: 'Do I Have a Right? — Constitutional Defense Desk',
    shortTitle: 'Do I Have a Right?',
    subtitle: 'Triage 8 citizen complaints & route true constitutional claims to the right Article Advisor',
    axisLabel: 'Axes 2–3 • Constitution & Rights',
    moduleIds: ['MOD-05', 'MOD-07'],
    moduleLabel: 'Units 5 & 7: Constitution & Human Rights',
    skills: ['Distinguishing Constitutional Rights', 'Legal Matching', 'Citizen Advocacy'],
    trophyTitle: 'Citizens’ Ombudsman',
  },
  {
    id: 'lab-fact-check',
    icon: '🕵️',
    color: 'from-sky-500 to-blue-700',
    title: 'NewsFeed Editor — Fact-Checking & Inoculation Desk',
    shortTitle: 'NewsFeed Editor',
    subtitle: 'Investigate 6 viral posts using 3 verification lenses & safeguard media integrity',
    axisLabel: 'Axes 1 & 3 • Media Literacy & Elections',
    moduleIds: ['MOD-02', 'MOD-03', 'MOD-08'],
    moduleLabel: 'Units 2, 3 & 8: Media, Stereotypes & Elections',
    skills: ['Source Verification & Lateral Reading', 'Spotting Manipulation Tactics', 'Editorial Accountability'],
    trophyTitle: 'Truth Verifier',
  },
  {
    id: 'lab-municipal-pie',
    icon: '🥧',
    color: 'from-amber-500 to-orange-600',
    title: 'The Municipal Pie — €100,000 Interactive Budget Lab',
    shortTitle: 'Municipal Pie',
    subtitle: 'Allocate 6 budget sliders, balance 4 citizen groups & survive an annual shock',
    axisLabel: 'Axes 3–4 • Local Governance & Sustainability',
    moduleIds: ['MOD-09', 'MOD-12'],
    moduleLabel: 'Units 9 & 12: Local Governance & Sustainability',
    skills: ['Participatory Budgeting', 'Balancing Stakeholder Needs', 'Fiscal Crisis Resilience'],
    trophyTitle: 'Municipal Economist',
  },
  {
    id: 'lab-class-judge',
    icon: '👨‍⚖️',
    color: 'from-indigo-600 to-purple-700',
    title: 'Classroom Justice — Competing Rights Courtroom',
    shortTitle: 'Classroom Judge',
    subtitle: 'Weigh 2 briefs, unlock evidence & deliver a reasoned ruling vs real European courts',
    axisLabel: 'Axes 2–4 • Judiciary & European Law',
    moduleIds: ['MOD-05', 'MOD-06', 'MOD-07', 'MOD-10'],
    moduleLabel: 'Units 5, 6, 7 & 10: Judiciary & Proportionality',
    skills: ['Proportionality Principle', 'Balancing Competing Rights', 'Legal Justification'],
    trophyTitle: 'Impartial Justice',
  },
];

export function getCivicLabsMeta(lang: AppLanguage = 'el'): CivicLabMeta[] {
  return lang === 'en' ? CIVIC_LABS_META_EN : CIVIC_LABS_META_EL;
}
