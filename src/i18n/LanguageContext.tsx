import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { enDictionary } from './en';
import { guDictionary } from './gu';
import { hiDictionary } from './hi';
import type { Language, TranslationDictionary } from './types';

export interface LocalizedPair {
  en: string;
  gu?: string;
  hi?: string;
}

export interface LanguageContextValue {
  lang: Language;
  toggleLang: () => void;
  setLang: (lang: Language) => void;
  t: TranslationDictionary;
  pick: (item?: LocalizedPair | null) => string;
}

const STORAGE_KEY = 'royal_vivah_lang';

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'en' || stored === 'gu' || stored === 'hi') {
          return stored;
        }
      } catch (err) {}
    }
    return 'en';
  });

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, nextLang);
      } catch (err) {}
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      let next: Language = 'en';
      if (prev === 'en') next = 'gu';
      else if (prev === 'gu') next = 'hi';
      else next = 'en';

      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (err) {}
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const t = useMemo<TranslationDictionary>(() => {
    if (lang === 'gu') return guDictionary;
    if (lang === 'hi') return hiDictionary;
    return enDictionary;
  }, [lang]);

  const pick = useCallback(
    (item?: LocalizedPair | null): string => {
      if (!item) return '';
      if (lang === 'gu' && item.gu) return item.gu;
      if (lang === 'hi' && item.hi) return item.hi;
      return item.en || item.gu || item.hi || '';
    },
    [lang],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      toggleLang,
      setLang,
      t,
      pick,
    }),
    [lang, toggleLang, setLang, t, pick],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
