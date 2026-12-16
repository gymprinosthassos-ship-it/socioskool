import type { AppLanguage } from '../types';
import type {
  BilingualText,
  BudgetCategory,
  BudgetCategoryId,
  CitizenFaction,
  CitizenFactionId,
  CourtroomCase,
  FactCheckPost,
  MunicipalBudgetAllocations,
  MunicipalEvaluationResult,
  MunicipalShockEvent,
  RightsAdvisor,
  RightsCase,
} from '../types/civicLabs';

export function pickLang(text: BilingualText, lang: AppLanguage = 'el'): string {
  return lang === 'en' ? text.en : text.el;
}

// =====================================================================
// 1. RIGHTS TRIAGE DESK ("Έχω Δικαίωμα;")
// =====================================================================

export const RIGHTS_ADVISORS: RightsAdvisor[] = [
  {
    id: 'art-4',
    icon: '⚖️',
    articleLabel: { el: 'Άρθρο 4', en: 'Article 4' },
    title: { el: 'Ισότητα & Μη Διάκριση', en: 'Equality & Non-Discrimination' },
    summary: {
      el: 'Όλοι οι πολίτες είναι ίσοι ενώπιον του νόμου χωρίς διακρίσεις φύλου, καταγωγής ή πεποιθήσεων.',
      en: 'All citizens are equal before the law without discrimination by origin, gender, or beliefs.',
    },
  },
  {
    id: 'art-9a',
    icon: '🔐',
    articleLabel: { el: 'Άρθρο 9Α', en: 'Article 9A' },
    title: { el: 'Προσωπικά Δεδομένα & Ιδιωτικότητα', en: 'Data Privacy & Protection' },
    summary: {
      el: 'Προστασία από αυθαίρετη συλλογή εικόνας, βιομετρικών στοιχείων και προσωπικών αρχείων.',
      en: 'Protection against arbitrary capture of images, biometrics, and private digital records.',
    },
  },
  {
    id: 'art-11',
    icon: '📢',
    articleLabel: { el: 'Άρθρο 11', en: 'Article 11' },
    title: { el: 'Ειρηνική Συνάθροιση', en: 'Peaceful Assembly' },
    summary: {
      el: 'Δικαίωμα πολιτών και μαθητών να συνέρχονται ειρηνικά και χωρίς όπλα σε δημόσιους χώρους.',
      en: 'Right of citizens and students to gather peacefully without arms in public spaces.',
    },
  },
  {
    id: 'art-14',
    icon: '📰',
    articleLabel: { el: 'Άρθρο 14', en: 'Article 14' },
    title: { el: 'Ελευθερία Λόγου & Τύπου', en: 'Free Speech & Press' },
    summary: {
      el: 'Ελεύθερη έκφραση γνώμης και απαγόρευση προληπτικής λογοκρισίας στον Τύπο και μαθητικά έντυπα.',
      en: 'Freedom of expression and strict ban on prior censorship of press and student publications.',
    },
  },
  {
    id: 'art-16',
    icon: '🎓',
    articleLabel: { el: 'Άρθρο 16', en: 'Article 16' },
    title: { el: 'Δωρεάν Παιδεία & Ένταξη', en: 'Free Education & Inclusion' },
    summary: {
      el: 'Δικαίωμα σε δωρεάν δημόσια εκπαίδευση και ίσες ευκαιρίες πρόσβασης χωρίς οικονομικά εμπόδια.',
      en: 'Right to free public education and equal educational access without financial barriers.',
    },
  },
  {
    id: 'art-24',
    icon: '🌳',
    articleLabel: { el: 'Άρθρο 24', en: 'Article 24' },
    title: { el: 'Προστασία Περιβάλλοντος', en: 'Right to Environment' },
    summary: {
      el: 'Δικαίωμα σε καθαρό περιβάλλον και υποχρέωση Πολιτείας να προστατεύει δάση, νερά και πόλεις.',
      en: 'Right to a healthy environment and state duty to safeguard forests, waters, and urban nature.',
    },
  },
];

