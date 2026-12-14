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

