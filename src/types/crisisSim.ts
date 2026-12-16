import type { AppLanguage, ThematicAxisId } from './index';

export type CrisisMeterId = 'safety' | 'rights' | 'trust' | 'budget';

export type CrisisMeters = Record<CrisisMeterId, number>;

export interface CrisisMeterMeta {
  id: CrisisMeterId;
  label: string;
  emoji: string;
  description: string;
}

export interface CrisisChoice {
  id: string;
  label: string;
  summary: string;
  effects: Partial<CrisisMeters>;
  consequence: string;
  institutionalNote: string;
}

export interface CrisisTurn {
  id: string;
  roundNumber: number;
  title: string;
  situation: string;
  choices: [CrisisChoice, CrisisChoice, CrisisChoice];
}

export interface CrisisAlert {
  meterId: CrisisMeterId;
  title: string;
  message: string;
}

export interface CitizenArchetype {
  id:
    | 'rule-of-law-defender'
    | 'authoritarian-technocrat'
    | 'democratic-balancer'
    | 'pragmatic-economist'
    | 'institutional-crisis';
  title: string;
  badgeEmoji: string;
  newspaperHeadline: string;
  newspaperSubheadline: string;
  analysis: string;
  takeaways: string[];
}

export interface DebriefQuestion {
  id: string;
  rfcdcCompetence: string;
  question: string;
}

export interface ScenarioTrophy {
  id: string;
  title: string;
  icon: string;
  color: string;
}

export interface CrisisScenario {
  id: string;
  title: string;
  subtitle: string;
  roleTitle: string;
  briefing: string;
  axisId: ThematicAxisId;
  axisLabel: string;
  moduleIds: string[];
  moduleLabel: string;
  skills: [string, string, string];
  trophy: ScenarioTrophy;
  initialMeters: CrisisMeters;
  turns: CrisisTurn[];
  debriefProtocol: DebriefQuestion[];
}

export interface CrisisDecisionRecord {
  turnId: string;
  turnTitle: string;
  roundNumber: number;
  choiceId: string;
  choiceLabel: string;
  effects: Partial<CrisisMeters>;
  consequence: string;
  institutionalNote: string;
}