export const RIGHTS_DESK_CASES: RightsCase[] = [
  {
    id: 'rc-1',
    clientEmoji: '🧑‍🎨',
    clientName: { el: 'Μαρίνα, Μαθήτρια Γ΄ Γυμνασίου', en: 'Marina, 9th Grade Student' },
    complaint: {
      el: '«Είχαμε κανονίσει ειρηνική πορεία στο διάλειμμα με χαρτόνια για τη σκίαση στην αυλή, και μας είπαν ότι απαγορεύεται κάθε συγκέντρωση διαμαρτυρίας επειδή “χαλάει η εικόνα”.»',
      en: '"We organized a peaceful recess walk with cardboard signs asking for courtyard shade, and were told all peaceful protests are banned because it looks bad."',
    },
    isConstitutionalRight: true,
    advisorId: 'art-11',
    constitutionalRef: { el: 'Άρθρο 11 Συντάγματος', en: 'Constitution Art. 11' },
    explanation: {
      el: 'Η ειρηνική συνάθροιση χωρίς βία ή όπλα προστατεύεται ρητά από το Άρθρο 11 — η ειρηνική διαφωνία είναι δικαίωμα, όχι αταξία.',
      en: 'Peaceful assembly without weapons or violence is explicitly protected under Article 11 — peaceful dissent is a core democratic right.',
    },
  },
  {
    id: 'rc-2',
    clientEmoji: '📷',
    clientName: { el: 'Νίκος, 14 ετών', en: 'Nikos, Age 14' },
    complaint: {
      el: '«Ιδιωτικός φορέας τοποθέτησε κάμερα αναγνώρισης προσώπου πάνω από τις τουαλέτες και δημοσιεύει λίστα απουσιών με φωτογραφίες στον διάδρομο.»',
      en: '"A vendor installed facial-recognition cameras above restroom doors and posts absentee lists with student photos in the hallway."',
    },
    isConstitutionalRight: true,
    advisorId: 'art-9a',
    constitutionalRef: { el: 'Άρθρο 9Α Συντάγματος & GDPR', en: 'Constitution Art. 9A & GDPR' },
    explanation: {
      el: 'Η διαρκής βιομετρική επιτήρηση ανηλίκων και η δημόσια έκθεση προσωπικών δεδομένων παραβιάζουν το Άρθρο 9Α και τον GDPR.',
      en: 'Biometric surveillance of minors and public display of personal records violate Article 9A and EU GDPR safeguards.',
    },
  },
  {
    id: 'rc-3',
    clientEmoji: '🎮',
    clientName: { el: 'Κώστας, Μαθητής Β΄ Γυμνασίου', en: 'Costas, 8th Grade Student' },
    complaint: {
      el: '«Ο ξάδερφός μου δεν μου δανείζει τη νέα του κονσόλα για το Σαββατοκύριακο παρόλο που του είχα δανείσει εγώ τα ακουστικά μου πέρσι!»',
      en: '"My cousin refuses to lend me his new gaming console this weekend even though I lent him my headphones last year!"',
    },
    isConstitutionalRight: false,
    advisorId: null,
    constitutionalRef: { el: 'Προσωπική Διαφωνία (Όχι Συνταγματικό Δικαίωμα)', en: 'Private Disagreement (Not a Constitutional Right)' },
    explanation: {
      el: 'Το Σύνταγμα προστατεύει τα δικαιώματα του πολίτη απέναντι σε αυθαιρεσία εξουσίας ή θεμελιώδεις ελευθερίες — όχι το πότε θα δανείσει κάποιος ένα προσωπικό παιχνίδι.',
      en: 'Constitutional rights protect citizens against state overreach and safeguard core liberties — not private disputes over lending personal games.',
    },
  },
  {
    id: 'rc-4',
    clientEmoji: '⚽',
    clientName: { el: 'Αμίρ, Νέος Κάτοικος της Πόλης', en: 'Amir, New City Resident' },
    complaint: {
      el: '«Ο δημοτικός σύλλογος μου αρνήθηκε την εγγραφή στο ανοιχτό τουρνουά μπάσκετ γειτονιάς μόνο και μόνο λόγω της χώρας καταγωγής μου.»',
      en: '"The municipal sports club barred me from signing up for the open neighborhood basketball league solely because of my national origin."',
    },
    isConstitutionalRight: true,
    advisorId: 'art-4',
    constitutionalRef: { el: 'Άρθρο 4 & 5 Συντάγματος', en: 'Constitution Art. 4 & 5' },
    explanation: {
      el: 'Η ισότητα ενώπιον του νόμου και η απαγόρευση διακρίσεων λόγω καταγωγής είναι θεμελιώδης αρχή της δημοκρατικής πολιτείας.',
      en: 'Equality before the law and non-discrimination based on origin are cornerstone guarantees of democratic citizenship.',
    },
  },
  {
    id: 'rc-5',
    clientEmoji: '✍️',
    clientName: { el: 'Ελένη, Συντάκτρια Σχολικής Εφημερίδας', en: 'Eleni, School Newspaper Editor' },
    complaint: {
      el: '«Κάναμε τεκμηριωμένο ρεπορτάζ για τις σπασμένες βρύσες στο γυμναστήριο και ο υπεύθυνος ζήτησε να του δίνουμε από πριν όλα τα άρθρα για λογοκρισία.»',
      en: '"We published a factual report on broken gym water fountains and leadership demanded to pre-censor every article before printing."',
    },
    isConstitutionalRight: true,
    advisorId: 'art-14',
    constitutionalRef: { el: 'Άρθρο 14 Συντάγματος', en: 'Constitution Art. 14' },
    explanation: {
      el: 'Το Άρθρο 14 κατοχυρώνει την ελευθερία του Τύπου και απαγορεύει ρητά κάθε προληπτική λογοκρισία πριν την κυκλοφορία.',
      en: 'Article 14 safeguards press freedom and strictly prohibits prior government or institutional censorship.',
    },
  },
  {
    id: 'rc-6',
    clientEmoji: '🍕',
    clientName: { el: 'Σοφία, Πελάτισσα Κυλικείου', en: 'Sofia, Canteen Customer' },
    complaint: {
      el: '«Η αγαπημένη μου σπανακόπιτα στο διάλειμμα τελείωσε πριν προλάβω να φτάσω στο κυλικείο στις 10:15!»',
      en: '"My favorite spinach pie sold out at the school canteen before I got in line at 10:15!"',
    },
    isConstitutionalRight: false,
    advisorId: null,
    constitutionalRef: { el: 'Απλή Ενόχληση (Όχι Συνταγματικό Δικαίωμα)', en: 'Everyday Inconvenience (Not a Constitutional Right)' },
    explanation: {
      el: 'Μια sold-out σπανακόπιτα είναι καθημερινή ατυχία — δεν παραβιάζει θεμελιώδες συνταγματικό δικαίωμα!',
      en: 'Running out of your favorite snack is an everyday annoyance — not a constitutional violation!',
    },
  },
  {
    id: 'rc-7',
    clientEmoji: '📚',
    clientName: { el: 'Δήμητρα & Πέτρος, Γονείς', en: 'Dimitra & Petros, Parents' },
    complaint: {
      el: '«Το δημόσιο σχολείο ζητά υποχρεωτικά 20€ από κάθε παιδί για να του επιτραπεί η είσοδος στην αίθουσα Πληροφορικής.»',
      en: '"A public school requires a mandatory €20 fee from each child before allowing access to the Computer Lab."',
    },
    isConstitutionalRight: true,
    advisorId: 'art-16',
    constitutionalRef: { el: 'Άρθρο 16 παρ. 4 Συντάγματος', en: 'Constitution Art. 16(4)' },
    explanation: {
      el: 'Η δημόσια εκπαίδευση είναι δωρεάν για όλους (Άρθρο 16): κανένας μαθητής δεν αποκλείεται από μάθημα ή εργαστήριο λόγω χρημάτων.',
      en: 'Public education is guaranteed free for all under Article 16: no student may be locked out of instruction over fees.',
    },
  },
  {
    id: 'rc-8',
    clientEmoji: '🌿',
    clientName: { el: 'Επιτροπή Κατοίκων Γειτονιάς', en: 'Neighborhood Residents Committee' },
    complaint: {
      el: '«Βιοτεχνία αδειάζει κρυφά χημικά απόβλητα στο ρέμα δίπλα στο σχολείο και ο Δήμος δεν κάνει κανέναν έλεγχο.»',
      en: '"A workshop secretly dumps chemical waste into the creek beside the school while municipal inspectors take zero action."',
    },
    isConstitutionalRight: true,
    advisorId: 'art-24',
    constitutionalRef: { el: 'Άρθρο 24 Συντάγματος', en: 'Constitution Art. 24' },
    explanation: {
      el: 'Το Άρθρο 24 αναγνωρίζει την προστασία του φυσικού περιβάλλοντος ως θεμελιώδες δικαίωμα όλων και υποχρέωση του κράτους.',
      en: 'Article 24 protects the natural environment as a collective right and binds public authorities to enforce safeguards.',
    },
  },
];

// =====================================================================
// 2. FACT-CHECK & DISINFORMATION DESK ("Αρχισυντάκτης Ροής")
// =====================================================================

