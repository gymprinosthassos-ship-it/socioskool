import { CIVIC_MODULES } from './modules';
import { MODULE_FINAL_EXERCISES } from './modules/moduleExercises';

export interface StudyFaqItem {
  id: string;
  question: string;
  answer: string;
  moduleId: string;
  moduleLabel: string;
  isKeyQuestion: boolean;
  searchText: string;
}

export interface StudyGlossaryItem {
  id: string;
  term: string;
  shortDef: string;
  detailedExplanation: string;
  civicExample: string;
  moduleId: string;
  moduleLabel: string;
  searchText: string;
}

export function normalizeGreek(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ς/g, 'σ')
    .trim();
}

export function tokenizeGreek(q: string): string[] {
  return normalizeGreek(q)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

function buildModuleLabel(moduleId: string): string {
  const mod = CIVIC_MODULES.find((m) => m.id === moduleId);
  if (!mod) return moduleId;
  return `Ενότητα ${mod.unitNumber} • ${mod.title}`;
}

function buildSearchText(parts: string[]): string {
  return normalizeGreek(parts.join(' '));
}

interface RawCuratedFaq {
  id: string;
  question: string;
  answer: string;
  moduleId: string;
  extraKeywords: string;
}

const RAW_CURATED_FAQS: RawCuratedFaq[] = [
  {
    id: 'faq-voting-age',
    question: 'Σε ποια ηλικία μπορώ να ψηφίσω στην Ελλάδα;',
    answer:
      'Στην Ελλάδα το δικαίωμα ψήφου στις βουλευτικές, ευρωπαϊκές, περιφερειακές και δημοτικές εκλογές αποκτάται από την ηλικία των 17 ετών. Η ψηφοφορία είναι άμεση, καθολική, ίση και μυστική.',
    moduleId: 'MOD-08',
    extraKeywords:
      'εκλογες ψηφος ψηφου ψηφιζω ψηφισω ψηφιζουμε ηλικια 17 δεκαεπτα κομμα δημοψηφισμα',
  },
  {
    id: 'faq-constitution',
    question: 'Τι είναι το Σύνταγμα της Ελλάδας;',
    answer:
      'Το Σύνταγμα είναι ο υπέρτατος νόμος του κράτους, πάνω από κάθε άλλο νόμο. Καθορίζει το πολίτευμα της χώρας (Προεδρευόμενη Κοινοβουλευτική Δημοκρατία, Άρθρο 1), τα όργανα της εξουσίας και τα θεμελιώδη δικαιώματα και υποχρεώσεις των πολιτών.',
    moduleId: 'MOD-04',
    extraKeywords:
      'συνταγμα αρθρο 1 πολιτευμα προεδρευομενη κοινοβουλευτικη υπερτατος νομος αναθεωρηση',
  },
  {
    id: 'faq-three-powers',
    question: 'Ποιες είναι οι 3 εξουσίες και τι κάνει η καθεμία;',
    answer:
      'Κατά το Άρθρο 26 του Συντάγματος, οι εξουσίες διακρίνονται σε τρεις ανεξάρτητες λειτουργίες: 1) Νομοθετική (Βουλή & Πρόεδρος Δημοκρατίας — ψηφίζει τους νόμους), 2) Εκτελεστική (Κυβέρνηση & Πρόεδρος Δημοκρατίας — εφαρμόζει τους νόμους και κυβερνά) και 3) Δικαστική (ανεξάρτητα Δικαστήρια — απονέμει δικαιοσύνη).',
    moduleId: 'MOD-06',
    extraKeywords:
      '3 τρεις εξουσια εξουσιες διακριση νομοθετικη εκτελεστικη δικαστικη βουλη κυβερνηση δικαστηρια αρθρο 26',
  },
  {
    id: 'faq-stereotype-prejudice',
    question: 'Ποια είναι η διαφορά στερεοτύπου και προκατάληψης;',
    answer:
      'Το στερεότυπο είναι μια γενικευμένη και απλουστευμένη εικόνα για μια ολόκληρη ομάδα ανθρώπων, που αγνοεί τη μοναδικότητα κάθε ατόμου. Η προκατάληψη είναι η αρνητική ή άδικη στάση και κρίση απέναντι σε ένα άτομο χωρίς πραγματική γνώση — συνήθως εξαιτίας των στερεοτύπων. Όταν γίνεται πράξη αποκλεισμού οδηγεί σε διακρίσεις και ρατσισμό.',
    moduleId: 'MOD-03',
    extraKeywords:
      'διαφορα στερεοτυπο στερεοτυπα στερεοτυπου στερεοτυπων προκαταληψη προκαταληψης προκαταληψεις ρατσισμος διακρισεις',
  },
  {
    id: 'faq-socialization',
    question: 'Τι είναι η κοινωνικοποίηση και ποιοι οι φορείς της;',
    answer:
      'Κοινωνικοποίηση είναι η δια βίου διαδικασία με την οποία το άτομο μαθαίνει και εσωτερικεύει τη γλώσσα, τις αξίες, τα έθιμα και τους κανόνες της κοινωνίας. Οι κύριοι φορείς της διακρίνονται σε πρωτογενείς (οικογένεια, στενοί φίλοι) και δευτερογενείς (σχολείο, ΜΜΕ, κράτος, χώρος εργασίας).',
    moduleId: 'MOD-02',
    extraKeywords:
      'κοινωνικοποιηση κοινωνικοποιησης φορεις πρωτογενεις δευτερογενεις οικογενεια σχολειο μμε',
  },
  {
    id: 'faq-democracy',
    question: 'Τι είναι η Δημοκρατία (Άμεση & Αντιπροσωπευτική);',
    answer:
      'Δημοκρατία είναι το πολίτευμα όπου η εξουσία πηγάζει από τον λαό και ασκείται για το κοινό καλό (λαϊκή κυριαρχία). Διακρίνεται σε Άμεση (οι πολίτες αποφασίζουν απευθείας, όπως στην αρχαία Αθήνα ή μέσω δημοψηφίσματος) και Αντιπροσωπευτική (οι πολίτες εκλέγουν αντιπροσώπους, δηλαδή βουλευτές, για να αποφασίζουν στη Βουλή).',
    moduleId: 'MOD-04',
    extraKeywords:
      'δημοκρατια δημοκρατιας αμεση αντιπροσωπευτικη λαικη κυριαρχια πολιτευμα δημοψηφισμα',
  },
  {
    id: 'faq-human-rights',
    question: 'Ποιες είναι οι κατηγορίες των ανθρωπίνων δικαιωμάτων;',
    answer:
      'Τα ανθρώπινα δικαιώματα διακρίνονται σε τρεις βασικές κατηγορίες: 1) Ατομικά δικαιώματα (προστατεύουν την ελευθερία, τη ζωή και την ιδιωτικότητα από κρατική παρέμβαση), 2) Κοινωνικά δικαιώματα (παιδεία, υγεία, εργασία, κοινωνική ασφάλιση) και 3) Πολιτικά δικαιώματα (δικαίωμα ψήφου, εκλέγεσθαι και συμμετοχής στα κοινά).',
    moduleId: 'MOD-07',
    extraKeywords:
      'ανθρωπινα δικαιωματα κατηγοριες ατομικα κοινωνικα πολιτικα ισοτητα υποχρεωσεις',
  },
  {
    id: 'faq-local-gov',
    question: 'Τι είναι η Τοπική Αυτοδιοίκηση (Δήμοι & Περιφέρειες);',
    answer:
      'Η Τοπική Αυτοδιοίκηση επιτρέπει στους πολίτες να διοικούν τις τοπικές υποθέσεις μέσω αιρετών εκπροσώπων και έχει δύο βαθμούς: τους Δήμους (Α΄ βαθμός, κοντά στη γειτονιά — καθαριότητα, σχολεία, πράσινο) και τις Περιφέρειες (Β΄ βαθμός — ευρύτερα έργα, υποδομές, πολιτική προστασία). Μαζί με τον εθελοντισμό βελτιώνουν την ποιότητα ζωής.',
    moduleId: 'MOD-09',
    extraKeywords:
      'τοπικη αυτοδιοικηση δημος δημοι περιφερεια περιφερειες δημαρχος περιφερειαρχης εθελοντισμος',
  },
  {
    id: 'faq-eu',
    question: 'Τι προσφέρει η Ευρωπαϊκή Ένωση στους πολίτες;',
    answer:
      'Η Ευρωπαϊκή Ένωση (Ε.Ε.) ενώνει 27 ευρωπαϊκά κράτη με στόχο την ειρήνη, τη δημοκρατία και τη συνεργασία. Οι Ευρωπαίοι πολίτες απολαμβάνουν ελεύθερη κυκλοφορία, διαμονή και εργασία στα κράτη-μέλη, προγράμματα σπουδών όπως το Erasmus+, κοινό νόμισμα (ευρώ) σε πολλές χώρες και δικαίωμα ψήφου για το Ευρωπαϊκό Κοινοβούλιο.',
    moduleId: 'MOD-10',
    extraKeywords:
      'ευρωπαικη ενωση εε ευρωπη σουμαν erasmus ευρωκοινοβουλιο ευρω κρατη μελη',
  },
  {
    id: 'faq-un',
    question: 'Ποιος είναι ο ρόλος του ΟΗΕ;',
    answer:
      'Ο Οργανισμός Ηνωμένων Εθνών (ΟΗΕ) ιδρύθηκε το 1945, μετά τον Β΄ Παγκόσμιο Πόλεμο, με βασικό σκοπό τη διατήρηση της παγκόσμιας ειρήνης και ασφάλειας, τον σεβασμό του Διεθνούς Δικαίου και των ανθρωπίνων δικαιωμάτων, καθώς και την ανθρωπιστική βοήθεια μέσω εξειδικευμένων οργανισμών όπως η UNICEF (παιδιά) και η UNESCO (παιδεία, επιστήμη, πολιτισμός).',
    moduleId: 'MOD-11',
    extraKeywords:
      'οηε ηνωμενα εθνη ρολος ειρηνη unicef unesco διεθνες δικαιο κυανοκρανοι 1945',
  },
  {
    id: 'faq-sustainable-dev',
    question: 'Τι σημαίνει βιώσιμη ανάπτυξη;',
    answer:
      'Βιώσιμη (ή αειφόρος) ανάπτυξη σημαίνει να καλύπτουμε τις σημερινές μας ανάγκες χωρίς να στερούμε από τις επόμενες γενιές τη δυνατότητα να καλύψουν τις δικές τους. Στηρίζεται στην ισορροπία τριών πυλώνων: οικονομική πρόοδος, κοινωνική δικαιοσύνη και προστασία του περιβάλλοντος.',
    moduleId: 'MOD-12',
    extraKeywords:
      'βιωσιμη αναπτυξη αειφορος αειφορια περιβαλλον κλιμα παγκοσμιοποιηση ατζεντα 2030',
  },
];

export const SOLON_CURATED_FAQS: StudyFaqItem[] = RAW_CURATED_FAQS.map((item) => {
  const moduleLabel = buildModuleLabel(item.moduleId);
  return {
    id: item.id,
    question: item.question,
    answer: item.answer,
    moduleId: item.moduleId,
    moduleLabel,
    isKeyQuestion: true,
    searchText: buildSearchText([item.question, item.answer, item.extraKeywords, moduleLabel]),
  };
});

let cachedAllFaqs: StudyFaqItem[] | null = null;
let cachedGlossaryItems: StudyGlossaryItem[] | null = null;

export function getAllStudyFaqs(): StudyFaqItem[] {
  if (cachedAllFaqs) return cachedAllFaqs;

  const comprehensionFaqs: StudyFaqItem[] = [];
  for (const mod of CIVIC_MODULES) {
    const moduleLabel = `Ενότητα ${mod.unitNumber} • ${mod.title}`;
    const compList = MODULE_FINAL_EXERCISES[mod.id]?.comprehension ?? [];
    for (const comp of compList) {
      comprehensionFaqs.push({
        id: comp.id,
        question: comp.question,
        answer: comp.modelAnswer,
        moduleId: mod.id,
        moduleLabel,
        isKeyQuestion: false,
        searchText: buildSearchText([comp.question, comp.modelAnswer, moduleLabel]),
      });
    }
  }

  cachedAllFaqs = [...SOLON_CURATED_FAQS, ...comprehensionFaqs];
  return cachedAllFaqs;
}

export function getAllGlossaryItems(): StudyGlossaryItem[] {
  if (cachedGlossaryItems) return cachedGlossaryItems;

  const items: StudyGlossaryItem[] = [];
  for (const mod of CIVIC_MODULES) {
    const moduleLabel = `Ενότητα ${mod.unitNumber} • ${mod.title}`;
    for (const concept of mod.coreConcepts) {
      items.push({
        id: concept.id,
        term: concept.term,
        shortDef: concept.shortDef,
        detailedExplanation: concept.detailedExplanation,
        civicExample: concept.civicExample,
        moduleId: mod.id,
        moduleLabel,
        searchText: buildSearchText([
          concept.term,
          concept.shortDef,
          concept.detailedExplanation,
          concept.civicExample,
          moduleLabel,
        ]),
      });
    }
  }

  cachedGlossaryItems = items;
  return cachedGlossaryItems;
}

const FILLER_WORDS = new Set([
  'σε',
  'τι',
  'να',
  'το',
  'η',
  'ο',
  'τα',
  'οι',
  'του',
  'τησ',
  'των',
  'ειναι',
  'ποια',
  'ποιο',
  'ποιοσ',
  'ποιοι',
  'ποιεσ',
  'μπορω',
  'απο',
  'με',
  'για',
  'και',
  'στην',
  'στον',
  'στο',
  'στη',
  'εχει',
  'κανει',
]);

function applyStemAlias(token: string): string {
  if (token.startsWith('ψηφισ') || token.startsWith('ψηφιζ')) return 'ψηφ';
  if (token.startsWith('στερεοτυπ')) return 'στερεοτυπ';
  if (token.startsWith('προκαταληψ')) return 'προκαταληψ';
  if (token.startsWith('εκλογ')) return 'εκλογ';
  if (token.startsWith('εξουσι')) return 'εξουσι';
  if (token.startsWith('δικαιωμα')) return 'δικαιωμα';
  return token;
}

function filterByModule<T extends { moduleId: string }>(
  items: T[],
  moduleFilter?: string | null
): T[] {
  if (!moduleFilter || moduleFilter === 'ALL') return items;
  return items.filter((item) => item.moduleId === moduleFilter);
}

export function searchStudyGuide(
  query: string,
  moduleFilter?: string | null
): { faqs: StudyFaqItem[]; glossary: StudyGlossaryItem[] } {
  const scopedFaqs = filterByModule(getAllStudyFaqs(), moduleFilter);
  const scopedGlossary = filterByModule(getAllGlossaryItems(), moduleFilter);

  if (!query.trim()) {
    return { faqs: scopedFaqs, glossary: scopedGlossary };
  }

  const preNormalized = normalizeGreek(query).replace(/\bε\.?\s*ε\.?\b/g, 'εε');
  const rawTokens = tokenizeGreek(preNormalized);
  if (rawTokens.length === 0) {
    return { faqs: [], glossary: [] };
  }

  const meaningfulTokens = rawTokens
    .filter((t) => !FILLER_WORDS.has(t))
    .map(applyStemAlias);

  if (meaningfulTokens.length > 0) {
    const matchesMeaningful = (item: { searchText: string }) =>
      meaningfulTokens.every((token) => item.searchText.includes(token));

    return {
      faqs: scopedFaqs.filter(matchesMeaningful),
      glossary: scopedGlossary.filter(matchesMeaningful),
    };
  }

  // User entered only short filler words: require exact whole-word token matches
  // so single letters/particles like "ο" or "τι" do not match arbitrary words.
  const matchesExactRawTokens = (item: { searchText: string }) => {
    const itemTokens = new Set(tokenizeGreek(item.searchText));
    return rawTokens.every((token) => itemTokens.has(token));
  };

  return {
    faqs: scopedFaqs.filter(matchesExactRawTokens),
    glossary: scopedGlossary.filter(matchesExactRawTokens),
  };
}
