import { createContext, useContext, useMemo } from 'react';
import { translations } from './translations.js';
import { overrides } from './overrides.js';

// The site is English only. This keeps the same t('key') helper so every page keeps working,
// and merges the newer copy (overrides.js) over the older text.
Object.assign(translations.en, overrides.en);

const current = { code: 'en', label: 'English', name: 'English' };
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const value = useMemo(
    () => ({ lang: 'en', setLang: () => {}, current, t: (key) => translations.en[key] ?? key }),
    []
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
