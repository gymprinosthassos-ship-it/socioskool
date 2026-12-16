export interface OfficialSourceLink {
  id: string;
  title: string;
  organization: string;
  category: 'constitution' | 'eu' | 'un' | 'rights' | 'education';
  description: string;
  url: string;
}

export const OFFICIAL_CIVIC_SOURCES: OfficialSourceLink[] = [
  {
    id: 'src-parliament',
    title: 'Το Σύνταγμα της Ελλάδας (Πλήρες Κείμενο)',
    organization: 'Βουλή των Ελλήνων',
    category: 'constitution',
    description: 'Το επίσημο αναθεωρημένο κείμενο του ελληνικού Συντάγματος από τη Βουλή των Ελλήνων.',
    url: 'https://www.hellenicparliament.gr/Vouli-ton-Ellinon/To-Politevma/Syntagma/',
  },
  {
    id: 'src-youth-parliament',
    title: 'Βουλή των Εφήβων',
    organization: 'Ίδρυμα της Βουλής των Ελλήνων',
    category: 'education',
    description: 'Εκπαιδευτικό πρόγραμμα δημοκρατικής συμμετοχής μαθητών Γυμνασίου και Λυκείου.',
    url: 'https://www.efivoi.gr/',
  },
  {
    id: 'src-children-ombudsman',
    title: 'Συνήγορος του Παιδιού',
    organization: 'Συνήγορος του Πολίτη',
    category: 'rights',
    description: 'Ανεξάρτητη αρχή για την προάσπιση και προώθηση των δικαιωμάτων των παιδιών.',
    url: 'https://www.0-18.gr/',
  },
  {
    id: 'src-eu-corner',
    title: 'Learning Corner — Ευρωπαϊκή Ένωση',
    organization: 'Ευρωπαϊκή Επιτροπή',
    category: 'eu',
    description: 'Εκπαιδευτικό υλικό, χάρτες και παιχνίδια για την Ευρωπαϊκή Ένωση στα ελληνικά.',
    url: 'https://learning-corner.learning.europa.eu/index_el',
  },
  {
    id: 'src-un-sdgs',
    title: '17 Στόχοι Βιώσιμης Ανάπτυξης',
    organization: 'Οργανισμός Ηνωμένων Εθνών (ΟΗΕ)',
    category: 'un',
    description: 'Η παγκόσμια ατζέντα του ΟΗΕ για ειρήνη, ισότητα και προστασία του πλανήτη.',
    url: 'https://sdgs.un.org/goals',
  },
  {
    id: 'src-photodentro',
    title: 'Φωτόδεντρο — ΚΠΑ Γ΄ Γυμνασίου',
    organization: 'ΙΤΥΕ Διόφαντος / ΥΠΑΙΘΑ',
    category: 'education',
    description: 'Αποθετήριο διαδραστικών μαθησιακών αντικειμένων για την Κοινωνική & Πολιτική Αγωγή.',
    url: 'https://photodentro.edu.gr/aggregator/',
  },
];

export const TEXTBOOK_LINKS = [
  {
    id: 'tb-enriched',
    title: 'Ψηφιακό Σχολικό Βιβλίο (HTML)',
    subtitle: 'Κοινωνική & Πολιτική Αγωγή Γ΄ Γυμνασίου — ΙΕΠ / ebooks.edu.gr',
    url: 'https://ebooks.edu.gr/ebooks/v/html/8547/4720/Koinoniki-kai-Politiki-Agogi_G-Gymnasiou_html-apli/',
  },
  {
    id: 'tb-pdf',
    title: 'Σχολικό Βιβλίο Μαθητή (PDF)',
    subtitle: 'Πλήρης επίσημη έκδοση για μελέτη και εκτύπωση',
    url: 'https://ebooks.edu.gr/ebooks/d/8547/5388/21-0209-01_V3_Koinoniki-kai-Politiki-Agogi_G-Gymnasiou_Vivlio-Mathiti.pdf',
  },
];

export function getOfficialSourcesForAxis(
  axisId: string,
  moduleId?: string
): OfficialSourceLink[] {
  let ids: string[];
  if (moduleId === 'MOD-10') {
    ids = ['src-eu-corner', 'src-parliament', 'src-photodentro'];
  } else if (axisId === 'AXIS-4') {
    ids = ['src-un-sdgs', 'src-eu-corner', 'src-photodentro'];
  } else if (axisId === 'AXIS-2') {
    ids = ['src-parliament', 'src-children-ombudsman', 'src-youth-parliament'];
  } else if (axisId === 'AXIS-3') {
    ids = ['src-parliament', 'src-youth-parliament', 'src-photodentro'];
  } else {
    ids = ['src-children-ombudsman', 'src-photodentro'];
  }
  return OFFICIAL_CIVIC_SOURCES.filter((s) => ids.includes(s.id));
}
