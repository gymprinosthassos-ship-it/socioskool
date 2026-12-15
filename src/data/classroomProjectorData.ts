import type { AppLanguage } from '../types';

export interface ProjectorDilemma {
  id: string;
  axisLabel: string;
  title: string;
  scenario: string;
  options: [string, string, string];
  plotTwistTitle: string;
  plotTwistText: string;
  constitutionOrRightsRef: string;
  debriefPrompt: string;
}

export const PROJECTOR_DILEMMAS: ProjectorDilemma[] = [
  {
    id: 'ai-cameras-school',
    axisLabel: 'Άξονας 3 • Δικαιώματα & Προσωπικά Δεδομένα',
    title: 'Κάμερες AI στο Σχολείο',
    scenario:
      'Μετά από επαναλαμβανόμενους βανδαλισμούς στο προαύλιο, η Σχολική Επιτροπή προτείνει κάμερες με Τεχνητή Νοημοσύνη (AI) που αναγνωρίζουν πρόσωπα και «ύποπτες κινήσεις» σε πραγματικό χρόνο σε όλους τους διαδρόμους και την αυλή.',
    options: [
      'Ναι, κάμερες AI παντού για μέγιστη ασφάλεια',
      'Μόνο εξωτερικές κάμερες εκτός σχολικού ωραρίου, χωρίς AI αναγνώριση',
      'Όχι κάμερες — ενίσχυση διαμεσολάβησης, φωτισμού και επιτήρησης',
    ],
    plotTwistTitle: 'Ο Αλγόριθμος Έκανε Λάθος!',
    plotTwistText:
      'Στις πρώτες 10 μέρες λειτουργίας, το σύστημα AI ταυτοποίησε εσφαλμένα έναν αθώο μαθητή της Β΄ Γυμνασίου λόγω χαμηλού φωτισμού και ο μαθητής αποκλείστηκε άδικα από τη σχολική εκδρομή πριν εξεταστεί το υλικό.',
    constitutionOrRightsRef:
      'Άρθρο 9Α Συντάγματος (Προστασία Προσωπικών Δεδομένων), Άρθρο 5 παρ. 1 & Κανονισμός GDPR: Κάθε περιορισμός της ιδιωτικότητας ανηλίκων πρέπει να σέβεται την αρχή της αναλογικότητας και το τεκμήριο αθωότητας.',
    debriefPrompt:
      'Πού σταματά η ανάγκη για ασφάλεια και πού αρχίζει η παραβίαση της ιδιωτικότητας; Ποιος φέρει την ευθύνη όταν «φταίει» ένας αλγόριθμος;',
  },
  {
    id: 'youth-budget-50k',
    axisLabel: 'Άξονας 3 • Τοπική Αυτοδιοίκηση & Ενεργός Πολίτης',
    title: 'Προϋπολογισμός Νεολαίας 50.000€',
    scenario:
      'Ο Δήμος διαθέτει 50.000€ μέσω Συμμετοχικού Προϋπολογισμού Νεολαίας και ζητά από τα μαθητικά συμβούλια της πόλης να αποφασίσουν πού θα επενδυθούν τα χρήματα.',
    options: [
      'Ανακαίνιση γηπέδων & ανοιχτό πάρκο skate/άθλησης για όλους',
      'Ψηφιακό εργαστήριο ρομποτικής & δωρεάν στούντιο podcast/τέχνης',
      'Δημιουργία πράσινων σκιερών αυλών & βρύσες φιλτραρισμένου νερού στα σχολεία',
    ],
    plotTwistTitle: 'Έκτακτη Βλάβη Θέρμανσης!',
    plotTwistText:
      'Ενώ οι μαθητές ψήφισαν, σπάει ξαφνικά ο κεντρικός λέβητας του 2ου Γυμνασίου μέσα στον χειμώνα. Η άμεση επισκευή κοστίζει 35.000€ και το αποθεματικό του Δήμου έχει εξαντληθεί.',
    constitutionOrRightsRef:
      'Άρθρο 102 Συντάγματος (Τοπική Αυτοδιοίκηση) & Άρθρο 16 (Δικαίωμα στην Εκπαίδευση): Ο Δήμος οφείλει να ισορροπεί τη δημοκρατική συμμετοχή με την κάλυψη βασικών αναγκών ασφάλειας και υγείας.',
    debriefPrompt:
      'Πρέπει η επείγουσα ανάγκη ενός σχολείου να ακυρώσει μια δημοκρατική ψηφοφορία όλων των νέων ή μπορεί να βρεθεί συμβιβαστική λύση;',
  },
  {
    id: 'viral-deepfake-elections',
    axisLabel: 'Άξονας 1 & 3 • Κοινωνικοποίηση, ΜΜΕ & Εκλογές',
    title: 'Viral Deepfake πριν τις Εκλογές',
    scenario:
      'Δύο μέρες πριν τις εκλογές για το 15μελές Μαθητικό Συμβούλιο, κυκλοφορεί στο TikTok ένα 20δευτερο βίντεο όπου ο επικρατέστερος υποψήφιος φαίνεται να κοροϊδεύει συμμαθητές του.',
    options: [
      'Αποκλεισμός του υποψηφίου άμεσα μέχρι να ξεκαθαρίσει η υπόθεση',
      'Αναβολή των εκλογών για μία εβδομάδα και δημόσιος έλεγχος του βίντεο',
      'Διεξαγωγή κανονικά των εκλογών με ενημέρωση των μαθητών να κρίνουν μόνοι τους',
    ],
    plotTwistTitle: 'Το Βίντεο Ήταν AI Deepfake!',
    plotTwistText:
      'Λίγες ώρες πριν ανοίξουν οι κάλπες, αποδεικνύεται ότι το βίντεο κατασκευάστηκε με AI deepfake από ανώνυμο λογαριασμό. Όμως το έχει ήδη δει όλο το σχολείο και η φήμη του μαθητή έχει πληγεί.',
    constitutionOrRightsRef:
      'Άρθρο 51 Συντάγματος (Ελεύθερη & Γνήσια Εκδήλωση Λαϊκής Θέλησης) & Άρθρο 5 παρ. 1 (Προστασία Προσωπικότητας): Η παραπληροφόρηση αλλοιώνει τη δημοκρατική διαδικασία.',
    debriefPrompt:
      'Πώς προστατεύουμε μια εκλογική διαδικασία από ψηφιακή χειραγώγηση χωρίς να επιτρέπουμε σε κάθε ανώνυμη φήμη να τινάζει τις εκλογές στον αέρα;',
  },
  {
    id: 'free-speech-group-chat',
    axisLabel: 'Άξονας 1 & 3 • Πολιτισμός, Στερεότυπα & Ελευθερία Λόγου',
    title: 'Ελευθερία Λόγου vs. Ρητορική Μίσους στο Group Chat',
    scenario:
      'Σε ομαδική συνομιλία τάξης εκτός σχολικού ωραρίου, ένας μαθητής ανεβάζει προσβλητικά memes για την καταγωγή και τη θρησκεία ενός συμμαθητή του, προκαλώντας αντιδράσεις.',
    options: [
      'Πειθαρχική παρέμβαση από το σχολείο και υποχρεωτική αποκατάσταση',
      'Διαμεσολάβηση από ομάδα συμμαθητών & ψυχολόγο χωρίς τιμωρία',
      'Δεν επεμβαίνει το σχολείο, εφόσον έγινε σε ιδιωτικό chat εκτός ωραρίου',
    ],
    plotTwistTitle: '«Ήταν Απλώς Χιούμορ»… αλλά Έγινε Viral',
    plotTwistText:
      'Ο μαθητής ισχυρίζεται ότι «ήταν απλώς χιούμορ» σε ιδιωτική συνομιλία, όμως screenshots διέρρευσαν σε όλο το σχολείο και ο στοχοποιημένος συμμαθητής αρνείται να έρθει στο μάθημα από ντροπή και φόβο.',
    constitutionOrRightsRef:
      'Άρθρο 14 Συντάγματος (Ελευθερία Έκφρασης) vs. Άρθρο 2 παρ. 1 (Σεβασμός Ανθρώπινης Αξίας) & Νόμος κατά της Ρητορικής Μίσους: Η ελευθερία λόγου σταματά εκεί όπου προσβάλλεται η αξιοπρέπεια και η ασφάλεια του άλλου.',
    debriefPrompt:
      'Πότε σταματά το «αστείο» και ξεκινά ο εκφοβισμός; Έχει όρια η ιδιωτικότητα ενός group chat όταν επηρεάζει τη σχολική κοινότητα;',
  },
  {
    id: 'voting-at-16',
    axisLabel: 'Άξονας 2 & 3 • Πολίτευμα & Εκλογική Συμμετοχή',
    title: 'Ψήφος από τα 16 — Υποχρεωτική ή Προαιρετική;',
    scenario:
      'Η Βουλή συζητά νομοσχέδιο για επέκταση του εκλογικού δικαιώματος στα 16 έτη σε εθνικές και δημοτικές εκλογές. Το debate αφορά το αν οι 16άρηδες πρέπει να ψηφίζουν και με ποιο καθεστώς.',
    options: [
      'Ψήφος στα 16 — Προαιρετική, για όσους νέους θέλουν να συμμετέχουν',
      'Ψήφος στα 16 — Υποχρεωτική, όπως ισχύει τυπικά για όλους τους πολίτες',
      'Παραμονή του ορίου στα 17–18, με ενίσχυση της Πολιτικής Παιδείας πρώτα',
    ],
    plotTwistTitle: 'Αποχή Νέων Πάνω από 55%!',
    plotTwistText:
      'Παρουσιάζονται τα επίσημα στοιχεία των τελευταίων εκλογών: στην ηλικιακή ομάδα 17–24 η αποχή ξεπέρασε το 55%, ενώ τα περισσότερα νομοσχέδια της δεκαετίας εστίασαν κυρίως σε μεγαλύτερες ηλικίες.',
    constitutionOrRightsRef:
      'Άρθρο 51 παρ. 3–5 Συντάγματος (Καθολική, Άμεση, Μυστική Ψηφοφορία & Υποχρεωτικότητα): Η ψήφος είναι ταυτόχρονα πολιτικό δικαίωμα και ευθύνη απέναντι στη δημοκρατία.',
    debriefPrompt:
      'Η υποχρεωτικότητα αυξάνει τη δημοκρατική νομιμοποίηση ή μόνο η ουσιαστική ενημέρωση φέρνει τους νέους στην κάλπη;',
  },
  {
    id: 'eu-phone-ban-schools',
    axisLabel: 'Άξονας 4 • Ευρωπαϊκή Ένωση & Κοινοί Κανόνες',
    title: 'Καθολική Απαγόρευση Κινητών σε Όλα τα Σχολεία της Ε.Ε.',
    scenario:
      'Το Ευρωπαϊκό Κοινοβούλιο εξετάζει ενιαία οδηγία για καθολική απαγόρευση των smartphones σε όλα τα σχολεία των 27 κρατών-μελών καθ’ όλη τη διάρκεια της ημέρας, ακόμα και στα διαλείμματα.',
    options: [
      'Πλήρης απαγόρευση σε όλη την Ε.Ε. με κλείδωμα σε θυρίδες στην είσοδο',
      'Ενιαίο πλαίσιο Ε.Ε., αλλά με εξαιρέσεις για εκπαιδευτική χρήση στην τάξη',
      'Απόφαση κάθε σχολικής κοινότητας (μαθητές, γονείς, καθηγητές) ξεχωριστά',
    ],
    plotTwistTitle: 'Τι Γίνεται με τις Εφαρμογές Υγείας & Προσβασιμότητας;',
    plotTwistText:
      'Οργανώσεις ασθενών και ΑμεΑ επισημαίνουν ότι χιλιάδες μαθητές με διαβήτη τύπου 1, βαρηκοΐα ή μαθησιακές δυσκολίες βασίζονται σε εφαρμογές αισθητήρων γλυκόζης, ακουστικών και υποστηρικτικής ανάγνωσης στο κινητό τους.',
    constitutionOrRightsRef:
      'Χάρτης Θεμελιωδών Δικαιωμάτων Ε.Ε. (Άρθρα 21 & 26 — Μη Διάκριση & Ένταξη ΑμεΑ) & Αρχή της Επικουρικότητας: Οι γενικοί κανόνες δεν επιτρέπεται να αποκλείουν ευάλωτες ομάδες.',
    debriefPrompt:
      'Πώς σχεδιάζουμε δίκαιους κανόνες σε ευρωπαϊκό ή σχολικό επίπεδο ώστε να προστατεύουν την προσοχή μας χωρίς να αποκλείουν κανέναν μαθητή;',
  },
];

