"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  LOCALE_STORAGE_KEY,
  translations,
  type Locale,
  type TranslationKeys,
} from "@/lib/i18n/translations";

type LanguageContextValue = {
  locale: Locale | null;
  t: TranslationKeys | null;
  isReady: boolean;
  showPrompt: boolean;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
    if (stored === "tr" || stored === "de") {
      setLocaleState(stored);
      setShowPrompt(false);
    } else {
      setShowPrompt(true);
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (locale) {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    localStorage.setItem(LOCALE_STORAGE_KEY, next);
    setLocaleState(next);
    setShowPrompt(false);
  }, []);

  const value = useMemo(
    () => ({
      locale,
      t: locale ? translations[locale] : null,
      isReady,
      showPrompt,
      setLocale,
    }),
    [locale, isReady, showPrompt, setLocale],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
