import { useEffect } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Eye,
  Landmark,
  Printer,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { AppLanguage } from '../../types';
import { normalizeLang } from '../../services/i18n';

interface StandardsInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: AppLanguage;
}

interface StandardCardData {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  colorClasses: string;
  badgeClasses: string;
  bullets: string[];
}

export function StandardsInfoModal({
  isOpen,
  onClose,
  language = 'el',
}: StandardsInfoModalProps) {
  const lang = normalizeLang(language);
  const isEn = lang === 'en';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cards: StandardCardData[] = isEn
    ? [
        {
          id: 'udl',
          badge: 'CAST UDL 3.0',
          title: 'Universal Design for Learning',
          subtitle: 'Multiple Means of Engagement, Representation & Action/Expression',
          colorClasses: 'border-sky-200 bg-sky-50/60',
          badgeClasses: 'bg-sky-100 text-sky-900',
          bullets: [
            '4 non-stigmatizing Study Styles (Full Explorer, Clear Reading, Calm Step-by-Step, Simple Words) selectable by students or preset via Teacher SmartLink QR URLs.',
            'Multiple Means of Representation: bilingual UI (el/en), neural TTS voice narration, Noto Sans spacing, and structured visual source analysis.',
            'Multiple Means of Action & Expression: SecondLook Leitner 3-box spaced repetition, interactive 5-turn Crisis Simulator decisions, and Plenary Projector voting.',
          ],
        },
        {
          id: 'wcag',
          badge: 'WCAG 2.2 AA',
          title: 'Web Content Accessibility',
          subtitle: 'Perceivable, Operable, Understandable & Robust Ergonomics',
          colorClasses: 'border-indigo-200 bg-indigo-50/60',
          badgeClasses: 'bg-indigo-100 text-indigo-900',
          bullets: [
            'Greek + Latin Noto Sans and Inter webfonts with generous line-height and letter-spacing for dyslexia and visual comfort.',
            '3 instant text-scale presets (Normal, Large, Extra Large), high-contrast CSS tokens, dark/cream surfaces, and zero-confetti Calm mode.',
            'Full keyboard ergonomics: Escape key dismissal, semantic dialog ARIA attributes, and high-visibility focus rings across controls.',
          ],
        },
        {
          id: 'gdpr',
          badge: 'GDPR-by-Design',
          title: 'Zero-PII Privacy Architecture',
          subtitle: '100% Client-Side • No Accounts, No Trackers, No Cloud Database',
          colorClasses: 'border-emerald-200 bg-emerald-50/60',
          badgeClasses: 'bg-emerald-100 text-emerald-900',
          bullets: [
            'All student progress, pilot reflections, and study notes remain strictly inside local browser storage on the learner’s device.',
            'Anonymous QR Homework Passes default to pseudonyms (e.g. Student #12) with zero personal identifiers required.',
            'Teacher QR Scanner decodes student passes locally via the classroom webcam without transmitting any data to external servers.',
          ],
        },
        {
          id: 'rfcdc',
          badge: 'Council of Europe RFCDC',
          title: 'Competences for Democratic Culture',
          subtitle: 'Values, Attitudes, Skills, Knowledge & Critical Understanding',
          colorClasses: 'border-amber-200 bg-amber-50/60',
          badgeClasses: 'bg-amber-100 text-amber-900',
          bullets: [
            'Embedded across 5-turn Crisis Simulator dilemmas (AI Surveillance, €50K Youth Budget, Viral Deepfakes) with live institutional & constitutional trade-offs.',
            'Classroom Projector Mode pairs initial vs. post-Plot-Twist anonymous voting ("Opinion Shift") with 3-question RFCDC plenary debrief protocols.',
            'Links practical civic choices directly to Constitutional articles, GDPR safeguards, the EU DSA, and the Charter of Fundamental Rights.',
          ],
        },
      ]
    : [
        {
          id: 'udl',
          badge: 'CAST UDL 3.0',
          title: 'Καθολικός Σχεδιασμός για τη Μάθηση',
          subtitle: 'Πολλαπλοί Τρόποι Εμπλοκής, Αναπαράστασης & Έκφρασης',
          colorClasses: 'border-sky-200 bg-sky-50/60',
          badgeClasses: 'bg-sky-100 text-sky-900',
          bullets: [
            '4 μη-στιγματιστικά προφίλ μελέτης (Πλήρης Εξερεύνηση, Καθαρή Ανάγνωση, Ήρεμο Βήμα-Βήμα, Με Απλά Λόγια) με άμεση εναλλαγή ή προρύθμιση μέσω SmartLink QR.',
            'Πολλαπλή αναπαράσταση: δίγλωσση διεπαφή (ΕΛ/ΕΝ), νευρωνική φωνητική ανάγνωση (TTS), γραμματοσειρά Noto Sans και δομημένη ανάλυση πηγών.',
            'Πολλαπλή έκφραση: έξυπνη επανάληψη «Δεύτερη Ματιά» (Leitner 3 κουτιών), Προσομοιωτής Κρίσης 5 γύρων και ψηφοφορία ολομέλειας στον Προτζέκτορα.',
          ],
        },
        {
          id: 'wcag',
          badge: 'WCAG 2.2 Επίπεδο AA',
          title: 'Ψηφιακή Προσβασιμότητα',
          subtitle: 'Αντιληπτή, Λειτουργική, Κατανοητή & Στιβαρή Εργονομία',
          colorClasses: 'border-indigo-200 bg-indigo-50/60',
          badgeClasses: 'bg-indigo-100 text-indigo-900',
          bullets: [
            'Ελληνικές & λατινικές γραμματοσειρές Noto Sans και Inter με αυξημένα διαστήματα γραμμάτων και γραμμών για δυσλεξία και ΔΕΠΥ.',
            '3 κλίμακες μεγέθους κειμένου (Κανονικό, Μεγάλο, Πολύ Μεγάλο), λειτουργία Υψηλής Αντίθεσης και ήρεμη διάταξη χωρίς κομφετί ή αιφνίδιους ήχους.',
            'Πλήρης πλοήγηση με πληκτρολόγιο: κλείσιμο με Escape, σημασιολογικά ARIA dialogs και ευδιάκριτα focus rings.',
          ],
        },
        {
          id: 'gdpr',
          badge: 'GDPR-by-Design',
          title: 'Αρχιτεκτονική Μηδενικών Δεδομένων (Zero-PII)',
          subtitle: '100% Τοπικά • Χωρίς Λογαριασμούς, Tracking ή Βάση Cloud',
          colorClasses: 'border-emerald-200 bg-emerald-50/60',
          badgeClasses: 'bg-emerald-100 text-emerald-900',
          bullets: [
            'Η πρόοδος, οι σημειώσεις και οι πιλοτικές αναστοχαστικές καταγραφές αποθηκεύονται αποκλειστικά τοπικά στον browser της συσκευής.',
            'Τα QR Πάσα Εργασίας χρησιμοποιούν εξ ορισμού ανώνυμο ψευδώνυμο (π.χ. Μαθητής #12) χωρίς συλλογή προσωπικών δεδομένων.',
            'Ο Σαρωτής QR του εκπαιδευτικού αποκωδικοποιεί τα πάσα τοπικά μέσω κάμερας χωρίς καμία αποστολή δεδομένων σε εξωτερικό server.',
          ],
        },
        {
          id: 'rfcdc',
          badge: 'Συμβούλιο της Ευρώπης • RFCDC',
          title: 'Ικανότητες Δημοκρατικού Πολιτισμού',
          subtitle: 'Αξίες, Στάσεις, Δεξιότητες, Γνώση & Κριτική Κατανόηση',
          colorClasses: 'border-amber-200 bg-amber-50/60',
          badgeClasses: 'bg-amber-100 text-amber-900',
          bullets: [
            'Ενσωματωμένο στα σενάρια 5 γύρων του Προσομοιωτή Κρίσης (Κάμερες AI, Προϋπολογισμός 50.000€, Viral Deepfake) με πραγματικά θεσμικά διλήμματα.',
            'Η Προβολή Τάξης συνδυάζει 2 γύρους ψηφοφορίας («Μετατόπιση Γνώμης» μετά από Plot Twist) με δομημένο πρωτόκολλο συζήτησης RFCDC.',
            'Συνδέει τις επιλογές των μαθητών με άρθρα του Συντάγματος, τον GDPR, τον ευρωπαϊκό κανονισμό DSA και τον Χάρτη Θεμελιωδών Δικαιωμάτων.',
          ],
        },
      ];

  const getCardIcon = (id: string) => {
    switch (id) {
      case 'udl':
        return <Sparkles className="h-4 w-4 text-sky-700" />;
      case 'wcag':
        return <Eye className="h-4 w-4 text-indigo-700" />;
      case 'gdpr':
        return <ShieldCheck className="h-4 w-4 text-emerald-700" />;
      case 'rfcdc':
      default:
        return <Landmark className="h-4 w-4 text-amber-700" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="standards-info-title"
      onClick={onClose}
    >
      <div
        className="print-only-area max-h-[92vh] w-full max-w-4xl overflow-x-hidden overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#0f2b5c] text-white">
                <BookOpenCheck className="h-5 w-5" />
              </div>
              <h2 id="standards-info-title" className="text-base font-extrabold text-slate-900 sm:text-xl">
                {isEn
                  ? 'SocioSkool Pedagogical, Accessibility & Privacy Standards'
                  : 'Πρότυπα Παιδαγωγικής, Προσβασιμότητας & Ιδιωτικότητας SocioSkool'}
              </h2>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {isEn
                ? 'Documentation sheet for school leadership, eTwinning / Erasmus+ partners, and HundrED / UNESCO reviews.'
                : 'Συνοπτικό δελτίο τεκμηρίωσης για διευθύνσεις σχολείων, δράσεις eTwinning / Erasmus+ και διεθνείς αξιολογήσεις.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close standards sheet' : 'Κλείσιμο δελτίου προτύπων'}
            className="no-print shrink-0 rounded-xl p-2 text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 4 Alignment Cards */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {cards.map((card) => (
            <section
              key={card.id}
              className={`min-w-0 rounded-2xl border p-4 sm:p-5 ${card.colorClasses}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-black ${card.badgeClasses}`}
                >
                  {getCardIcon(card.id)}
                  <span>{card.badge}</span>
                </span>
              </div>

              <h3 className="mt-2.5 text-sm font-extrabold text-slate-900 sm:text-base">
                {card.title}
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-slate-600">{card.subtitle}</p>

              <ul className="mt-3 space-y-2">
                {card.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span className="min-w-0">{bullet}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Footer with Print / Save PDF & Close */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <div className="text-[11px] font-semibold text-slate-500">
            SocioSkool v2.5 • {isEn ? 'Offline-First Open Civics Lab' : 'Ανοιχτό Εργαστήριο Πολιτειότητας Offline-First'}
          </div>
          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2b5c] px-4 py-2 text-xs font-extrabold text-white hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Printer className="h-4 w-4" />
              <span>{isEn ? 'Print / Save PDF' : 'Εκτύπωση / Αποθήκευση PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span>{isEn ? 'Close' : 'Κλείσιμο'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
