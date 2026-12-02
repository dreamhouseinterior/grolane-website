import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations, LANGUAGES } from './translations.js';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('grolane_lang') || 'en');

  useEffect(() => {
    localStorage.setItem('grolane_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // t('key') -> selected language, falls back to English, then to the key itself
  const t = useCallback((key) => translations[lang]?.[key] ?? translations.en[key] ?? key, [lang]);
  const current = LANGUAGES.find((l) => l.code === lang);

  return <LanguageContext.Provider value={{ lang, setLang, t, current }}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