export const FACT_CHECK_POSTS: FactCheckPost[] = [
  {
    id: 'fc-1',
    handle: '@DimosTransparency',
    authorLabel: { el: 'Επίσημος Δήμος • Επαληθευμένο', en: 'City Transparency Portal • Verified' },
    timestamp: { el: 'πριν 22 λεπτά', en: '22m ago' },
    headline: {
      el: 'Δημοσιεύτηκε ο Απολογισμός Προϋπολογισμού Νεολαίας (€50.000) με όλα τα παραστατικά',
      en: 'Youth Municipal Budget Report (€50,000) Published Openly with Full Receipts',
    },
    body: {
      el: 'Δείτε πού διατέθηκαν τα κονδύλια για σχολικές ράμπες, πράσινες αυλές και ανοιχτά γήπεδα. Τα πρακτικά της συνεδρίασης είναι διαθέσιμα στη Διαύγεια.',
      en: 'Review how funds went to school accessibility ramps, green courtyards, and open courts. Full meeting minutes are attached via public registry.',
    },
    sharesLabel: '420 🔁',
    sourceClue: {
      el: 'Ο σύνδεσμος οδηγεί στην επίσημη πύλη .gov.gr και φέρει ΑΔΑ Διαύγειας.',
      en: 'The link resolves to an official municipal .gov.gr domain with a public registry ID.',
    },
    manipulationClue: {
      el: 'Ουδέτερος, ενημερωτικός τόνος — κανένα κεφαλαίο κραυγής ή συναισθηματικός εκβιασμός.',
      en: 'Neutral, informative tone — zero ALL-CAPS hysteria or emotional bait.',
    },
    crossCheckClue: {
      el: 'Επιβεβαιώνεται ταυτόχρονα από το δελτίο του Μαθητικού Συμβουλίου και 2 τοπικές εφημερίδες.',
      en: 'Cross-confirmed by both Student Council minutes and two independent local outlets.',
    },
    tacticTag: { el: 'Τεκμηριωμένη Είδηση', en: 'Verified Civic Reporting' },
    correctAction: 'publish',
    feedback: {
      el: 'Σωστά! Η ανάρτηση έχει επίσημη πηγή, επαληθεύσιμα έγγραφα και διασταυρωμένα στοιχεία — αξίζει να δημοσιευτεί.',
      en: 'Spot on! The post cites official records, verifiable documents, and corroborated facts — safe to publish.',
    },
  },
  {
    id: 'fc-2',
    handle: '@ShockAlertNews24',
    authorLabel: { el: 'Άγνωστο Blog «Σοκ & Αλήθεια»', en: 'Anonymous Blog "ShockTruth24"' },
    timestamp: { el: 'πριν 8 λεπτά', en: '8m ago' },
    headline: {
      el: 'ΣΟΚ!! ΚΑΤΑΡΓΟΥΝ ΤΑ ΔΙΑΛΕΙΜΜΑΤΑ ΑΠΟ ΔΕΥΤΕΡΑ ΣΕ ΟΛΑ ΤΑ ΓΥΜΝΑΣΙΑ!! ΔΙΑΔΩΣΤΕ ΠΡΙΝ ΤΟ ΚΑΤΕΒΑΣΟΥΝ!!',
      en: 'SHOCK!! RECESS BANNED NATIONWIDE STARTING MONDAY!! SHARE BEFORE THEY DELETE THIS!!',
    },
    body: {
      el: '«Μας είπε έγκυρη πηγή ότι αποφασίστηκε κρυφά χθες βράδυ! Όποιος δεν αντιδράσει τώρα θα μένει κλειδωμένος 7 ώρες!».',
      en: '"An insider told us this passed secretly last night! Forward to 10 chats immediately if you refuse 7-hour lockups!"',
    },
    sharesLabel: '4.9K 🔁',
    sourceClue: {
      el: 'Το site δημιουργήθηκε πριν 3 μέρες χωρίς όνομα συντάκτη ή σύνδεσμο σε ΦΕΚ/εγκύκλιο.',
      en: 'Domain registered 3 days ago with zero named authors and zero legal decree links.',
    },
    manipulationClue: {
      el: 'Τεχνική Κλικ & Πανικού (Clickbait + Emotional Trigger): Κεφαλαία, «ΣΟΚ», πίεση για άμεσο μοίρασμα.',
      en: 'Bad News Tactic — Fear & Emotion Trigger: ALL-CAPS panic plus urgent "share before deleted" pressure.',
    },
    crossCheckClue: {
      el: 'Το επίσημο Υπουργείο Παιδείας και οι εκπαιδευτικές ομοσπονδίες το διέψευσαν κατηγορηματικά.',
      en: 'Officially debunked by both the Ministry of Education and teacher unions.',
    },
    tacticTag: { el: 'Εκφοβισμός & Clickbait', en: 'Emotional Fear-Bait' },
    correctAction: 'reject',
    feedback: {
      el: 'Ακριβώς! Εντόπισες ανώνυμη πηγή, πανικό χωρίς κανένα έγγραφο και πίεση «διαδώστε τώρα». Απόρριψη!',
      en: 'Bullseye! Anonymous domain, panic framing with zero decree proof, and urgent share pressure. Reject!',
    },
  },
  {
    id: 'fc-3',
    handle: '@Sxo1iko_SyMvoulio_Real',
    authorLabel: { el: 'Ψευδής Κλώνος 15μελούς (Προσοχή στο "1" & "o")', en: 'Impersonator Handle (Note "1" replacing "l")' },
    timestamp: { el: 'πριν 14 λεπτά', en: '14m ago' },
    headline: {
      el: 'ΕΚΤΑΚΤΟ: Η υποψήφια Α.Κ. αποσύρεται και χαρίζει τις ψήφους της στη Γ΄ τάξη!',
      en: 'BREAKING: Candidate A.K. drops out of Student Council race and transfers her votes!',
    },
    body: {
      el: '«Καλησπέρα, αποχωρώ από τις αυριανές εκλογές, μη με ψηφίσετε, βάλτε σταυρό μόνο στη λίστα #4.»',
      en: '"Hi all, I’m withdrawing from tomorrow’s ballot — please do NOT vote for me, switch to slate #4!"',
    },
    sharesLabel: '1.8K 🔁',
    sourceClue: {
      el: 'Πλαστοπροσωπία! Το όνομα χρήστη έχει αριθμό "1" αντί για "l" (@Sxo1iko), ενώ ο επίσημος λογαριασμός έχει 400 ακόλουθους.',
      en: 'Impersonation trap! Handle swaps letter "l" for "1", created yesterday with 3 followers.',
    },
    manipulationClue: {
      el: 'Τεχνική Πλαστοπροσωπίας: Μιμείται το σήμα και ύφος του 15μελούς λίγες ώρες πριν την κάλπη.',
      en: 'Bad News Tactic — Impersonation: Spoofs official council branding hours before polls open.',
    },
    crossCheckClue: {
      el: 'Η ίδια η υποψήφια διέψευσε την ανάρτηση στο σχολικό βήμα πριν 5 λεπτά.',
      en: 'The candidate personally confirmed she is still running 5 minutes ago.',
    },
    tacticTag: { el: 'Πλαστοπροσωπία (Impersonation)', en: 'Account Impersonation' },
    correctAction: 'reject',
    feedback: {
      el: 'Πολύ παρατηρητικός/ή! Τα παραπλανητικά γράμματα στα handles (π.χ. 1 αντί l) είναι κλασική παγίδα εκλογικής παραπληροφόρησης.',
      en: 'Sharp catch! Lookalike character swaps in handles (typosquatting) are a classic election interference trick.',
    },
  },
  {
    id: 'fc-4',
    handle: '@EcoWatchLocal',
    authorLabel: { el: 'Τοπικό Δίκτυο Νέων', en: 'Local Youth Network' },
    timestamp: { el: 'πριν 39 λεπτά', en: '39m ago' },
    headline: {
      el: '«ΚΟΜΜΕΝΟ ΓΡΑΦΗΜΑ: Εκτοξεύτηκε 400% η ενέργεια στο σχολείο, οι ηλιακοί συλλέκτες απέτυχαν!»',
      en: '"MISLEADING CHART: School energy costs exploded 400% — rooftop solar totally failed!"',
    },
    body: {
      el: 'Επισυνάπτεται γράφημα με τεράστια κόκκινη μπάρα για τον Ιανουάριο (χωρίς αριθμούς στον άξονα) έναντι του Αυγούστου που το σχολείο ήταν κλειστό.',
      en: 'Chart displays a towering red bar for January (axis cropped from 95 to 100) compared against August during summer break.',
    },
    sharesLabel: '910 🔁',
    sourceClue: {
      el: 'Ο πάροχος ηλεκτρισμού υπάρχει, αλλά ο συντάκτης έκοψε το κάτω μέρος της κλίμακας του γραφήματος.',
      en: 'Real utility data exists, yet the uploader cropped the Y-axis baseline.',
    },
    manipulationClue: {
      el: 'Μισή Αλήθεια / Κομμένος Άξονας & Σύγκριση ανόμοιων μηνών (κλειστό σχολείο Αυγούστου vs θέρμανση Ιανουαρίου).',
      en: 'Misleading Framing: Truncated Y-axis plus apples-to-oranges seasonal comparison (closed August vs heated January).',
    },
    crossCheckClue: {
      el: 'Σε ετήσια σύγκριση Ιανουάριος-προς-Ιανουάριο, το ρεύμα μειώθηκε στην πραγματικότητα κατά 38%.',
      en: 'Year-over-year January bills actually fell 38% thanks to rooftop solar.',
    },
    tacticTag: { el: 'Παραπλανητικό Γράφημα', en: 'Misleading Visual Framing' },
    correctAction: 'flag',
    feedback: {
      el: 'Εξαιρετικά! Εφόσον υπάρχουν πραγματικοί λογαριασμοί αλλά παρουσιάζονται παραπλανητικά, βάζουμε Επισήμανση Πλαισίου (Context Flag) με τα ετήσια δεδομένα.',
      en: 'Great editorial call! When real data is cherry-picked or cropped, attaching a Context Flag clarifies the truth.',
    },
  },
  {
    id: 'fc-5',
    handle: '@CleanRiverAwards',
    authorLabel: { el: 'Πράσινη Βραδιά Πόλης (Χορηγούμενο)', en: 'Green City Gala (Sponsored)' },
    timestamp: { el: 'πριν 1 ώρα', en: '1h ago' },
    headline: {
      el: 'Το Εργοστάσιο Χημικών “Δέλτα” βραβεύεται ως ο Νο1 Πρωταθλητής Καθαρού Περιβάλλοντος!',
      en: 'Delta Chemicals Awarded #1 Eco-Champion of the Year!',
    },
    body: {
      el: '«Με μια δωρεά 50 κάδων ανακύκλωσης, η Δέλτα αποδεικνύει έμπρακτα ότι φροντίζει το ποτάμι μας!»',
      en: '"With a generous donation of 50 recycling bins, Delta proves its deep commitment to our river!"',
    },
    sharesLabel: '640 🔁',
    sourceClue: {
      el: 'Η εκδήλωση χρηματοδοτήθηκε 100% από την ίδια την εταιρεία (#Sponsored), όχι από ανεξάρτητο φορέα.',
      en: 'Award gala was fully financed by Delta’s own PR budget — zero independent jury.',
    },
    manipulationClue: {
      el: 'Τεχνική Greenwashing (Πράσινο Ξέπλυμα): Κρύβει ρύπανση πίσω από μια μικρή διαφημιστική δωρεά.',
      en: 'Greenwashing Manipulation: Uses tiny visible perks to distract from heavy industrial emissions.',
    },
    crossCheckClue: {
      el: 'Πρόσφατη έκθεση Περιβαλλοντικών Επιθεωρητών επέβαλε στην ίδια εταιρεία πρόστιμο για ρύπανση υδάτων.',
      en: 'Environmental inspectors fined the very same plant last month for water pollution.',
    },
    tacticTag: { el: 'Κρυφή Χορηγία / Greenwashing', en: 'Hidden Ad / Greenwashing' },
    correctAction: 'flag',
    feedback: {
      el: 'Σωστά! Προσθέτουμε Επισήμανση Χορηγίας & Πραγματικού Ελέγχου ώστε οι αναγνώστες να γνωρίζουν τη σύγκρουση συμφερόντων.',
      en: 'Well judged! Flagging paid promotion + inspector findings protects readers from corporate greenwashing.',
    },
  },
  {
    id: 'fc-6',
    handle: '@RumorWhisperer99',
    authorLabel: { el: 'Ανώνυμος Λογαριασμός Confessions', en: 'Anonymous Confessions Account' },
    timestamp: { el: 'πριν 4 λεπτά', en: '4m ago' },
    headline: {
      el: 'ΑΚΟΥΣΤΗΚΕ ΟΤΙ Ο ΤΑΜΙΑΣ ΠΗΡΕ 1.200€ ΑΠΟ ΤΟ ΤΑΜΕΙΟ ΓΙΑ ΤΙΣ ΔΙΑΚΟΠΕΣ ΤΟΥ — ΟΝΟΜΑΤΑ ΣΤΟ BIO!',
      en: 'RUMOR: CLASS TREASURER STOLE €1,200 FOR VACATION — FULL NAME IN BIO!',
    },
    body: {
      el: '«Δεν έχω αποδείξεις αλλά “όλοι ξέρουν” τι έγινε στο 15μελές. Κάντε share να μάθει όλο το σχολείο!»',
      en: '"No receipts yet, just rumors — everybody knows! Share fast to expose them!"',
    },
    sharesLabel: '2.4K 🔁',
    sourceClue: {
      el: 'Μηδενικά στοιχεία — ο ίδιος ο λογαριασμός παραδέχεται «δεν έχω αποδείξεις» και προσβάλλει ανήλικο.',
      en: 'Zero documentation — account explicitly admits "no receipts yet" while naming a minor.',
    },
    manipulationClue: {
      el: 'Συνδυασμός Συκοφαντίας, Πόλωσης & Παραβίασης Τεκμηρίου Αθωότητας.',
      en: 'Defamation + Polarization targeting a minor without due process.',
    },
    crossCheckClue: {
      el: 'Η Επιτροπή Διαφάνειας ανάρτησε τα βιβλία ταμείου: τα χρήματα βρίσκονται κανονικά στην τράπεζα.',
      en: 'Audit ledger confirms every euro remains accounted for in the school bank account.',
    },
    tacticTag: { el: 'Συκοφαντία & Πόλωση', en: 'Defamation & Rumor Mill' },
    correctAction: 'reject',
    feedback: {
      el: 'Άριστα! Ποτέ δεν δημοσιεύουμε ανώνυμες συκοφαντίες χωρίς αποδείξεις — σέβεσαι το τεκμήριο αθωότητας και το Άρθρο 5.',
      en: 'Spotless call! Unverified defamation attacking minors must always be rejected.',
    },
  },
];

