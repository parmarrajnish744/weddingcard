import type { PageRoute } from '../../navigation/routes';
import { useLanguage } from '../../i18n/LanguageContext';
import { MusicPlayer } from './MusicPlayer';
import { Globe, Menu, X } from 'lucide-react';

interface HeaderNavProps {
  currentRoute: PageRoute;
  currentIndex: number;
  totalCount: number;
  isDrawerOpen: boolean;
  onToggleDrawer: () => void;
  onOpenInvitation?: () => void;
}

export function HeaderNav({
  currentRoute,
  currentIndex,
  totalCount,
  isDrawerOpen,
  onToggleDrawer,
}: HeaderNavProps) {
  const { lang, toggleLang, t } = useLanguage();
  const activeCopy = t.nav.pages[currentRoute.id] ?? {
    shortTitle: 'Invitation',
    fullTitle: 'Royal Vivah',
    navSubtitle: '',
  };

  const getLanguagePill = () => {
    if (lang === 'en') return 'EN (English)';
    if (lang === 'gu') return 'GU (ગુજરાતી)';
    return 'HI (हिन्दी)';
  };

  return (
    <header className="royal-header sticky top-0 z-40 bg-[#FFF3F6]/90 backdrop-blur-md border-b border-[#D6B36A]/40 shadow-sm transition-all select-none">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
        {/* Brand Lockup */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D6B36A] to-[#A9823D] flex items-center justify-center text-white text-xs font-serif font-bold shadow-sm">
            ॐ
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-sm sm:text-base font-bold text-[#604B50] tracking-wide leading-tight">
              {t.common.brandTitle}
            </span>
            <span className="text-[10px] sm:text-[11px] text-[#A9823D] font-body font-medium leading-none mt-0.5">
              {String(currentIndex + 1).padStart(2, '0')}/{String(totalCount).padStart(2, '0')} · {activeCopy.shortTitle}
            </span>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Shehnai Melody Music Player */}
          <MusicPlayer />

          {/* Language Switcher Button (EN -> GU -> HI) */}
          <button
            type="button"
            className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-full text-xs font-medium bg-[#FFF9F0] text-[#604B50] border border-[#D6B36A]/60 hover:bg-[#F8DCE5] transition-all cursor-pointer shadow-sm"
            onClick={toggleLang}
            aria-label={t.common.toggleLanguage}
            title={t.common.toggleLanguage}
          >
            <Globe className="w-3.5 h-3.5 text-[#A9823D]" />
            <span className="text-[11px] font-serif font-semibold">{getLanguagePill()}</span>
          </button>

          {/* Chapters Navigation Drawer Trigger */}
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white hover:brightness-105 active:scale-95 transition-all cursor-pointer shadow-sm"
            onClick={onToggleDrawer}
            aria-expanded={isDrawerOpen}
            aria-label={isDrawerOpen ? t.common.closeMenu : t.common.openMenu}
          >
            {isDrawerOpen ? (
              <X className="w-3.5 h-3.5" />
            ) : (
              <Menu className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline font-serif font-semibold tracking-wide">
              {isDrawerOpen ? t.common.closeMenu : t.common.openMenu}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
