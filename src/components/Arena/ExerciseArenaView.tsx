import { useMemo, useState } from 'react';
import { Award, Gamepad2, Keyboard, RotateCcw, Scale, Swords } from 'lucide-react';
import type { AppLanguage } from '../../types';
import { CONSTITUTION_10_ARTICLES } from '../../data/arenaData';
import { normalizeLang } from '../../services/i18n';
import { shuffleArray } from '../../utils/shuffle';
import { soundService } from '../../services/soundService';
import { CivicWordGuess } from './CivicWordGuess';
import { InfiniteExerciseGenerator } from './InfiniteExerciseGenerator';
import { TwoPlayerDuel } from './TwoPlayerDuel';

type ArenaTab = 'exam' | 'match' | 'guess' | 'duel';

const TABS: { id: ArenaTab; labelEl: string; labelEn: string; icon: typeof Gamepad2 }[] = [
  { id: 'exam', labelEl: 'Προσομοιωτής Διαγωνίσματος', labelEn: 'Exam Generator', icon: Award },
  { id: 'match', labelEl: '10 Άρθρα Συντάγματος', labelEn: '10 Constitutional Articles', icon: Scale },
  { id: 'guess', labelEl: 'Μάντεψε τον Όρο', labelEn: 'Concept Word Guess', icon: Keyboard },
  { id: 'duel', labelEl: 'Μονομαχία 2 Παικτών', labelEn: '2-Player Duel', icon: Swords },
];

export function ExerciseArenaView({
  onEarnXP,
  onRecordWrong,
  missedQuestionIds = [],
  dueSecondLookCount = 0,
  onOpenSecondLook,
  language = 'el',
}: {
  onEarnXP: (xp: number) => void;
  onRecordWrong?: (questionId: string) => void;
  missedQuestionIds?: string[];
  dueSecondLookCount?: number;
  onOpenSecondLook?: () => void;
  language?: AppLanguage;
}) {
  const isEn = normalizeLang(language) === 'en';
  const [activeTab, setActiveTab] = useState<ArenaTab>('exam');

  // Tab: Match Constitution Articles
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const shuffledConcepts = useMemo(() => shuffleArray(CONSTITUTION_10_ARTICLES), []);

  const handleMatchConcept = (conceptId: string) => {
    if (!selectedArticleId || matchedIds.includes(conceptId)) return;
    if (selectedArticleId === conceptId) {
      soundService.playCorrect();
      setMatchedIds((p) => [...p, conceptId]);
      setSelectedArticleId(null);
      onEarnXP(10);
    } else {
      soundService.playWrong();
      setSelectedArticleId(null);
    }
  };

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-sky-400/20 bg-gradient-to-r from-[#0284c7] via-[#0c3559] to-[#07192f] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Gamepad2 className="h-7 w-7 shrink-0 text-sky-300" />
            <div>
              <h1 className="text-xl font-extrabold sm:text-2xl">
                {isEn ? 'Practice & Exam Arena' : 'Επανάληψη & Προσομοιωτής Διαγωνίσματος'}
              </h1>
              <p className="text-xs text-sky-100">
                {isEn
                  ? 'Comprehensive exam practice, 10 Constitutional articles matching, concept word guess & 2-player duel.'
                  : 'Συνολική επανάληψη σε όλη την ύλη: διαγώνισμα τετραμήνου (/20), 10 άρθρα Συντάγματος, κρεμάλα όρων & μονομαχία τάξης!'}
              </p>
            </div>
          </div>

          {onOpenSecondLook && dueSecondLookCount > 0 && (
            <button
              type="button"
              onClick={onOpenSecondLook}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/60 bg-amber-400/20 px-3.5 py-2 text-xs font-extrabold text-amber-100 transition hover:bg-amber-400/30"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>
                {isEn
                  ? `Second Look (${dueSecondLookCount} due)`
                  : `2η Ματιά Λαθών (${dueSecondLookCount})`}
              </span>
            </button>
          )}
        </div>
      </div>

      {isEn && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 px-4 py-3 text-xs text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200">
          <div className="font-extrabold">Greek National Curriculum Question Bank (el-GR)</div>
          <p className="mt-0.5 leading-relaxed">
            The exam items, constitutional matching cards, and word-guess prompts below follow the official Greek Grade 9 Civics curriculum (el-GR). Switch to Crisis Simulator or Classroom Projector for 100% English scenarios and quiz races.
          </p>
        </div>
      )}

      {/* 4 Unique Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map(({ id, labelEl, labelEn, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              activeTab === id
                ? 'bg-gradient-to-r from-[#0284c7] via-[#0c4a6e] to-[#081c34] text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{isEn ? labelEn : labelEl}</span>
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        {activeTab === 'exam' && (
          <InfiniteExerciseGenerator
            onEarnXP={onEarnXP}
            onRecordWrong={onRecordWrong}
            missedQuestionIds={missedQuestionIds}
          />
        )}

        {activeTab === 'match' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Αντιστοίχιση 10 Άρθρων του Συντάγματος ({matchedIds.length}/10)
                </h3>
                <p className="text-xs text-slate-600">
                  Πάτησε ένα Άρθρο αριστερά και έπειτα την έννοια που προστατεύει δεξιά.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMatchedIds([]);
                  setSelectedArticleId(null);
                }}
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Επαναφορά
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                {CONSTITUTION_10_ARTICLES.map((item) => {
                  const done = matchedIds.includes(item.id);
                  const sel = selectedArticleId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={done}
                      onClick={() => setSelectedArticleId(item.id)}
                      className={`w-full rounded-xl border p-3 text-left text-xs font-extrabold transition ${
                        done
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : sel
                          ? 'border-sky-500 bg-sky-50 text-[#0f2b5c] ring-2 ring-sky-500/20'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300'
                      }`}
                    >
                      {done ? `✓ ${item.article}` : item.article}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-2">
                {shuffledConcepts.map((item) => {
                  const done = matchedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={done}
                      onClick={() => handleMatchConcept(item.id)}
                      className={`w-full rounded-xl border p-3 text-left text-xs font-semibold transition ${
                        done
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-sky-400'
                      }`}
                    >
                      {item.concept}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'guess' && <CivicWordGuess onEarnXP={onEarnXP} />}
        {activeTab === 'duel' && <TwoPlayerDuel onEarnXP={onEarnXP} />}
      </div>
    </section>
  );
}
