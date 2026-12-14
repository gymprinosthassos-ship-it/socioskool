import type { CivicBadge, StudentProgress } from '../types';

export interface CivicLevel {
  level: number;
  title: string;
  minXP: number;
  maxXP: number;
}

export const CIVIC_LEVELS: CivicLevel[] = [
  { level: 1, title: 'Νέος Πολίτης', minXP: 0, maxXP: 199 },
  { level: 2, title: 'Ενεργός Παρατηρητής', minXP: 200, maxXP: 499 },
  { level: 3, title: 'Συνειδητοποιημένος Δημότης', minXP: 500, maxXP: 899 },
  { level: 4, title: 'Υπερασπιστής Δικαιωμάτων', minXP: 900, maxXP: 1499 },
  { level: 5, title: 'Πρεσβευτής Δημοκρατίας', minXP: 1500, maxXP: Infinity },
];

export const CIVIC_BADGES: CivicBadge[] = [
  {
    id: 'badge-first-step',
    name: 'Πρώτο Βήμα Πολίτη',
    icon: '🌱',
    description: 'Ολοκλήρωσες την πρώτη σου ενότητα ΚΠΑ.',
    requiredXP: 100,
    color: 'from-sky-500 to-blue-600',
  },
  {
    id: 'badge-constitution',
    name: 'Φύλακας του Συντάγματος',
    icon: '🏛️',
    description: 'Συγκέντρωσες 300 XP μελετώντας το πολίτευμα και τους θεσμούς.',
    requiredXP: 300,
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'badge-rights',
    name: 'Υπέρμαχος Δικαιωμάτων',
    icon: '⚖️',
    description: 'Έφτασες τα 600 XP υπερασπιζόμενος ατομικά και κοινωνικά δικαιώματα.',
    requiredXP: 600,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'badge-europe',
    name: 'Ευρωπαίος Πολίτης',
    icon: '🌍',
    description: 'Έφτασες τα 900 XP με γνώσεις για την Ε.Ε. και τον κόσμο.',
    requiredXP: 900,
    color: 'from-indigo-600 to-purple-600',
  },
  {
    id: 'badge-master',
    name: 'Σόλων της Τάξης',
    icon: '🦉',
    description: 'Ξεπέρασες τα 1.200 XP με σταθερή πρόοδο.',
    requiredXP: 1200,
    color: 'from-sky-600 to-indigo-700',
  },
  {
    id: 'badge-grand',
    name: 'Αριστούχος Δημοκρατίας',
    icon: '🏆',
    description: 'Έφτασες στο ανώτατο επίπεδο (1.500+ XP).',
    requiredXP: 1500,
    color: 'from-amber-400 to-yellow-600',
  },
];

export function calculateLevel(xp: number): CivicLevel {
  for (let i = CIVIC_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= CIVIC_LEVELS[i].minXP) {
      return CIVIC_LEVELS[i];
    }
  }
  return CIVIC_LEVELS[0];
}

export function getUnlockedBadges(progress: StudentProgress): CivicBadge[] {
  return CIVIC_BADGES.filter(
    (b) => progress.xp >= b.requiredXP || progress.unlockedBadges.includes(b.id)
  );
}
