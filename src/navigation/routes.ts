export type PageId =
  | 'page-01'
  | 'page-02'
  | 'page-03'
  | 'page-04'
  | 'page-05'
  | 'page-06'
  | 'page-07'
  | 'page-08'
  | 'page-09'
  | 'page-10'
  | 'page-11'
  | 'page-12'
  | 'page-13'
  | 'page-14'
  | 'page-15'
  | 'page-16';

export type ThemeAccent =
  | 'blush'
  | 'maroon'
  | 'royal'
  | 'haldi'
  | 'mehendi'
  | 'garba'
  | 'sacred';

export interface PageRoute {
  id: PageId;
  index: number; // 0..15
  slug: string;
  hash: string;
  themeAccent: ThemeAccent;
}

export const PAGE_ROUTES: readonly PageRoute[] = [
  { id: 'page-01', index: 0, slug: 'envelope', hash: '#/envelope', themeAccent: 'blush' },
  { id: 'page-02', index: 1, slug: 'curtains', hash: '#/curtains', themeAccent: 'blush' },
  { id: 'page-03', index: 2, slug: 'welcome', hash: '#/welcome', themeAccent: 'maroon' },
  { id: 'page-04', index: 3, slug: 'couple', hash: '#/couple', themeAccent: 'royal' },
  { id: 'page-05', index: 4, slug: 'family', hash: '#/family', themeAccent: 'maroon' },
  { id: 'page-06', index: 5, slug: 'wedding-date', hash: '#/wedding-date', themeAccent: 'royal' },
  { id: 'page-07', index: 6, slug: 'countdown', hash: '#/countdown', themeAccent: 'sacred' },
  { id: 'page-08', index: 7, slug: 'haldi', hash: '#/haldi', themeAccent: 'haldi' },
  { id: 'page-09', index: 8, slug: 'mehendi', hash: '#/mehendi', themeAccent: 'mehendi' },
  { id: 'page-10', index: 9, slug: 'sangeet', hash: '#/sangeet', themeAccent: 'garba' },
  { id: 'page-11', index: 10, slug: 'wedding', hash: '#/wedding', themeAccent: 'sacred' },
  { id: 'page-12', index: 11, slug: 'schedule', hash: '#/schedule', themeAccent: 'royal' },
  { id: 'page-13', index: 12, slug: 'venue', hash: '#/venue', themeAccent: 'maroon' },
  { id: 'page-14', index: 13, slug: 'gallery', hash: '#/gallery', themeAccent: 'royal' },
  { id: 'page-15', index: 14, slug: 'rsvp', hash: '#/rsvp', themeAccent: 'blush' },
  { id: 'page-16', index: 15, slug: 'thank-you', hash: '#/thank-you', themeAccent: 'maroon' },
] as const;

export function parseHashToIndex(rawHash: string): number {
  if (!rawHash) {
    return 0;
  }
  const clean = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
  const foundIndex = PAGE_ROUTES.findIndex((r) => r.slug === clean || r.hash === `#/${clean}`);
  return foundIndex >= 0 ? foundIndex : 0;
}
