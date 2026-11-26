import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { weddingConfig } from './config/weddingConfig';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { PAGE_ROUTES, type PageRoute } from './navigation/routes';
import { usePageNavigation } from './navigation/usePageNavigation';

// Navigation UI
import { HeaderNav } from './components/ui/HeaderNav';
import { NavDrawer } from './components/ui/NavDrawer';
import { PagePager } from './components/ui/PagePager';

// 16 Wedding Invitation Pages
import { Page01Envelope } from './pages/Page01Envelope';
import { Page02Curtains } from './pages/Page02Curtains';
import { Page03Welcome } from './pages/Page03Welcome';
import { Page04Couple } from './pages/Page04Couple';
import { Page05Family } from './pages/Page05Family';
import { Page06WeddingDate } from './pages/Page06WeddingDate';
import { Page07Countdown } from './pages/Page07Countdown';
import { Page08Haldi } from './pages/Page08Haldi';
import { Page09Mehendi } from './pages/Page09Mehendi';
import { Page10Sangeet } from './pages/Page10Sangeet';
import { Page11Wedding } from './pages/Page11Wedding';
import { Page12Schedule } from './pages/Page12Schedule';
import { Page13Venue } from './pages/Page13Venue';
import { Page14Gallery } from './pages/Page14Gallery';
import { Page15Rsvp } from './pages/Page15Rsvp';
import { Page16ThankYou } from './pages/Page16ThankYou';

function RoyalVivahApp() {
  const { lang, t, pick } = useLanguage();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const getTitle = useCallback(
    (route: PageRoute) => {
      const pageInfo = t.nav.pages[route.id];
      const pageTitle = pageInfo ? pageInfo.fullTitle : 'Royal Vivah';
      const themeTitle = pick(weddingConfig.brand.themeName);
      return `${pageTitle} | ${themeTitle} — Ananya & Rohan`;
    },
    [t, pick],
  );

  const {
    currentIndex,
    currentRoute,
    direction,
    goToPage,
    goNext,
    goPrev,
  } = usePageNavigation({ getTitle });

  const handleToggleDrawer = useCallback(() => {
    setIsDrawerOpen((prev) => !prev);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const handleSelectRoute = useCallback(
    (target: string | number) => {
      goToPage(target);
      setIsDrawerOpen(false);
    },
    [goToPage],
  );

  const handleSkipToIntro = useCallback(() => {
    goToPage(2); // Jump directly to Page 03 Welcome
  }, [goToPage]);

  const handleRestart = useCallback(() => {
    goToPage(0);
  }, [goToPage]);

  // Arrow key navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev]);

  const renderCurrentPage = () => {
    switch (currentRoute.id) {
      case 'page-01':
        return (
          <Page01Envelope
            onOpenInvitation={goNext}
            onSkipToIntro={handleSkipToIntro}
          />
        );
      case 'page-02':
        return (
          <Page02Curtains
            onContinue={goNext}
            onSkip={handleSkipToIntro}
          />
        );
      case 'page-03':
        return <Page03Welcome onExploreCta={goNext} />;
      case 'page-04':
        return <Page04Couple />;
      case 'page-05':
        return <Page05Family />;
      case 'page-06':
        return <Page06WeddingDate />;
      case 'page-07':
        return <Page07Countdown />;
      case 'page-08':
        return <Page08Haldi />;
      case 'page-09':
        return <Page09Mehendi />;
      case 'page-10':
        return <Page10Sangeet />;
      case 'page-11':
        return <Page11Wedding />;
      case 'page-12':
        return <Page12Schedule />;
      case 'page-13':
        return <Page13Venue />;
      case 'page-14':
        return <Page14Gallery />;
      case 'page-15':
        return <Page15Rsvp />;
      case 'page-16':
        return <Page16ThankYou onRestart={handleRestart} />;
      default:
        return <Page03Welcome onExploreCta={goNext} />;
    }
  };

  return (
    <div
      className="royal-viewport min-h-screen bg-[#FFF3F6] text-[#604B50] flex flex-col justify-between selection:bg-[#F8DCE5] selection:text-[#8C1D38]"
      data-theme={currentRoute.themeAccent}
      data-lang={lang}
    >
      {/* Skip to Content Accessibility Anchor */}
      <a href="#main-content" className="skip-link sr-only focus:not-sr-only">
        {t.common.skipToContent}
      </a>

      {/* Header Navigation with Shehnai Sound Player and Language Switcher */}
      <HeaderNav
        currentRoute={currentRoute}
        currentIndex={currentIndex}
        totalCount={PAGE_ROUTES.length}
        isDrawerOpen={isDrawerOpen}
        onToggleDrawer={handleToggleDrawer}
      />

      {/* Navigation Drawer showing all 16 chapters */}
      <NavDrawer
        isOpen={isDrawerOpen}
        currentRoute={currentRoute}
        onClose={handleCloseDrawer}
        onSelectRoute={handleSelectRoute}
      />

      {/* Main Interactive Stage with Animated Page Transitions */}
      <main id="main-content" className="flex-1 w-full flex flex-col justify-center px-2 py-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentRoute.id}
            initial={{ opacity: 0, x: direction * 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -25 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="w-full"
          >
            {renderCurrentPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Pager / Bottom Navigation Bar */}
      <PagePager
        currentIndex={currentIndex}
        currentRoute={currentRoute}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <RoyalVivahApp />
    </LanguageProvider>
  );
}

export default App;
