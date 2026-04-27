'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import en from '@/locales/en.json';
import zh from '@/locales/zh.json';
import tl from '@/locales/tl.json';

export type Locale = 'en' | 'zh' | 'tl';

interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (path: string) => string | Record<string, unknown>[] | Record<string, unknown>;
}

const translations: Record<Locale, Record<string, unknown>> = { en, zh, tl };

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce((acc: unknown, key: string) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return path;
  }, obj);
}

// Default translation function using English fallback (safe for SSR)
function defaultT(path: string): string | Record<string, unknown>[] | Record<string, unknown> {
  const value = getNestedValue(translations.en, path);
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value as Record<string, unknown>[];
  if (typeof value === 'object' && value !== null) return value as Record<string, unknown>;
  return path;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('desert-rose-lang') as Locale | null;
    if (saved && ['en', 'zh', 'tl'].includes(saved)) {
      setLocaleState(saved);
    }
    setMounted(true);
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('desert-rose-lang', newLocale);
  }, []);

  const t = useCallback((path: string): string | Record<string, unknown>[] | Record<string, unknown> => {
    const value = getNestedValue(translations[locale], path);
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) return value as Record<string, unknown>[];
    if (typeof value === 'object' && value !== null) return value as Record<string, unknown>;
    return path;
  }, [locale]);

  if (!mounted) {
    return (
      <TranslationContext.Provider value={{ locale: 'en', setLocale, t: defaultT }}>
        <div suppressHydrationWarning>{children}</div>
      </TranslationContext.Provider>
    );
  }

  return (
    <TranslationContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    // SSR fallback — return English defaults instead of throwing
    return {
      locale: 'en' as Locale,
      setLocale: () => {},
      t: defaultT,
    };
  }
  return context;
}