export const PROJECTOR_DILEMMAS_EN: ProjectorDilemma[] = [
  {
    id: 'ai-cameras-school',
    axisLabel: 'Axis 3 • Rights & Personal Data',
    title: 'AI Cameras at School',
    scenario:
      'Following repeated night-time vandalism in the schoolyard, the School Board proposes installing Artificial Intelligence (AI) cameras that scan faces and flag "suspicious movements" in real time across all hallways and the courtyard.',
    options: [
      'Yes, deploy AI cameras everywhere for maximum security',
      'Exterior perimeter cameras only outside school hours, with zero AI facial recognition',
      'No cameras — invest in student mediation, better lighting, and staff supervision',
    ],
    plotTwistTitle: 'The Algorithm Made a Mistake!',
    plotTwistText:
      'Within the first 10 days, the AI system misidentifies an innocent Grade 8 student due to low lighting, and the student is unfairly barred from the school field trip before anyone reviews the footage.',
    constitutionOrRightsRef:
      'Constitution Art. 9A (Personal Data Protection), Art. 5(1) & EU GDPR: Any restriction on minors’ privacy must respect the principle of proportionality and the presumption of innocence.',
    debriefPrompt:
      'Where does the legitimate need for safety end and privacy infringement begin? Who bears accountability when an algorithm "makes a mistake"?',
  },
  {
    id: 'youth-budget-50k',
    axisLabel: 'Axis 3 • Local Governance & Active Citizenship',
    title: '€50,000 Youth Participatory Budget',
    scenario:
      'The Municipality allocates €50,000 through a Youth Participatory Budget and invites the city’s student councils to vote on how the funds should be invested.',
    options: [
      'Renovate sports courts & build an open skate/fitness park for all youth',
      'Digital robotics lab & free community podcast/arts studio',
      'Shaded green schoolyards & filtered drinking-water fountains across schools',
    ],
    plotTwistTitle: 'Emergency Heating Breakdown!',
    plotTwistText:
      'Right after the students vote, the central boiler at the 2nd High School breaks down in the middle of winter. Emergency repairs cost €35,000, and the municipality’s contingency fund is depleted.',
    constitutionOrRightsRef:
      'Constitution Art. 102 (Local Self-Government) & Art. 16 (Right to Education): Municipal authorities must balance democratic youth participation with urgent health and safety obligations.',
    debriefPrompt:
      'Should one school’s urgent infrastructure crisis override a city-wide youth democratic vote, or can a transparent compromise be reached?',
  },
  {
    id: 'viral-deepfake-elections',
    axisLabel: 'Axis 1 & 3 • Socialization, Media & Elections',
    title: 'Viral Deepfake Before Elections',
    scenario:
      'Two days before the Student Council elections, a 20-second clip goes viral on TikTok showing the front-runner seemingly mocking classmates.',
    options: [
      'Disqualify the candidate immediately until the case is cleared',
      'Postpone the election for one week and run a public video verification',
      'Hold the election on schedule while briefing students to evaluate the clip critically',
    ],
    plotTwistTitle: 'The Video Was an AI Deepfake!',
    plotTwistText:
      'Hours before polling opens, investigators confirm the clip was fabricated using an AI deepfake tool from an anonymous account. However, the entire school has already seen it and the candidate’s reputation is damaged.',
    constitutionOrRightsRef:
      'Constitution Art. 51 (Free & Genuine Expression of Popular Will) & Art. 5(1) (Protection of Personality): Disinformation distorts democratic choice and harms human dignity.',
    debriefPrompt:
      'How do we protect an election from digital manipulation without allowing any anonymous rumor to derail the democratic calendar?',
  },
  {
    id: 'free-speech-group-chat',
    axisLabel: 'Axis 1 & 3 • Culture, Stereotypes & Free Speech',
    title: 'Free Speech vs. Hate Speech in a Group Chat',
    scenario:
      'In a class group chat outside school hours, a student posts insulting memes targeting a classmate’s ethnic origin and religion, sparking heated reactions.',
    options: [
      'Formal school disciplinary action and mandatory restorative apology',
      'Peer mediation led by trained students & the school psychologist without punishment',
      'No school intervention, since it happened in a private chat outside school hours',
    ],
    plotTwistTitle: '"It Was Just a Joke"… Until It Went Viral',
    plotTwistText:
      'The student claims "it was just humor" among friends, yet screenshots leaked across the entire school and the targeted classmate refuses to attend class out of shame and fear.',
    constitutionOrRightsRef:
      'Constitution Art. 14 (Freedom of Expression) vs. Art. 2(1) (Respect for Human Dignity) & Anti-Hate-Speech Law: Free speech ends where another person’s dignity and safety are violated.',
    debriefPrompt:
      'When does a "joke" cross the line into bullying? Does group-chat privacy have limits once it disrupts the safety of the school community?',
  },
  {
    id: 'voting-at-16',
    axisLabel: 'Axis 2 & 3 • Democracy & Electoral Participation',
    title: 'Voting at 16 — Mandatory or Voluntary?',
    scenario:
      'Parliament is debating a bill to lower the voting age to 16 in national and municipal elections. The debate centers on whether 16-year-olds should vote and under what rules.',
    options: [
      'Voting at 16 — Voluntary, empowering young citizens who choose to participate',
      'Voting at 16 — Mandatory, matching the formal civic duty of all adult citizens',
      'Keep the voting age at 17–18, while strengthening Civic Education in schools first',
    ],
    plotTwistTitle: 'Youth Abstention Tops 55%!',
    plotTwistText:
      'Official statistics from the latest elections are released: among ages 17–24, abstention exceeded 55%, and most legislation passed over the past decade primarily targeted older demographics.',
    constitutionOrRightsRef:
      'Constitution Art. 51(3)–(5) (Universal, Direct, Secret & Civic Duty Ballot): Voting is both a fundamental political right and a shared responsibility toward democracy.',
    debriefPrompt:
      'Does compulsory voting strengthen democratic legitimacy, or does only meaningful civic literacy and trust bring young people to the ballot box?',
  },
  {
    id: 'eu-phone-ban-schools',
    axisLabel: 'Axis 4 • European Union & Common Rules',
    title: 'EU-Wide Smartphone Ban in All Schools',
    scenario:
      'The European Parliament is reviewing a unified directive banning smartphones in all schools across the 27 EU Member States for the entire school day, including breaks.',
    options: [
      'Total EU-wide ban with locked pouches or lockers at every school entrance',
      'Common EU framework with explicit exceptions for supervised classroom learning',
      'Leave the decision to each local school community (students, parents, teachers)',
    ],
    plotTwistTitle: 'What About Health & Accessibility Apps?',
    plotTwistText:
      'Disability and patient advocacy groups warn that thousands of students with Type 1 diabetes, hearing loss, or learning differences rely on smartphone apps for glucose sensors, hearing aids, and assistive reading tools.',
    constitutionOrRightsRef:
      'EU Charter of Fundamental Rights (Arts. 21 & 26 — Non-Discrimination & Inclusion of Persons with Disabilities) & Principle of Subsidiarity: General rules must never exclude vulnerable learners.',
    debriefPrompt:
      'How can we design fair school or European rules that protect student focus without excluding peers who depend on assistive technology?',
  },
];

