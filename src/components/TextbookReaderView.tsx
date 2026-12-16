import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search } from 'lucide-react';
import type { AppLanguage } from '../types';
import { OFFICIAL_CIVIC_SOURCES, TEXTBOOK_LINKS, type OfficialSourceLink } from '../data/officialCivicSources';
import { normalizeLang } from '../services/i18n';

const CATEGORIES: { id: 'all' | OfficialSourceLink['category']; labelEl: string; labelEn: string }[] = [
  { id: 'all', labelEl: 'Όλες οι Πηγές', labelEn: 'All Sources' },
  { id: 'constitution', labelEl: 'Σύνταγμα', labelEn: 'Constitution' },
  { id: 'rights', labelEl: 'Δικαιώματα', labelEn: 'Rights' },
  { id: 'eu', labelEl: 'Ευρώπη', labelEn: 'Europe' },
  { id: 'un', labelEl: 'ΟΗΕ', labelEn: 'UN' },
  { id: 'education', labelEl: 'Εκπαίδευση', labelEn: 'Education' },
];

export function TextbookReaderView({ language = 'el' }: { language?: AppLanguage }) {
  const isEn = normalizeLang(language) === 'en';
  const [category, setCategory] = useState<'all' | OfficialSourceLink['category']>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return OFFICIAL_CIVIC_SOURCES.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.organization.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-sky-400/20 bg-gradient-to-r from-[#0284c7] via-[#0c3559] to-[#07192f] p-6 text-white shadow-lg">
        <div className="flex items-center gap-3">
          <BookOpen className="h-7 w-7 text-sky-300" />
          <div>
            <h1 className="text-xl font-extrabold sm:text-2xl">
              {isEn ? 'School Textbooks & Official Institutional Sources' : 'Σχολικά Βιβλία & Επίσημες Θεσμικές Πηγές'}
            </h1>
            <p className="text-xs text-sky-100">
              {isEn
                ? 'Direct access to official Ministry/IEP textbooks and Greek, EU & UN institutions.'
                : 'Άμεση πρόσβαση στα επίσημα ψηφιακά βιβλία του ΙΕΠ και στους θεσμούς της Ελλάδας, της Ε.Ε. και του ΟΗΕ.'}
            </p>
          </div>
        </div>
      </div>

      {isEn && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 px-4 py-3 text-xs text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200">
          <div className="font-extrabold">Official Greek IEP Textbooks &amp; Public Portal Links</div>
          <p className="mt-0.5 leading-relaxed">
            The digital textbook links below point to official Greek national education portals (`ebooks.edu.gr`, Hellenic Parliament, EU &amp; UN portals).
          </p>
        </div>
      )}

      {/* Textbooks */}
      <div className="grid gap-4 sm:grid-cols-2">
        {TEXTBOOK_LINKS.map((tb) => (
          <a
            key={tb.id}
            href={tb.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bento-card flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:bg-sky-900/50 dark:text-sky-300">
                {isEn ? 'Official IEP Textbook' : 'Επίσημο Βιβλίο ΙΕΠ'}
              </span>
              <h2 className="mt-2 text-base font-extrabold text-slate-900">{tb.title}</h2>
              <p className="mt-0.5 text-xs text-slate-600">{tb.subtitle}</p>
            </div>
            <ExternalLink className="h-5 w-5 shrink-0 text-sky-600" />
          </a>
        ))}
      </div>

      {/* Filter & Search Official Sources */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isEn
                ? 'Search official source (e.g. Constitution, EU, UN)...'
                : 'Αναζήτηση επίσημης πηγής (π.χ. Σύνταγμα, Συνήγορος, ΕΕ)...'
            }
            className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                category === c.id
                  ? 'bg-gradient-to-r from-[#0284c7] via-[#0c4a6e] to-[#081c34] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {isEn ? c.labelEn : c.labelEl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((src) => (
          <a
            key={src.id}
            href={src.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bento-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-sky-600">{src.organization}</span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </div>
              <h3 className="mt-1.5 text-sm font-extrabold text-slate-900">{src.title}</h3>
              <p className="mt-1 text-xs text-slate-600">{src.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
