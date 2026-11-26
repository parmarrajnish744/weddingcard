import { useEffect, useRef } from 'react';
import { PAGE_ROUTES, type PageRoute } from '../../navigation/routes';
import { useLanguage } from '../../i18n/LanguageContext';

interface NavDrawerProps {
  isOpen: boolean;
  currentRoute: PageRoute;
  onClose: () => void;
  onSelectRoute: (hash: string) => void;
}

export function NavDrawer({
  isOpen,
  currentRoute,
  onClose,
  onSelectRoute,
}: NavDrawerProps) {
  const { t } = useLanguage();
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="nav-drawer-backdrop"
        onClick={onClose}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(61, 38, 44, 0.65)',
          zIndex: 'var(--z-drawer)',
          backdropFilter: 'blur(4px)',
        }}
      />

      {/* Nav Drawer Pane */}
      <nav
        ref={drawerRef}
        role="dialog"
        aria-label={t.nav.drawerTitle}
        aria-modal="true"
        className="royal-nav-drawer"
        style={{
          position: 'fixed',
          insetBlock: 0,
          insetInlineEnd: 0,
          inlineSize: 'min(24rem, 100%)',
          maxInlineSize: '100%',
          backgroundColor: '#FFF9F0',
          borderInlineStart: '2px solid var(--color-champagne-gold)',
          boxShadow: 'var(--shadow-envelope)',
          zIndex: 'calc(var(--z-drawer) + 1)',
          display: 'flex',
          flexDirection: 'column',
          padding: 'var(--space-4)',
          overflowY: 'auto',
        }}
      >
        {/* Drawer Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-2)',
            paddingBlockEnd: 'var(--space-3)',
            borderBlockEnd: 'var(--border-gold-hairline)',
            marginBlockEnd: 'var(--space-3)',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h3)',
                color: 'var(--color-text-dark)',
                margin: 0,
              }}
            >
              {t.nav.drawerTitle}
            </h2>
            <p
              style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--color-text)',
                opacity: 0.85,
                margin: '0.2rem 0 0',
              }}
            >
              {t.nav.drawerSubtitle}
            </p>
          </div>

          <button
            type="button"
            className="royal-btn royal-btn--secondary"
            onClick={onClose}
            aria-label={t.common.closeMenu}
            style={{
              minInlineSize: 'var(--target-size)',
              minBlockSize: 'var(--target-size)',
              padding: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* 16 Route Links */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-2)',
          }}
        >
          {PAGE_ROUTES.map((route) => {
            const isActive = route.id === currentRoute.id;
            const copy = t.nav.pages[route.id] ?? {
              shortTitle: route.slug,
              fullTitle: route.slug,
              navSubtitle: '',
            };

            return (
              <a
                key={route.id}
                href={route.hash}
                data-route={route.hash}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectRoute(route.hash);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  minBlockSize: 'var(--target-size)',
                  paddingBlock: '0.55rem',
                  paddingInline: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: isActive
                    ? '1.5px solid var(--color-champagne-gold)'
                    : '1px solid rgba(214, 179, 106, 0.35)',
                  backgroundColor: isActive
                    ? 'rgba(248, 220, 229, 0.95)'
                    : '#FFFFFF',
                  color: isActive ? 'var(--color-text-dark)' : 'var(--color-text)',
                  textDecoration: 'none',
                  transition: 'background-color 0.18s ease, border-color 0.18s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span
                    style={{
                      fontSize: 'var(--text-xs)',
                      fontWeight: 700,
                      color: 'var(--color-deep-gold)',
                      backgroundColor: 'rgba(214, 179, 106, 0.18)',
                      padding: '2px 6px',
                      borderRadius: 'var(--radius-pill)',
                    }}
                  >
                    {String(route.index + 1).padStart(2, '0')}
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                      {copy.shortTitle}
                    </span>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        color: 'var(--color-text)',
                        opacity: 0.75,
                      }}
                    >
                      {copy.navSubtitle}
                    </span>
                  </div>
                </div>

                {isActive && (
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.15rem 0.5rem',
                      borderRadius: 'var(--radius-pill)',
                      backgroundColor: 'var(--color-champagne-gold)',
                      color: '#3D262C',
                    }}
                  >
                    Active
                  </span>
                )}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