export function getProjectorDilemmas(lang: AppLanguage = 'el'): ProjectorDilemma[] {
  return lang === 'en' ? PROJECTOR_DILEMMAS_EN : PROJECTOR_DILEMMAS;
}

export interface ProjectorQuizQuestion {
  id: string;
  topicLabel: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const PROJECTOR_QUIZ_EN: ProjectorQuizQuestion[] = [
  {
    id: 'pq-en-01',
    topicLabel: 'Rule of Law & Constitutions',
    question: 'What does "proportionality" require when a public school considers restricting student privacy for safety?',
    options: [
      'Always choosing the strictest possible surveillance available',
      'Using the least intrusive effective measure needed to achieve a legitimate goal',
      'Holding a majority student vote to override constitutional rights',
      'Outsourcing camera monitoring exclusively to private vendors',
    ],
    correctIndex: 1,
    explanation: 'Proportionality ensures limits on fundamental rights are necessary, suitable, and the least intrusive option.',
  },
  {
    id: 'pq-en-02',
    topicLabel: 'Digital Rights & GDPR',
    question: 'Under the EU GDPR (Article 8), why cannot a tech company trade free hardware for biometric tracking of school corridors?',
    options: [
      'Minors receive special protection and cannot have personal data monetized as a commercial bargain',
      'Schools are barred from receiving any computer equipment donations',
      'Only university campuses may use facial recognition on minors',
      'Hardware vendors must wait 30 days before installing classroom devices',
    ],
    correctIndex: 0,
    explanation: 'Children merit specific protection under GDPR; consent is invalid if tied to coercive or commercial data extraction in schools.',
  },
  {
    id: 'pq-en-03',
    topicLabel: 'Separation of Powers',
    question: 'Why must courts remain independent from cabinet ministers and elected majorities?',
    options: [
      'So judges can write new school budgets faster',
      'So legal disputes and constitutional rights are judged fairly without political pressure',
      'So Parliament never needs to debate new legislation',
      'So police forces can bypass judicial warrants during emergencies',
    ],
    correctIndex: 1,
    explanation: 'Judicial independence is an essential check and balance protecting citizens and minorities under the Rule of Law.',
  },
  {
    id: 'pq-en-04',
    topicLabel: 'Democracy & Civil Society',
    question: 'Can a 60% majority vote validly abolish the basic human rights of the remaining 40% in a constitutional democracy?',
    options: [
      'Yes, because democracy means unconditional majority rule in every matter',
      'No — constitutional democracy pairs majority rule with protected minority and individual rights',
      'Yes, provided turnout exceeds 75% in municipal elections',
      'Only if the vote takes place through an anonymous online poll',
    ],
    correctIndex: 1,
    explanation: 'Modern liberal democracy is not bare majoritarianism; entrenched fundamental rights shield every person.',
  },
  {
    id: 'pq-en-05',
    topicLabel: 'Due Process & Fairness',
    question: 'Which core legal principle prohibits punishing a student before checking evidence and hearing their side?',
    options: [
      'Prior censorship',
      'Presumption of innocence and right to a prior hearing',
      'Parliamentary immunity',
      'Fiscal austerity',
    ],
    correctIndex: 1,
    explanation: 'Both ECHR Article 6 and democratic administrative law guarantee the presumption of innocence and right to be heard.',
  },
  {
    id: 'pq-en-06',
    topicLabel: 'EU & Disinformation',
    question: 'How does the EU Digital Services Act (DSA) primarily strengthen democratic resilience against deepfakes?',
    options: [
      'By requiring prior government approval before students post online',
      'Through algorithmic transparency, synthetic-content labeling, and independent fact-checking access',
      'By banning all political commentary 30 days before local elections',
      'By closing school student newspapers',
    ],
    correctIndex: 1,
    explanation: 'The DSA focuses on platform accountability, transparency, and systemic-risk safeguards without sweeping prior censorship.',
  },
  {
    id: 'pq-en-07',
    topicLabel: 'Freedom of Expression',
    question: 'Why do democratic constitutions forbid prior censorship while allowing post-publication legal accountability?',
    options: [
      'Because prior state/official filtering chills open debate and hands authorities unchecked power over speech',
      'Because defamation laws do not apply once content is printed',
      'Because social media platforms have no community standards',
      'Because schools can never investigate online bullying',
    ],
    correctIndex: 0,
    explanation: 'Forbidding prior censorship protects free public debate while holding speakers accountable afterward for unlawful harm.',
  },
  {
    id: 'pq-en-08',
    topicLabel: 'Local Governance & Inclusion',
    question: 'In a municipal youth participatory budget, how can smaller outlying neighborhoods avoid permanent exclusion?',
    options: [
      'Allow residents of larger districts to vote twice',
      'Reserve guaranteed neighborhood quotas or equity criteria alongside open voting',
      'Replace voting with random lottery allocation for all city roads',
      'Eliminate youth assemblies entirely',
    ],
    correctIndex: 1,
    explanation: 'Substantive equality combines democratic participation with structural safeguards for smaller or underserved communities.',
  },
  {
    id: 'pq-en-09',
    topicLabel: 'Public Procurement & Integrity',
    question: 'What warning sign indicates a municipal tender may be "tailored" (non-competitive)?',
    options: [
      'Publishing technical specs openly 30 days in advance',
      'Including narrow, arbitrary requirements that match only a single politically connected supplier',
      'Inviting independent engineers to audit bid documents',
      'Uploading signed invoices to a public transparency portal',
    ],
    correctIndex: 1,
    explanation: 'Tailored specifications distort fair competition and undermine public trust in local institutions.',
  },
  {
    id: 'pq-en-10',
    topicLabel: 'Parliamentary Accountability',
    question: 'How does a legislature oversee the executive government in a parliamentary democracy?',
    options: [
      'Through ministerial questioning, inquiry committees, budget scrutiny, and votes of confidence',
      'By appointing mayors to lead national supreme courts',
      'By cancelling opposition party broadcasts during debates',
      'By transferring judicial rulings to municipal councils',
    ],
    correctIndex: 0,
    explanation: 'Parliament holds the government accountable continuously through oversight tools and confidence votes.',
  },
  {
    id: 'pq-en-11',
    topicLabel: 'Human Rights & Accessibility',
    question: 'Under Articles 21 and 26 of the EU Charter of Fundamental Rights, why must a school phone ban include medical/assistive exceptions?',
    options: [
      'So teachers can play classroom music videos during breaks',
      'Because blanket rules must never exclude learners relying on glucose sensors, hearing aids, or reading aids',
      'Because assistive apps do not work inside concrete buildings',
      'To exempt student council officers from school rules',
    ],
    correctIndex: 1,
    explanation: 'Reasonable accommodation and non-discrimination ensure universal school rules support inclusion rather than exclusion.',
  },
  {
    id: 'pq-en-12',
    topicLabel: 'CoE RFCDC Competences',
    question: 'Which approach best reflects restorative justice after a student shares a harmful prank deepfake?',
    options: [
      'Quietly deleting the post and pretending nothing happened',
      'Public accountability, apology/repair toward the targeted peer, and peer media-literacy education',
      'Automatic expulsion with zero dialogue or explanation',
      'Allowing anonymous gossip accounts to continue unchecked',
    ],
    correctIndex: 1,
    explanation: 'Restorative justice repairs harm to the victim, teaches responsibility, and strengthens the wider school community.',
  },
  {
    id: 'pq-en-13',
    topicLabel: 'Media Literacy & Verification',
    question: 'What is the most reliable first action before a student newspaper reports on a shocking viral clip?',
    options: [
      'Repost it immediately asking "What do you think?" to boost clicks',
      'Cross-check sources, inspect metadata/inconsistencies, and seek comment from those involved',
      'Wait until election ballots are counted to mention it',
      'Publish an anonymous satirical meme attacking one side',
    ],
    correctIndex: 1,
    explanation: 'Editorial verification and right of reply prevent amplification of synthetic disinformation.',
  },
  {
    id: 'pq-en-14',
    topicLabel: 'Social & Civic Rights',
    question: 'How do civil and political rights differ from social rights in European constitutions?',
    options: [
      'Civil/political rights protect liberties & participation (e.g., speech, voting), while social rights safeguard welfare (e.g., education, healthcare)',
      'Social rights apply only to tourists visiting the European Union',
      'Civil rights exist only online while social rights apply only in villages',
      'They are identical terms referring strictly to tax collection',
    ],
    correctIndex: 0,
    explanation: 'Human dignity depends on both protective liberties (first-generation rights) and positive social guarantees (second-generation rights).',
  },
  {
    id: 'pq-en-15',
    topicLabel: 'EU Principle of Subsidiarity',
    question: 'What does the EU Principle of Subsidiarity mean in practice?',
    options: [
      'Decisions should be taken as closely as possible to citizens, acting at EU level only when local/national action is insufficient',
      'Every local school bell schedule must be approved in Brussels',
      'Municipalities may ignore fundamental EU treaties whenever convenient',
      'Only the largest EU Member State votes on education policy',
    ],
    correctIndex: 0,
    explanation: 'Subsidiarity balances European coordination on shared challenges with respect for national and local autonomy.',
  },
  {
    id: 'pq-en-16',
    topicLabel: 'Forms of Democratic Government',
    question: 'What key feature distinguishes a parliamentary republic from a presidential republic?',
    options: [
      'In a parliamentary republic, the executive government depends on the confidence of the elected parliament',
      'In a presidential republic, citizens are not permitted to vote for parliament',
      'Parliamentary republics have no written constitution',
      'Presidential republics lack independent courts',
    ],
    correctIndex: 0,
    explanation: 'In a parliamentary system the Prime Minister and cabinet need parliamentary confidence; in a presidential system the President holds separate executive mandate.',
  },
  {
    id: 'pq-en-17',
    topicLabel: 'Environmental & Future Rights',
    question: 'Why is public green-space and clean-water planning treated as a civic-rights issue as well as a budget choice?',
    options: [
      'Because sustainable, healthy public spaces safeguard equal well-being and future generations',
      'Because parks never require municipal maintenance funding',
      'Because private clubs own all public sidewalks',
      'Because environmental law applies only outside cities',
    ],
    correctIndex: 0,
    explanation: 'Environmental protection is increasingly recognized constitutionally and in EU policy as vital to human dignity and equity.',
  },
  {
    id: 'pq-en-18',
    topicLabel: 'Privacy & Group Chats',
    question: 'When offensive memes from an "off-hours private group chat" leak across school and cause severe harassment, why may a school intervene?',
    options: [
      'Harassment disrupting a student’s dignity and safe access to education triggers school duty of care',
      'Schools monitor every student home phone by default 24/7',
      'Private humor automatically cancels anti-bullying safeguards',
      'Teachers must punish the victim for reporting screenshots',
    ],
    correctIndex: 0,
    explanation: 'While private communications deserve protection, targeted abuse harming the school environment requires proportional safeguarding and mediation.',
  },
];

