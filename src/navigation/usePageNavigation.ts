import { useCallback, useEffect, useRef, useState } from 'react';
import {
  PAGE_ROUTES,
  parseHashToIndex,
  type PageId,
  type PageRoute,
} from './routes';

export interface PageNavigationState {
  currentIndex: number;
  currentRoute: PageRoute;
  direction: 1 | -1;
  doorsOpened: boolean;
  openInvitation: () => void;
  goToPage: (indexOrId: number | PageId | string) => void;
  goNext: () => void;
  goPrev: () => void;
}

export interface UsePageNavigationOptions {
  getTitle?: (route: PageRoute) => string;
}

interface NavSnapshot {
  index: number;
  direction: 1 | -1;
}

function resolveTargetIndex(indexOrId: number | PageId | string): number {
  if (typeof indexOrId === 'number') {
    if (!Number.isFinite(indexOrId)) {
      return 0;
    }
    return Math.max(0, Math.min(PAGE_ROUTES.length - 1, Math.trunc(indexOrId)));
  }

  const clean = String(indexOrId).replace(/^#\/?/, '').trim().toLowerCase();
  const found = PAGE_ROUTES.findIndex(
    (route) => route.id === indexOrId || route.slug === clean || route.hash === `#/${clean}`,
  );
  return found >= 0 ? found : 0;
}

function scrollPageToTop(): void {
  if (typeof window === 'undefined') {
    return;
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}

export function usePageNavigation(
  options?: UsePageNavigationOptions,
): PageNavigationState {
  const initialIndex =
    typeof window !== 'undefined' ? parseHashToIndex(window.location.hash) : 0;

  const [navState, setNavState] = useState<NavSnapshot>({
    index: initialIndex,
    direction: 1,
  });
  const [doorsOpened, setDoorsOpened] = useState<boolean>(initialIndex > 0);
  const currentIndexRef = useRef<number>(initialIndex);

  const getTitle = options?.getTitle;
  const currentRoute = PAGE_ROUTES[navState.index] ?? PAGE_ROUTES[0];

  const navigateToIndex = useCallback((target: number) => {
    const clamped = Math.max(0, Math.min(PAGE_ROUTES.length - 1, target));
    const prevIndex = currentIndexRef.current;

    if (clamped > 0) {
      setDoorsOpened(true);
    }

    currentIndexRef.current = clamped;
    setNavState({
      index: clamped,
      direction: clamped >= prevIndex ? 1 : -1,
    });

    if (typeof window !== 'undefined') {
      const targetHash = PAGE_ROUTES[clamped].hash;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      if (clamped !== prevIndex) {
        scrollPageToTop();
      }
    }
  }, []);

  const goToPage = useCallback(
    (indexOrId: number | PageId | string) => {
      navigateToIndex(resolveTargetIndex(indexOrId));
    },
    [navigateToIndex],
  );

  const goNext = useCallback(() => {
    navigateToIndex(currentIndexRef.current + 1);
  }, [navigateToIndex]);

  const goPrev = useCallback(() => {
    navigateToIndex(currentIndexRef.current - 1);
  }, [navigateToIndex]);

  const openInvitation = useCallback(() => {
    setDoorsOpened(true);
    navigateToIndex(1); // Navigates to #/announcement
  }, [navigateToIndex]);

  // Sync with browser back/forward and hash changes
  useEffect(() => {
    function handleHashChange() {
      const nextIndex = parseHashToIndex(window.location.hash);
      if (nextIndex !== currentIndexRef.current) {
        const prevIndex = currentIndexRef.current;
        currentIndexRef.current = nextIndex;
        if (nextIndex > 0) {
          setDoorsOpened(true);
        }
        setNavState({
          index: nextIndex,
          direction: nextIndex >= prevIndex ? 1 : -1,
        });
        scrollPageToTop();
      }
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync document title
  useEffect(() => {
    if (getTitle && typeof document !== 'undefined') {
      document.title = getTitle(currentRoute);
    }
  }, [currentRoute, getTitle]);

  return {
    currentIndex: navState.index,
    currentRoute,
    direction: navState.direction,
    doorsOpened,
    openInvitation,
    goToPage,
    goNext,
    goPrev,
  };
}