// =====================================================================
// 3. MUNICIPAL PIE BUDGET LAB ("Η Πίτα του Δήμου")
// =====================================================================

export const BUDGET_CATEGORIES: BudgetCategory[] = [
  {
    id: 'schools',
    icon: '🏫',
    hex: '#0284c7',
    label: { el: 'Σχολεία & Εργαστήρια', en: 'Schools & Learning Labs' },
    shortLabel: { el: 'Σχολεία', en: 'Schools' },
    description: {
      el: 'Θέρμανση, σκίαση αυλής, βιβλία, υπολογιστές και διδακτική στήριξη.',
      en: 'Heating, shaded yards, libraries, laptops, and free peer tutoring.',
    },
  },
  {
    id: 'accessibility',
    icon: '♿',
    hex: '#10b981',
    label: { el: 'Προσβασιμότητα & Υγεία', en: 'Accessibility & Health' },
    shortLabel: { el: 'Προσβασιμότητα', en: 'Inclusion' },
    description: {
      el: 'Ράμπες, ανελκυστήρες, απινιδωτές, ιατρεία γειτονιάς & ίσες ευκαιρίες.',
      en: 'Ramps, elevators, school nurses, defibrillators & disability inclusion.',
    },
  },
  {
    id: 'climate',
    icon: '🌳',
    hex: '#16a34a',
    label: { el: 'Πράσινο & Κλιματική Δράση', en: 'Green Spaces & Climate' },
    shortLabel: { el: 'Πράσινο', en: 'Climate' },
    description: {
      el: 'Δέντρα, ηλιακά πάνελ σε δημόσια κτίρια, ψύκτες νερού & ανακύκλωση.',
      en: 'Urban shade trees, rooftop solar panels, refill fountains & recycling.',
    },
  },
  {
    id: 'culture',
    icon: '🎭',
    hex: '#8b5cf6',
    label: { el: 'Νεολαία, Αθλητισμός & Πολιτισμός', en: 'Youth, Sports & Culture' },
    shortLabel: { el: 'Νεολαία & Τέχνη', en: 'Culture' },
    description: {
      el: 'Ανοιχτά γήπεδα, μουσικές λέσχες, φεστιβάλ, δωρεάν συναυλίες γειτονιάς.',
      en: 'Open courts, youth music labs, neighborhood cultural festivals.',
    },
  },
  {
    id: 'safety',
    icon: '🚲',
    hex: '#f59e0b',
    label: { el: 'Ασφαλείς Δρόμοι & Φωτισμός', en: 'Safe Streets & Lighting' },
    shortLabel: { el: 'Οδική Ασφάλεια', en: 'Streets' },
    description: {
      el: 'Διαβάσεις έξω από σχολεία, ποδηλατόδρομοι & έξυπνος φωτισμός LED.',
      en: 'Pedestrian school crossings, bike lanes & low-energy street lighting.',
    },
  },
  {
    id: 'reserve',
    icon: '🧰',
    hex: '#ef4444',
    label: { el: 'Αποθεματικό Έκτακτης Κρίσης', en: 'Emergency Crisis Reserve' },
    shortLabel: { el: 'Αποθεματικό', en: 'Reserve' },
    description: {
      el: 'Άμεσα διαθέσιμα χρήματα για καύσωνα, πλημμύρα ή ξαφνική βλάβη υποδομών.',
      en: 'Fast reserve fund for heatwaves, storm repairs, or sudden utility spikes.',
    },
  },
];

