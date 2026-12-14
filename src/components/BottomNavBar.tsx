import { BookOpen, Compass, Gamepad2, LayoutGrid, ShieldAlert } from 'lucide-react';
import type { AppLanguage, ViewMode } from '../types';
import { getUIStrings, normalizeLang } from '../services/i18n';

interface BottomNavBarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  language?: AppLanguage;
}

export function BottomNavBar({ currentView, onNavigate, language }: BottomNavBarProps) {
  const ui = getUIStrings(normalizeLang(language));
  const items: { id: ViewMode; label: string; icon: typeof LayoutGrid }[] = [
    { id: 'modules', label: ui.nav.modules.mobileLabel, icon: LayoutGrid },
    { id: 'crisis-sim', label: ui.nav.crisisSim.mobileLabel, icon: ShieldAlert },
    { id: 'exercises', label: ui.nav.exercises.mobileLabel, icon: Gamepad2 },
    { id: 'textbooks', label: ui.nav.textbooks.mobileLabel, icon: BookOpen },
    { id: 'learning-path', label: ui.nav.learningPath.mobileLabel, icon: Compass },
  ];

  return (
    <nav
      className="no-print fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-900/95"
      aria-label={ui.header.mobileNavAria}
    >
      <div className="mx-auto grid max-w-md grid-cols-5 px-1 py-1.5">
        {items.map(({ id, label, icon: Icon }) => {
          const active = currentView === id || (id === 'modules' && currentView === 'module-view');
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-0.5 py-1.5 text-[10px] font-bold transition ${
                active
                  ? 'text-[#0f2b5c] dark:text-sky-400'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? 'scale-110' : ''}`} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
