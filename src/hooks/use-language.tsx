"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import trMessages from '@/locales/tr.json';
import enMessages from '@/locales/en.json';

type Locale = 'tr' | 'en';
type Messages = typeof trMessages;

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof Messages, params?: Record<string, string | number>) => string;
  messages: Messages;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Locale, Messages> = {
  tr: trMessages,
  en: enMessages,
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>('tr');

  useEffect(() => {
    const savedLocale = localStorage.getItem('locale') as Locale | null;
    if (savedLocale && (savedLocale === 'tr' || savedLocale === 'en')) {
      setLocaleState(savedLocale);
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    localStorage.setItem('locale', newLocale);
    setLocaleState(newLocale);
  };
  
  const messages = useMemo(() => translations[locale], [locale]);

  const t = (key: keyof Messages, params?: Record<string, string | number>): string => {
    let message = messages[key] || key;
     if (params) {
      Object.keys(params).forEach(paramKey => {
        message = message.replace(`{${paramKey}}`, String(params[paramKey]));
      });
    }
    return message;
  };

  const value = {
    locale,
    setLocale,
    t,
    messages
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