export const CITIZEN_FACTIONS: CitizenFaction[] = [
  {
    id: 'youth',
    emoji: '🧑‍🎓',
    label: { el: 'Μαθητές & Νεολαία', en: 'Students & Youth' },
    weights: { schools: 1.5, culture: 1.6, climate: 1.0, accessibility: 0.7 },
  },
  {
    id: 'families',
    emoji: '👨‍👩‍👧',
    label: { el: 'Οικογένειες & Γονείς', en: 'Families & Parents' },
    weights: { schools: 1.8, safety: 1.5, accessibility: 1.1, reserve: 0.5 },
  },
  {
    id: 'seniors',
    emoji: '👵',
    label: { el: 'Ηλικιωμένοι & Άτομα ΑμεΑ', en: 'Seniors & Disability Advocates' },
    weights: { accessibility: 1.9, safety: 1.3, reserve: 1.0, culture: 0.5 },
  },
  {
    id: 'eco',
    emoji: '🌍',
    label: { el: 'Οικολόγοι & Επιμελητήριο', en: 'Eco & Sustainability Advocates' },
    weights: { climate: 1.9, reserve: 1.1, safety: 0.9, schools: 0.8 },
  },
];

export const MUNICIPAL_SHOCK_EVENTS: MunicipalShockEvent[] = [
  {
    id: 'heatwave-42c',
    icon: '☀️',
    title: {
      el: 'Απρόοπτο Έτους: Παρατεταμένος Καύσωνας 42°C τον Ιούνιο',
      en: 'Annual Shock: Prolonged 42°C Heatwave During June Exams',
    },
    description: {
      el: 'Οι αίθουσες βράζουν και χρειάζεται άμεση σκίαση & ψύξη 25.000€ (εκ των οποίων 15.000€ από αποθεματικό & πράσινη υποδομή).',
      en: 'Classrooms overheat and require €25,000 immediate cooling & green shade (backed by reserve & green infrastructure).',
    },
    requiredReserve: 15,
    requiredKeyCategory: 'climate',
    requiredKeyMinimum: 15,
    survivedLesson: {
      el: 'Το αποθεματικό και οι πράσινες υποδομές σκίασης έσωσαν τα σχολεία από κλείσιμο χωρίς χρέος!',
      en: 'Smart emergency reserve + shade investments kept schools open without going into deficit!',
    },
    deficitLesson: {
      el: 'Χωρίς επαρκές αποθεματικό και πράσινη θωράκιση, ο Δήμος δανείστηκε ακριβά την τελευταία στιγμή.',
      en: 'With thin emergency reserves and weak climate prep, city hall fell into costly emergency debt.',
    },
  },
  {
    id: 'flash-flood',
    icon: '⛈️',
    title: {
      el: 'Απρόοπτο Έτους: Ξαφνική Καταιγίδα & Ζημιές σε Διαβάσεις',
      en: 'Annual Shock: Flash Storm & School Crossing Damage',
    },
    description: {
      el: 'Ισχυρή νεροποντή πλημμυρίζει αυλές και διαβάσεις. Απαιτείται άμεση αποκατάσταση με αποθεματικό & έργα ασφάλειας.',
      en: 'Heavy storm floods courtyards and crosswalks, demanding rapid repair reserve plus safe street funding.',
    },
    requiredReserve: 15,
    requiredKeyCategory: 'safety',
    requiredKeyMinimum: 15,
    survivedLesson: {
      el: 'Ο προληπτικός σχεδιασμός και το αποθεματικό κράτησαν τους δρόμους ασφαλείς σε 48 ώρες.',
      en: 'Preventive street drainage plus healthy reserves restored safe routes within 48 hours.',
    },
    deficitLesson: {
      el: 'Το μηδενικό ή χαμηλό αποθεματικό καθυστέρησε τις επισκευές έξω από τα σχολεία.',
      en: 'Low reserves delayed urgent sidewalk repairs outside school gates.',
    },
  },
  {
    id: 'energy-spike',
    icon: '⚡',
    title: {
      el: 'Απρόοπτο Έτους: Άλμα Λογαριασμών Ενέργειας Χειμώνα',
      en: 'Annual Shock: Winter Heating & Power Price Spike',
    },
    description: {
      el: 'Το κόστος θέρμανσης σχολείων ανεβαίνει 35%. Όσοι επένδυσαν σε σχολεία & αποθεματικό κρατούν την πόλη όρθια.',
      en: 'Heating bills jump 35%. Budgets pairing strong school funding with emergency reserve weather the winter.',
    },
    requiredReserve: 15,
    requiredKeyCategory: 'schools',
    requiredKeyMinimum: 20,
    survivedLesson: {
      el: 'Τα σχολεία έμειναν ζεστά και ανοιχτά όλο τον χειμώνα χάρη στην ισορροπία προνοητικότητας.',
      en: 'Schools stayed warm and open all winter thanks to balanced foresight.',
    },
    deficitLesson: {
      el: 'Έγιναν αναγκαστικές περικοπές στη μέση της χρονιάς επειδή όλα τα χρήματα ξοδεύτηκαν χωρίς αποθεματικό.',
      en: 'Mid-year cuts hit school clubs because zero cushion remained for heating spikes.',
    },
  },
];

export const DEFAULT_MUNICIPAL_ALLOCATIONS: MunicipalBudgetAllocations = {
  schools: 20,
  accessibility: 15,
  climate: 15,
  culture: 15,
  safety: 20,
  reserve: 15,
};