export function clampMeter(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function applyChoiceToMeters(
  current: CrisisMeters,
  effects: Partial<CrisisMeters>
): CrisisMeters {
  return {
    safety: clampMeter(current.safety + (effects.safety ?? 0)),
    rights: clampMeter(current.rights + (effects.rights ?? 0)),
    trust: clampMeter(current.trust + (effects.trust ?? 0)),
    budget: clampMeter(current.budget + (effects.budget ?? 0)),
  };
}

export const PILOT_CHECK_ITEMS: Record<AppLanguage, { id: string; text: string }[]> = {
  el: [
    {
      id: 'pilot-tradeoffs',
      text: 'Μπορώ να ζυγίσω δικαιώματα, ασφάλεια και κόστος πριν αποφασίσω.',
    },
    {
      id: 'pilot-safeguards',
      text: 'Ξέρω ποιες θεσμικές εγγυήσεις (Σύνταγμα, GDPR, διαφάνεια) προστατεύουν τους νέους.',
    },
    {
      id: 'pilot-debate',
      text: 'Νιώθω σιγουριά να επιχειρηματολογήσω σε ένα δημοκρατικό δίλημμα με στοιχεία.',
    },
  ],
  en: [
    {
      id: 'pilot-tradeoffs',
      text: 'I can weigh competing rights, safety, and budget tradeoffs before deciding.',
    },
    {
      id: 'pilot-safeguards',
      text: 'I understand how constitutional, GDPR, and transparency safeguards protect minors.',
    },
    {
      id: 'pilot-debate',
      text: 'I feel confident debating civic dilemmas with institutional evidence.',
    },
  ],
};

export function detectCrisisAlerts(
  meters: CrisisMeters,
  lang: AppLanguage = 'el'
): CrisisAlert[] {
  const isEn = lang === 'en';
  const alerts: CrisisAlert[] = [];
  if (meters.rights <= 25) {
    alerts.push({
      meterId: 'rights',
      title: isEn
        ? 'Emergency Intervention: Data Protection Authority & Constitutional Safeguards'
        : 'Έκτακτη Παρέμβαση: Αρχή Προστασίας Δεδομένων & Συνήγορος του Παιδιού',
      message: isEn
        ? 'The Rights meter has hit the crisis threshold! A formal review has been triggered for violations of GDPR Art. 8 (minors’ data) and Constitutional privacy safeguards.'
        : 'Ο δείκτης Δικαιωμάτων έπεσε στο όριο κρίσης! Ενεργοποιήθηκε έλεγχος για παραβίαση του Άρθρου 9Α του Συντάγματος και του GDPR ανηλίκων.',
    });
  }
  if (meters.trust <= 25) {
    alerts.push({
      meterId: 'trust',
      title: isEn
        ? 'Trust Breakdown Across the School Community'
        : 'Κρίση Εμπιστοσύνης στη Σχολική Κοινότητα',
      message: isEn
        ? 'Students, parents, and educators report deep alienation. Without transparency and dialogue, decisions lose their democratic legitimacy.'
        : 'Μαθητές, γονείς και εκπαιδευτικοί δηλώνουν αποξενωμένοι. Χωρίς διάλογο και διαφάνεια, οι αποφάσεις χάνουν τη δημοκρατική τους νομιμοποίηση.',
    });
  }
  if (meters.safety <= 25) {
    alerts.push({
      meterId: 'safety',
      title: isEn
        ? 'Campus Safety & Order Alert'
        : 'Συναγερμός Ασφάλειας στο Σχολικό Περιβάλλον',
      message: isEn
        ? 'Incidents and tensions remain unchecked. Families demand immediate protective measures without dismantling fundamental rights.'
        : 'Τα περιστατικά έντασης παραμένουν ανεξέλεγκτα. Οι γονείς ζητούν άμεσα μέτρα προστασίας χωρίς όμως κατάλυση των δικαιωμάτων.',
    });
  }
  if (meters.budget <= 25) {
    alerts.push({
      meterId: 'budget',
      title: isEn
        ? 'Severe Municipal & School Budget Strain'
        : 'Οικονομική Ασφυξία Σχολικής Επιτροπής',
      message: isEn
        ? 'Available funds are nearly exhausted. Essential school needs (labs, heating, accessibility) risk going unfunded.'
        : 'Τα διαθέσιμα κονδύλια εξαντλήθηκαν. Βασικές ανάγκες του σχολείου (εργαστήρια, θέρμανση, προαύλιο) μένουν χωρίς κάλυψη.',
    });
  }
  return alerts;
}

export function evaluateCitizenArchetype(
  meters: CrisisMeters,
  _history: Pick<CrisisDecisionRecord, 'turnId' | 'choiceId'>[],
  lang: AppLanguage = 'el'
): CitizenArchetype {
  const isEn = lang === 'en';
  const values = Object.values(meters);
  const lowCount = values.filter((v) => v <= 25).length;

  // 1. Institutional crisis if multiple pillars collapsed or average crashed
  const avg = (meters.safety + meters.rights + meters.trust + meters.budget) / 4;
  if (lowCount >= 2 || avg < 38) {
    return {
      id: 'institutional-crisis',
      title: isEn
        ? 'Institutional Crisis — Time for a Democratic Reset'
        : 'Θεσμική Κρίση — Ώρα για Επανεκκίνηση',
      badgeEmoji: '🚨',
      newspaperHeadline: isEn
        ? 'EMERGENCY COUNCIL: DEADLOCK AND CALLS FOR A NEW CIVIC PACT'
        : 'ΕΚΤΑΚΤΟ ΣΥΜΒΟΥΛΙΟ: ΑΔΙΕΞΟΔΟ ΚΑΙ ΕΚΚΛΗΣΗ ΓΙΑ ΝΕΑ ΣΥΜΦΩΝΙΑ',
      newspaperSubheadline: isEn
        ? 'Escalating clashes left deep fractures across rights, public trust, and resources — the community calls for a democratic reset.'
        : 'Οι αλλεπάλληλες εντάσεις άφησαν βαθιά ρήγματα σε δικαιώματα, εμπιστοσύνη και πόρους — το σχολείο ζητά δημοκρατική επανεκκίνηση.',
      analysis: isEn
        ? 'When decisions are rushed under pressure, core pillars of democratic coexistence are sacrificed. This crisis shows how hard it is to preserve institutional balance in practice.'
        : 'Όταν οι αποφάσεις παίρνονται σπασμωδικά υπό πίεση, θυσιάζονται βασικοί πυλώνες της δημοκρατικής συμβίωσης. Η κρίση δείχνει πόσο δύσκολο είναι να κρατηθεί η ισορροπία στην πράξη.',
      takeaways: isEn
        ? [
            'Security without trust and fundamental rights breeds backlash rather than lasting peace.',
            'Every policy choice carries institutional and financial costs that must be weighed in advance.',
          ]
        : [
            'Η ασφάλεια χωρίς εμπιστοσύνη και δικαιώματα παράγει αντίδραση αντί για ειρήνη.',
            'Κάθε πολιτική επιλογή έχει θεσμικό και οικονομικό κόστος που πρέπει να ζυγίζεται εκ των προτέρων.',
          ],
    };
  }

  // 2. Authoritarian technocrat: high safety, low rights or trust
  if (meters.safety >= 65 && (meters.rights <= 40 || meters.trust <= 40)) {
    return {
      id: 'authoritarian-technocrat',
      title: isEn ? 'Authoritarian Technocrat' : 'Αυταρχικός Τεχνοκράτης',
      badgeEmoji: '📷',
      newspaperHeadline: isEn
        ? '"ZERO TOLERANCE" BY CAMERAS AND FINES — PRIVACY BACKLASH GROWS'
        : '«ΜΗΔΕΝΙΚΗ ΑΝΟΧΗ» ΜΕ ΚΑΜΕΡΕΣ ΚΑΙ ΠΡΟΣΤΙΜΑ — ΑΝΤΙΔΡΑΣΕΙΣ ΓΙΑ ΤΗΝ ΙΔΙΩΤΙΚΟΤΗΤΑ',
      newspaperSubheadline: isEn
        ? 'Disruptions dropped, but students and the Data Protection Authority warn of a climate of constant surveillance.'
        : 'Ο θόρυβος στο προαύλιο μειώθηκε, αλλά μαθητές και Αρχή Προστασίας Δεδομένων προειδοποιούν για κλίμα διαρκούς επιτήρησης.',
      analysis: isEn
        ? 'You prioritized strict control and technological monitoring above all else. You curbed immediate incidents, but underestimated GDPR safeguards, constitutional privacy rights, and a democratic culture of trust.'
        : 'Έδωσες απόλυτη προτεραιότητα στον έλεγχο και στην τεχνολογική επιτήρηση. Απέφυγες άμεσα περιστατικά, όμως υποτίμησες το Άρθρο 9Α του Συντάγματος και τη δημοκρατική κουλτούρα εμπιστοσύνης.',
      takeaways: isEn
        ? [
            'In a democracy, safety cannot erase the presumption of innocence or fundamental privacy.',
            'Constant surveillance of minors fosters fear and suspicion rather than civic responsibility.',
          ]
        : [
            'Στη δημοκρατία, η ασφάλεια δεν μπορεί να καταργεί το τεκμήριο αθωότητας και την ιδιωτικότητα.',
            'Η διαρκής επιτήρηση ανηλίκων δημιουργεί φόβο και καχυποψία, όχι υπευθυνότητα.',
          ],
    };
  }

  // 3. Rule-of-law defender: high rights & trust
  if (meters.rights >= 65 && meters.trust >= 60) {
    return {
      id: 'rule-of-law-defender',
      title: isEn ? 'Rule-of-Law Defender' : 'Υπερασπιστής του Κράτους Δικαίου',
      badgeEmoji: '⚖️',
      newspaperHeadline: isEn
        ? 'LANDMARK WIN FOR TRANSPARENCY: "NO" TO UNCHECKED SURVEILLANCE & ARBITRARY POWER'
        : 'ΙΣΤΟΡΙΚΗ ΝΙΚΗ ΔΙΑΦΑΝΕΙΑΣ: «ΟΧΙ» ΣΤΗ ΒΙΟΜΕΤΡΙΚΗ ΕΠΙΤΗΡΗΣΗ ΑΝΗΛΙΚΩΝ',
      newspaperSubheadline: isEn
        ? 'The Council safeguarded personal data, due process, and democratic mediation in full respect of constitutional safeguards.'
        : 'Το Σχολικό Συμβούλιο προστάτευσε τα προσωπικά δεδομένα και ενίσχυσε τη δημοκρατική διαμεσολάβηση με σεβασμό στο Σύνταγμα.',
      analysis: isEn
        ? 'You stood firm for constitutional safeguards, GDPR protections, presumption of innocence, and student participation — even under intense pressure for "quick and tough" shortcuts.'
        : 'Στάθηκες σταθερά υπέρ των συνταγματικών εγγυήσεων, του τεκμηρίου αθωότητας και της συμμετοχής των μαθητών, ακόμα κι όταν δέχτηκες πίεση για «γρήγορες και σκληρές» λύσεις.',
      takeaways: isEn
        ? [
            'Fundamental rights are truly tested during crises — not when governance is easy.',
            'Accountability and citizen participation build deeper, longer-lasting security.',
          ]
        : [
            'Τα δικαιώματα δοκιμάζονται ακριβώς στις στιγμές κρίσης — όχι όταν όλα είναι εύκολα.',
            'Η λογοδοσία και η συμμετοχή των πολιτών χτίζουν πιο ανθεκτική ασφάλεια σε βάθος χρόνου.',
          ],
    };
  }

  // 4. Pragmatic economist: strong budget, moderate other meters
  if (meters.budget >= 68 && meters.rights < 65) {
    return {
      id: 'pragmatic-economist',
      title: isEn ? 'Pragmatic Economist' : 'Οικονομικός Πραγματιστής',
      badgeEmoji: '💶',
      newspaperHeadline: isEn
        ? 'FULL COFFERS AND NEW EQUIPMENT — BUT AT WHAT CIVIC COST?'
        : 'ΓΕΜΑΤΑ ΤΑΜΕΙΑ ΚΑΙ ΝΕΟ ΕΡΓΑΣΤΗΡΙΟ — ΑΛΛΑ ΜΕ ΤΙ ΑΝΤΑΛΛΑΓΜΑ;',
      newspaperSubheadline: isEn
        ? 'The school secured funding and equipment, yet the Council split over private-vendor concessions and fundamental rights.'
        : 'Το σχολείο εξασφάλισε πόρους και εξοπλισμό, όμως το Συμβούλιο διχάστηκε για τις παραχωρήσεις σε ιδιώτες και θεμελιώδη δικαιώματα.',
      analysis: isEn
        ? 'You protected the budget and chased practical funding, while sidelining institutional checks. You learned firsthand that "nothing is ever truly free."'
        : 'Προστάτευσες τον προϋπολογισμό και αναζήτησες πρακτικές χρηματοδοτήσεις, αφήνοντας όμως σε δεύτερη μοίρα τους θεσμικούς ελέγχους. Έμαθες στην πράξη τι σημαίνει «τίποτα δεν είναι δωρεάν».',
      takeaways: isEn
        ? [
            'Every sponsorship or tech offer hides terms that must be scrutinized critically.',
            'A public budget is a tool for the common good — never an end above human rights.',
          ]
        : [
            'Κάθε χορηγία ή τεχνολογική λύση κρύβει όρους που πρέπει να διαβάζονται με κριτική σκέψη.',
            'Ο προϋπολογισμός είναι εργαλείο για το κοινό καλό, όχι αυτοσκοπός πάνω από τα δικαιώματα.',
          ],
    };
  }

  // 5. Balanced democrat (default well-rounded outcome)
  return {
    id: 'democratic-balancer',
    title: isEn ? 'Democratic Balancer' : 'Δημοκρατικός Ισορροπιστής',
    badgeEmoji: '🏛️',
    newspaperHeadline: isEn
      ? 'RULE-BASED COMPROMISE: COMMUNITY FINDS THE DEMOCRATIC MIDDLE GROUND'
      : 'ΣΥΜΒΙΒΑΣΜΟΣ ΜΕ ΚΑΝΟΝΕΣ: ΤΟ ΣΧΟΛΕΙΟ ΒΡΗΚΕ ΤΗ ΧΡΥΣΗ ΤΟΜΗ',
    newspaperSubheadline: isEn
      ? 'Through dialogue, proportionate measures, and fiscal care, the community avoided extremes and strengthened cooperation.'
      : 'Με διάλογο, ελεγχόμενα μέτρα και σεβασμό στον προϋπολογισμό, η κοινότητα απέφυγε τα άκρα και ενίσχυσε τη συνεργασία.',
    analysis: isEn
      ? 'You kept all four pillars above the danger zone. You demonstrated that democratic governance in practice is the art of negotiation, proportionality, and continuous checks on power.'
      : 'Κράτησες και τους τέσσερις πυλώνες πάνω από τη ζώνη κρίσης. Έδειξες ότι η πολιτική στην πράξη είναι τέχνη διαπραγμάτευσης, αναλογικότητας και διαρκούς ελέγχου της εξουσίας.',
    takeaways: isEn
      ? [
          'Proportionality means choosing the mildest effective measure necessary to achieve a legitimate aim.',
          'Democracy thrives when dissent is heard and institutional safeguards remain active.',
        ]
      : [
          'Η αρχή της αναλογικότητας σημαίνει να παίρνεις το ηπιότερο αναγκαίο μέτρο για να πετύχεις τον σκοπό.',
          'Η δημοκρατία λειτουργεί όταν ακούγονται οι αντιρρήσεις και μπαίνουν δικλίδες ελέγχου.',
        ],
  };
}
