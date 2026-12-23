import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { LANGUAGE_KEY, readLanguage, translate } from '../i18n';

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(readLanguage);

  const setLanguage = useCallback((next) => {
    const value = next === 'en' ? 'en' : 'id';
    setLanguageState(value);
    document.documentElement.lang = value;
    try { localStorage.setItem(LANGUAGE_KEY, value); } catch { /* storage blocked */ }
  }, []);

  const t = useCallback((key, vars) => translate(language, key, vars), [language]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext) || {
  language: 'id',
  setLanguage: () => {},
  t: (key, vars) => translate('id', key, vars),
};

export default LanguageContext;