function clampPercent(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

export function computeFactionScores(
  allocations: MunicipalBudgetAllocations
): Record<CitizenFactionId, number> {
  const result = {} as Record<CitizenFactionId, number>;
  for (const faction of CITIZEN_FACTIONS) {
    let weighted = 0;
    let totalWeight = 0;
    for (const [catId, weight] of Object.entries(faction.weights) as [BudgetCategoryId, number][]) {
      // A 20% budget share on a preferred category corresponds to ~85 satisfaction contribution
      const catScore = Math.min(100, (allocations[catId] ?? 0) * 4.2);
      weighted += catScore * weight;
      totalWeight += weight;
    }
    const base = totalWeight > 0 ? weighted / totalWeight : 50;
    // Penalize zeroed categories to teach inclusive balancing
    const zeroCount = Object.values(allocations).filter((v) => v < 5).length;
    result[faction.id] = clampPercent(base - zeroCount * 6 + 15);
  }
  return result;
}

export function evaluateMunicipalBudget(
  allocations: MunicipalBudgetAllocations,
  eventId: string
): MunicipalEvaluationResult {
  const totalAllocated = Object.values(allocations).reduce((acc, v) => acc + v, 0);
  const event =
    MUNICIPAL_SHOCK_EVENTS.find((e) => e.id === eventId) ?? MUNICIPAL_SHOCK_EVENTS[0];
  const factionScores = computeFactionScores(allocations);

  const reserve = allocations.reserve ?? 0;
  const keyVal = allocations[event.requiredKeyCategory] ?? 0;
  const reserveGap = Math.max(0, event.requiredReserve - reserve);
  const keyGap = Math.max(0, event.requiredKeyMinimum - keyVal);
  const budgetPenalty = totalAllocated > 100 ? (totalAllocated - 100) * 2 : 0;
  const deficitAmount = (reserveGap + Math.round(keyGap * 0.5)) * 1000;
  const survivedCrisis = reserveGap === 0 && keyGap <= 5 && totalAllocated === 100;

  const avgSatisfaction =
    Object.values(factionScores).reduce((a, b) => a + b, 0) / CITIZEN_FACTIONS.length;
  const resilienceScore = clampPercent(
    avgSatisfaction * 0.65 + (reserve >= event.requiredReserve ? 30 : reserve * 1.5) - keyGap * 1.5 - budgetPenalty
  );

  let ratingGrade: 'A' | 'B' | 'C' | 'D' = 'D';
  if (survivedCrisis && resilienceScore >= 75) ratingGrade = 'A';
  else if (resilienceScore >= 60 && deficitAmount <= 8000) ratingGrade = 'B';
  else if (resilienceScore >= 45) ratingGrade = 'C';

  return {
    totalAllocated,
    factionScores,
    resilienceScore,
    survivedCrisis,
    deficitAmount,
    ratingGrade,
    summaryEl: survivedCrisis
      ? `Επιτυχής αντοχή! Η πόλη κάλυψε το απρόοπτο χωρίς έλλειμμα (Ανθεκτικότητα ${resilienceScore}%).`
      : `Ο Δήμος παρουσίασε έκτακτο έλλειμμα ${deficitAmount.toLocaleString('el-GR')}€ κατά το απρόοπτο.`,
    summaryEn: survivedCrisis
      ? `Crisis weathered! Your city absorbed the shock with €0 deficit (Resilience ${resilienceScore}%).`
      : `City hall ran a €${deficitAmount.toLocaleString('en-US')} emergency shortfall during the shock.`,
    lessonEl: pickLang(survivedCrisis ? event.survivedLesson : event.deficitLesson, 'el'),
    lessonEn: pickLang(survivedCrisis ? event.survivedLesson : event.deficitLesson, 'en'),
  };
}

// =====================================================================
// 4. CLASSROOM CONSTITUTIONAL JUDGE ("Ο Δικαστής της Τάξης")
// =====================================================================

export const COURTROOM_CASES: CourtroomCase[] = [
  {
    id: 'cj-1',
    title: {
      el: 'Υπόθεση 1: Σατιρικό Σκίτσο vs Προσωπική Τιμή Συμμαθητή',
      en: 'Case 1: Student Satire Post vs Personal Dignity',
    },
    rightA: { el: 'Ελευθερία Έκφρασης (Άρθρο 14)', en: 'Freedom of Expression (Art. 14)' },
    rightB: { el: 'Προστασία Προσωπικότητας (Άρθρο 5)', en: 'Human Dignity & Personality (Art. 5)' },
    caseSummary: {
      el: 'Η σχολική σατιρική στήλη δημοσιεύει γελοιογραφία που ασκεί σκληρή κριτική στον πρόεδρο του 15μελούς για τις υποσχέσεις του — χωρίς όμως προσβλητικά ψέματα για την προσωπική του ζωή.',
      en: 'A campus satire column prints a sharp cartoon mocking the Student Council President’s unkept campaign promises — without spreading lies about his private life.',
    },
    briefA: {
      el: '«Η δημοκρατική σάτιρα και η κριτική σε εκλεγμένους εκπροσώπους είναι βασικός πυλώνας της ελευθερίας του λόγου (Άρθρο 14 & Άρθρο 10 ΕΣΔΑ).»',
      en: '"Political satire and tough criticism of elected officials are core speech protected by Constitution Art. 14 & ECHR Art. 10."',
    },
    briefB: {
      el: '«Κανείς δεν έχει δικαίωμα να προσβάλλει την αξιοπρέπεια ενός 14χρονου. Η ελευθερία λόγου δεν σημαίνει ασυλία στον εξευτελισμό.»',
      en: '"Nobody holds a license to wound a 14-year-old’s dignity. Free speech is not immunity for public humiliation."',
    },
    evidenceCards: [
      {
        id: 'cj-1-ev1',
        title: { el: 'Εύρημα Α: Περιεχόμενο Σκίτσου', en: 'Evidence A: Cartoon Content' },
        content: {
          el: 'Το σκίτσο σατιρίζει μόνο τη δημόσια υπόσχεση «δωρεάν βρύσες σε κάθε όροφο» — δεν αναφέρει οικογένεια, εμφάνιση ή ψευδή κατηγορία.',
          en: 'The cartoon critiques solely the public campaign promise ("new water fountains on every floor") — zero attacks on looks, family, or false crimes.',
        },
      },
      {
        id: 'cj-1-ev2',
        title: { el: 'Εύρημα Β: Δικαίωμα Απάντησης', en: 'Evidence B: Right of Reply' },
        content: {
          el: 'Η εφημερίδα προσέφερε στον πρόεδρο ίσο χώρο απάντησης στο ίδιο φύλλο για να εξηγήσει τις καθυστερήσεις.',
          en: 'The student editors offered the President equal print space in the same issue to explain budget delays.',
        },
      },
    ],
    rulings: [
      {
        id: 'cj-1-r-a',
        label: {
          el: 'Υπέρ της σάτιρας με ίσο δικαίωμα απάντησης (Αναλογική Προστασία Λόγου)',
          en: 'Uphold public satire paired with an equal Right of Reply (Proportional Balance)',
        },
      },
      {
        id: 'cj-1-r-ban',
        label: {
          el: 'Οριστικό κλείσιμο της εφημερίδας για κάθε κριτική σε εκλεγμένους',
          en: 'Permanently shut down the newspaper from critiquing council officers',
        },
      },
      {
        id: 'cj-1-r-free',
        label: {
          el: 'Πλήρης ασυλία ακόμα και για συκοφαντία ή ιδιωτικές φωτογραφίες',
          en: 'Grant total immunity even for fabricated defamation or private photos',
        },
      },
    ],
    rationales: [
      {
        id: 'cj-1-rat-prop',
        label: {
          el: 'Η πολιτική κριτική σε εκπροσώπους ανέχεται αυξημένη σάτιρα, εφόσον δεν αγγίζει ιδιωτική ζωή/συκοφαντία (Άρθρο 25 Αναλογικότητα).',
          en: 'Critique of elected representatives enjoys wider speech protection when avoiding private-life defamation (Proportionality Art. 25).',
        },
      },
      {
        id: 'cj-1-rat-cens',
        label: {
          el: 'Οι εκλεγμένοι έχουν δικαίωμα να εγκρίνουν από πριν κάθε άρθρο.',
          en: 'Elected officials deserve prior approval over critical student columns.',
        },
      },
      {
        id: 'cj-1-rat-none',
        label: {
          el: 'Δεν υπάρχει κανένα όριο μεταξύ σάτιρας και συκοφαντίας.',
          en: 'There is no legal boundary whatsoever between satire and defamation.',
        },
      },
    ],
    recommendedRulingId: 'cj-1-r-a',
    recommendedRationaleId: 'cj-1-rat-prop',
    realJurisprudence: {
      el: 'Πραγματική Νομολογία (ΕΔΔΑ — Lingens v. Austria & Ελληνικό Σύνταγμα Άρθρο 14/25): Τα δικαστήρια προστατεύουν ευρύτερα τη δημόσια κριτική & σάτιρα απέναντι σε εκλεγμένα πρόσωπα, αρκεί να μην παραβιάζεται η ιδιωτική ζωή ή να διαδίδονται εν γνώσει ψέματα.',
      en: 'Real Jurisprudence (ECHR Lingens v. Austria & Proportionality): Courts give strong protection to satire and criticism of elected figures provided it targets public acts rather than private-life defamation.',
    },
  },
  {
    id: 'cj-2',
    title: {
      el: 'Υπόθεση 2: Διαμαρτυρία στην Πλατεία vs Ελευθερία Κίνησης & Εμπορίου',
      en: 'Case 2: Square Climate Protest vs Transit & Shop Access',
    },
    rightA: { el: 'Δικαίωμα Συνάθροισης (Άρθρο 11)', en: 'Right of Assembly (Art. 11)' },
    rightB: { el: 'Οικονομική Ελευθερία & Κίνηση (Άρθρο 5)', en: 'Free Transit & Commerce (Art. 5)' },
    caseSummary: {
      el: '200 μαθητές δηλώνουν ειρηνική πορεία 90 λεπτών στην κεντρική πλατεία το Σάββατο πρωί. Καταστηματάρχες ζητούν από τον Δήμο καθολική απαγόρευση της πορείας σε όλη την πόλη.',
      en: '200 students notify a peaceful 90-minute climate march on Saturday morning. Local merchants ask City Hall to ban every march across the whole city.',
    },
    briefA: {
      el: '«Ζητήσαμε 90 λεπτά στην πλατεία μέρα με ειρηνικό τρόπο. Η καθολική απαγόρευση ακυρώνει το Άρθρο 11.»',
      en: '"We requested 90 peaceful minutes outdoors. A blanket ban voids Article 11 completely."',
    },
    briefB: {
      el: '«Η κίνηση το Σάββατο πρωί είναι το 40% των εσόδων μας και πρέπει να περνούν ασθενοφόρα και ΑμεΑ.»',
      en: '"Saturday morning brings 40% of weekly sales, plus emergency ambulances and accessible transit need clear lanes."',
    },
    evidenceCards: [
      {
        id: 'cj-2-ev1',
        title: { el: 'Εύρημα Α: Χάρτης Διαδρομής', en: 'Evidence A: Route Map' },
        content: {
          el: 'Ο παράλληλος δρόμος επιτρέπει απρόσκοπτη διέλευση ασθενοφόρων και λεωφορείων αν κρατηθεί ανοιχτή η μία λωρίδα.',
          en: 'An adjacent avenue keeps ambulance and bus corridors 100% open if one lane stays clear.',
        },
      },
      {
        id: 'cj-2-ev2',
        title: { el: 'Εύρημα Β: Προηγούμενη Συμπεριφορά', en: 'Evidence B: Organizing Record' },
        content: {
          el: 'Η μαθητική ομάδα έχει 50μελή ομάδα περιφρούρησης και εγγράφως δέσμευση για άνοιγμα διόδων καταστημάτων.',
          en: 'Organizers pledged 50 trained stewards keeping shop entrances clear throughout the 90 minutes.',
        },
      },
    ],
    rulings: [
      {
        id: 'cj-2-r-bal',
        label: {
          el: 'Επιτρέπεται η ειρηνική πορεία 90′ με ανοιχτή λωρίδα έκτακτης ανάγκης & πρόσβαση πεζοδρομίων',
          en: 'Permit the 90-min march with an open emergency lane & clear shop sidewalks',
        },
      },
      {
        id: 'cj-2-r-ban',
        label: {
          el: 'Ολική απαγόρευση κάθε διαμαρτυρίας σε πλατείες της πόλης τα Σάββατα',
          en: 'Blanket ban on all public demonstrations downtown on Saturdays',
        },
      },
      {
        id: 'cj-2-r-close',
        label: {
          el: 'Κλείσιμο όλων των δρόμων και εισόδων καταστημάτων για 12 ώρες',
          en: 'Shut down all surrounding streets and shop access for 12 hours',
        },
      },
    ],
    rationales: [
      {
        id: 'cj-2-rat-bal',
        label: {
          el: 'Πρακτική εναρμόνιση: Η διαμαρτυρία δεν απαγορεύεται προληπτικά — ρυθμίζεται αναλογικά ώστε να συνυπάρχουν κίνηση, καταστήματα & φωνή.',
          en: 'Practical harmonization: Peaceful marches are facilitated proportionally so mobility, shops, and expression coexist.',
        },
      },
      {
        id: 'cj-2-rat-shop',
        label: {
          el: 'Το εμπορικό κέρδος υπερισχύει πάντα της ειρηνικής συνάθροισης.',
          en: 'Retail traffic automatically overrides peaceful assembly rights.',
        },
      },
      {
        id: 'cj-2-rat-all',
        label: {
          el: 'Οι διαδηλωτές μπορούν να αποκλείουν και ασθενοφόρα.',
          en: 'Demonstrators hold an unrestricted right to block emergency ambulances.',
        },
      },
    ],
    recommendedRulingId: 'cj-2-r-bal',
    recommendedRationaleId: 'cj-2-rat-bal',
    realJurisprudence: {
      el: 'Πραγματική Νομολογία (Άρθρο 11 Συντάγματος & ΕΔΔΑ Bukta): Το κράτος έχει θετική υποχρέωση να διευκολύνει ειρηνικές συναθροίσεις, λαμβάνοντας αναλογικά μέτρα ρύθμισης κυκλοφορίας (όχι καθολικές απαγορεύσεις).',
      en: 'Real Jurisprudence (ECHR & Constitutional Law): Authorities bear a positive duty to facilitate peaceful assemblies using proportional lane management rather than blanket bans.',
    },
  },
  {
    id: 'cj-3',
    title: {
      el: 'Υπόθεση 3: Βιομετρικές Κάμερες σε Δημόσιο Πάρκο vs Ιδιωτικότητα',
      en: 'Case 3: Park Facial-Recognition Cameras vs Privacy',
    },
    rightA: { el: 'Δημόσια Ασφάλεια (Κοινό Αγαθό)', en: 'Public Safety (Common Good)' },
    rightB: { el: 'Ιδιωτικότητα & GDPR (Άρθρο 9Α)', en: 'Privacy & GDPR (Art. 9A)' },
    caseSummary: {
      el: 'Μετά από 2 κλοπές ποδηλάτων στο δημοτικό πάρκο νεολαίας, ο Δήμος θέλει 24ωρες κάμερες AI που αποθηκεύουν πρόσωπα κάθε παιδιού για 6 μήνες.',
      en: 'After two bike thefts in a youth park, City Hall proposes 24/7 AI facial-recognition cameras storing every minor’s face scan for 6 months.',
    },
    briefA: {
      el: '«Η ασφάλεια των ποδηλάτων και η αποτροπή παραβατικότητας δικαιολογούν την προηγμένη αναγνώριση προσώπου.»',
      en: '"Preventing bike theft justifies advanced real-time AI facial identification."',
    },
    briefB: {
      el: '«Σύμφωνα με το Άρθρο 9Α και τον Ευρωπαϊκό Κανονισμό AI Act, η μαζική βιομετρική επιτήρηση ανηλίκων είναι δυσανάλογη.»',
      en: '"Under Art. 9A, GDPR, and the EU AI Act, mass biometric tracking of minors is disproportionate."',
    },
    evidenceCards: [
      {
        id: 'cj-3-ev1',
        title: { el: 'Εύρημα Α: Ηπιότερα Μέτρα', en: 'Evidence A: Less Intrusive Options' },
        content: {
          el: 'Ο διπλασιασμός νυχτερινού φωτισμού LED, κλειδωμένες ράγες ποδηλάτων & κλασική κάμερα μόνο στο κλειστό κιόσκι νύχτα έριξαν τις κλοπές 80% σε διπλανό δήμο.',
          en: 'LED lighting, secure bike racks, and after-hours gate-only monitoring cut thefts 80% next door.',
        },
      },
      {
        id: 'cj-3-ev2',
        title: { el: 'Εύρημα Β: Κίνδυνος Διαρροής Δεδομένων', en: 'Evidence B: Data Breach Risk' },
        content: {
          el: 'Αποθήκευση βιομετρικών δεδομένων 1.000 ανηλίκων σε ιδιωτικό cloud εκθέτει τους μαθητές σε μη αναστρέψιμη κλοπή ταυτότητας.',
          en: 'Storing 1,000 minors’ biometric templates on third-party clouds creates irreversible breach risks.',
        },
      },
    ],
    rulings: [
      {
        id: 'cj-3-r-noai',
        label: {
          el: 'Απαγόρευση AI αναγνώρισης προσώπου — Επιβολή φωτισμού LED, φυλασσόμενων θέσεων & νυχτερινής κάμερας εισόδου',
          en: 'Strike down 24/7 AI face scans — Require LED lighting, secure racks & night gate cameras',
        },
      },
      {
        id: 'cj-3-r-allow',
        label: {
          el: 'Έγκριση 24ωρης βιομετρικής καταγραφής όλων των εφήβων για 6 μήνες',
          en: 'Approve 24/7 biometric face storage of every park teen for 6 months',
        },
      },
      {
        id: 'cj-3-r-close',
        label: {
          el: 'Κλείσιμο του πάρκου διά παντός για μαθητές κάτω των 18',
          en: 'Lock out everyone under age 18 from the park permanently',
        },
      },
    ],
    rationales: [
      {
        id: 'cj-3-rat-min',
        label: {
          el: 'Αρχή Αναγκαιότητας & Ελαχιστοποίησης Δεδομένων: Όταν υπάρχει εξίσου αποτελεσματικό ηπιότερο μέτρο (φωτισμός/ράγες), απαγορεύεται το επαχθέστερο (AI βιομετρία).',
          en: 'Necessity & Data Minimization: When less intrusive safeguards work (lighting/racks), mass biometric scanning is unlawful.',
        },
      },
      {
        id: 'cj-3-rat-any',
        label: {
          el: 'Όσο περισσότερα βιομετρικά δεδομένα συλλέγονται, τόσο καλύτερα χωρίς έλεγχο.',
          en: 'Collecting maximum biometric data is always lawful regardless of alternatives.',
        },
      },
      {
        id: 'cj-3-rat-age',
        label: {
          el: 'Η απαγόρευση εισόδου σε νέους λύνει εύκολα τα προβλήματα του πάρκου.',
          en: 'Banning youth from public parks cleanly resolves maintenance risks.',
        },
      },
    ],
    recommendedRulingId: 'cj-3-r-noai',
    recommendedRationaleId: 'cj-3-rat-min',
    realJurisprudence: {
      el: 'Πραγματική Νομολογία (ΑΠΔΠΧ Ελλάδα & EU AI Act): Η Αρχή Προστασίας Δεδομένων και το Δικαστήριο της ΕΕ κρίνουν ότι η μαζική βιομετρική αναγνώριση προσώπου σε δημόσιους χώρους παραβιάζει την αναλογικότητα όταν υπάρχουν ηπιότερα μέτρα ασφαλείας.',
      en: 'Real Jurisprudence (EU CJEU & Data Protection Authorities): Mass live facial recognition in public parks fails GDPR proportionality whenever less intrusive security tools exist.',
    },
  },
  {
    id: 'cj-4',
    title: {
      el: 'Υπόθεση 4: Κλείσιμο Ρυπογόνου Βιοτεχνίας vs 45 Θέσεις Εργασίας',
      en: 'Case 4: Polluting Workshop Pause vs 45 Local Jobs',
    },
    rightA: { el: 'Δικαίωμα στο Περιβάλλον (Άρθρο 24)', en: 'Clean Environment (Art. 24)' },
    rightB: { el: 'Εργασία & Επιχειρηματικότητα (Άρθρο 22 & 5)', en: 'Employment & Enterprise (Art. 22 & 5)' },
    caseSummary: {
      el: 'Βιοτεχνία βαφής 45 εργαζομένων ρυπαίνει το ποτάμι της πόλης πάνω από το όριο ασφαλείας, ενώ υποστηρίζει ότι αν εγκαταστήσει φίλτρα αύριο μπορεί να πτωχεύσει.',
      en: 'A 45-worker dye workshop exceeds safe river pollution limits, claiming immediate filter mandates risk layoffs.',
    },
    briefA: {
      el: '«Η υγεία των παιδιών και το πόσιμο νερό δεν ζυγίζονται σε χρήματα — Άρθρο 24 & Αειφορία.»',
      en: '"Children’s health and clean drinking water cannot be traded away — Constitution Art. 24."',
    },
    briefB: {
      el: '«Αν κλείσουμε απότομα αύριο το εργοστάσιο, 45 οικογένειες γονέων μένουν χωρίς εισόδημα μέσα στη χρονιά.»',
      en: '"Sudden overnight shutdown leaves 45 local families jobless overnight."',
    },
    evidenceCards: [
      {
        id: 'cj-4-ev1',
        title: { el: 'Εύρημα Α: Χρόνος Τοποθέτησης Φίλτρων', en: 'Evidence A: Filter Upgrade Timeline' },
        content: {
          el: 'Τα βιολογικά φίλτρα τοποθετούνται σε 30 μέρες με 40% ευρωπαϊκή πράσινη επιδότηση, αρκεί να σταματήσουν άμεσα οι επικίνδυνες ουσίες.',
          en: 'Certified bio-filters install in 30 days with 40% EU green co-funding once toxic batches halt immediately.',
        },
      },
      {
        id: 'cj-4-ev2',
        title: { el: 'Εύρημα Β: Επίπεδο Τοξικότητας', en: 'Evidence B: Toxicity Test' },
        content: {
          el: 'Το νερό έχει βαρέα μέταλλα πάνω από το επιτρεπτό όριο, απαιτώντας άμεση διακοπή της τοξικής απόρριψης.',
          en: 'Heavy metals exceed safe limits, requiring an immediate halt to untreated toxic discharge.',
        },
      },
    ],
    rulings: [
      {
        id: 'cj-4-r-trans',
        label: {
          el: 'Άμεση διακοπή τοξικών αποβλήτων + 30ήμερο σχέδιο τοποθέτησης φίλτρων με πράσινη επιδότηση & προστασία μισθών',
          en: 'Halt toxic discharge immediately + 30-day green filter mandate protecting worker wages',
        },
      },
      {
        id: 'cj-4-r-pollute',
        label: {
          el: 'Συνέχιση απόρριψης τοξικών αποβλήτων για 5 χρόνια ώστε να σωθούν τα κέρδη',
          en: 'Permit unlimited toxic dumping for 5 years to protect profit margins',
        },
      },
      {
        id: 'cj-4-r-blind',
        label: {
          el: 'Μόνιμη απαγόρευση κάθε βιοτεχνίας χωρίς δικαίωμα συμμόρφωσης με φίλτρα',
          en: 'Permanently ban any plant from upgrading even after full cleanup compliance',
        },
      },
    ],
    rationales: [
      {
        id: 'cj-4-rat-sus',
        label: {
          el: 'Αρχή Βιώσιμης Ανάπτυξης & Πρόληψης: Το μη αναστρέψιμο τοξικό ρίσκο σταματά άμεσα, ενώ δίνεται αναλογικό πλαίσιο καθαρής μετάβασης για τις θέσεις εργασίας.',
          en: 'Sustainability & Prevention: Irreversible toxic harm halts at once while supporting a clean green-transition path for workers.',
        },
      },
      {
        id: 'cj-4-rat-cash',
        label: {
          el: 'Το βραχυπρόθεσμο κέρδος επιτρέπει τη ρύπανση δημόσιων ποταμών.',
          en: 'Short-term profit overrides river safety standards.',
        },
      },
      {
        id: 'cj-4-rat-zero',
        label: {
          el: 'Η βιώσιμη οικονομία απαγορεύει ακόμη και εργοστάσια με μηδενικούς ρύπους.',
          en: 'Environmental law bars even zero-emission certified workshops.',
        },
      },
    ],
    recommendedRulingId: 'cj-4-r-trans',
    recommendedRationaleId: 'cj-4-rat-sus',
    realJurisprudence: {
      el: 'Πραγματική Νομολογία (Συμβούλιο της Επικρατείας — ΣτΕ & Ε.Ε.): Το Άρθρο 24 και η αρχή της Αειφόρου Ανάπτυξης επιβάλλουν να σταματά αμέσως η επικίνδυνη ρύπανση, προωθώντας παράλληλα τεχνολογικό εκσυγχρονισμό και δίκαιη πράσινη μετάβαση.',
      en: 'Real Jurisprudence (Council of State & EU Environmental Law): Sustainable development requires halting toxic emissions immediately while pairing clean filtration rules with just-transition support.',
    },
  },
];
