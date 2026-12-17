import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TRANSLATIONS } from '../services/translations';
import { applyLanguageToDom } from '../utils/i18nDom';

const STORAGE_KEY = 'lakshya_lang';
const LanguageContext = createContext({
  lang: 'en',
  setLanguage: () => {},
  reapplyTranslation: () => {},
  t: (str) => str
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'mr' ? 'mr' : 'en';
    } catch {
      return 'en';
    }
  });

  const setLanguage = useCallback((nextLang) => {
    if (nextLang !== 'en' && nextLang !== 'mr') return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {}
  }, []);

  const reapplyTranslation = useCallback(() => {
    if (typeof document === 'undefined') return;
    applyLanguageToDom(lang, TRANSLATIONS);
  }, [lang]);

  useEffect(() => {
    applyLanguageToDom(lang, TRANSLATIONS);
    window.dispatchEvent(new CustomEvent('lakshyaLanguageChange', { detail: { lang } }));
  }, [lang]);

  // Keep dynamic DOM changes (tabs, modals, filters) translated cleanly when lang === 'mr'
  useEffect(() => {
    if (lang !== 'mr' || typeof MutationObserver === 'undefined') return;
    let rafId = null;
    const observer = new MutationObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        applyLanguageToDom('mr', TRANSLATIONS);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [lang]);

  const t = useCallback(
    (text) => {
      if (!text || lang !== 'mr') return text;
      const trimmed = String(text).trim();
      return Object.prototype.hasOwnProperty.call(TRANSLATIONS, trimmed) ? TRANSLATIONS[trimmed] : text;
    },
    [lang]
  );

  // Expose legacy window API for compatibility if inspected
  useEffect(() => {
    window.LAKSHYA_I18N = TRANSLATIONS;
    window.LakshyaI18n = {
      setLanguage,
      getLanguage: () => lang,
      reapply: reapplyTranslation
    };
  }, [lang, setLanguage, reapplyTranslation]);

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, reapplyTranslation, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
