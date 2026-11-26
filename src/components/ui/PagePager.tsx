import { useLanguage } from '../../i18n/LanguageContext';
import { PAGE_ROUTES, type PageRoute } from '../../navigation/routes';

interface PagePagerProps {
  currentIndex: number;
  currentRoute: PageRoute;
  onPrev: () => void;
  onNext: () => void;
  onSelectRoute?: (hash: string) => void;
}

export function PagePager({
  currentIndex,
  currentRoute,
  onPrev,
  onNext,
}: PagePagerProps) {
  const { t } = useLanguage();

  const activeCopy = t.nav.pages[currentRoute.id] ?? {
    shortTitle: 'Invitation',
  };

  return (
    <nav className="royal-pager" aria-label="Wedding Chapters Navigation">
      <div className="royal-pager__inner">
        {/* Previous Button */}
        <button
          type="button"
          className="royal-btn royal-btn--secondary"
          onClick={onPrev}
          disabled={currentIndex === 0}
          aria-label={t.common.previous}
          style={{
            minInlineSize: 'var(--target-size)',
            minBlockSize: 'var(--target-size)',
            paddingInline: '1rem',
            opacity: currentIndex === 0 ? 0.45 : 1,
            cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          ← {t.common.previous}
        </button>

        {/* Central Chapter Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <span
            aria-current="page"
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 700,
              color: 'var(--color-text-dark)',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-pill)',
              border: '1.5px solid var(--color-champagne-gold)',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 2px 8px rgba(96, 75, 80, 0.08)',
            }}
          >
            {String(currentIndex + 1).padStart(2, '0')} / {PAGE_ROUTES.length} · {activeCopy.shortTitle}
          </span>
        </div>

        {/* Next Button */}
        <button
          type="button"
          className="royal-btn royal-btn--primary"
          onClick={onNext}
          disabled={currentIndex === PAGE_ROUTES.length - 1}
          aria-label={t.common.next}
          style={{
            minInlineSize: 'var(--target-size)',
            minBlockSize: 'var(--target-size)',
            paddingInline: '1rem',
            opacity: currentIndex === PAGE_ROUTES.length - 1 ? 0.45 : 1,
            cursor: currentIndex === PAGE_ROUTES.length - 1 ? 'not-allowed' : 'pointer',
          }}
        >
          {t.common.next} →
        </button>
      </div>
    </nav>
  );
}
