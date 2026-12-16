'use client';

import { createContext, useCallback, useContext, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ui } from '../data/ui';
import { formatDate, tp } from './format';

// The language is part of the URL: /gu/... is Gujarati, everything else is English (the default).
export const LangContext = createContext({ lang: 'en', setLang: () => {} });

const isGu = (p) => p === '/gu' || p.startsWith('/gu/');
export const stripGu = (p) => (isGu(p) ? p.slice(3) || '/' : p);
export const withLang = (lang, p) => (lang === 'gu' && typeof p === 'string' && p.startsWith('/') && !p.startsWith('//') && !isGu(p) ? (p === '/' ? '/gu' : '/gu' + p) : p);

export function LanguageProvider({ children }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const lang = isGu(pathname) ? 'gu' : 'en';

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Switching language opens the same page under the other URL.
  const setLang = useCallback(
    (next) => {
      if (next !== 'gu' && next !== 'en') return;
      if (next === lang) return;
      const base = stripGu(pathname);
      router.push(next === 'gu' ? withLang('gu', base) : base);
    },
    [lang, pathname, router]
  );

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  /** t('key') -> text in the current language (all interface strings live in data/ui.js) */
  const t = (key) => (ui[key] ? (ui[key][lang] ?? ui[key].gu ?? key) : key);
  /** tx({gu, en}) -> text in the current language */
  const tx = (obj) => (obj && typeof obj === 'object' ? (obj[lang] ?? obj.gu ?? obj.en ?? '') : (obj ?? ''));
  /** txs({gu: [], en: []}) -> list in the current language */
  const txs = (obj) => (obj && Array.isArray(obj[lang]) ? obj[lang] : obj && Array.isArray(obj.gu) ? obj.gu : []);
  /** lp('/path') -> the same path under the current language (/gu/... for Gujarati) */
  const lp = (p) => withLang(lang, p);
  const date = (iso) => formatDate(iso, lang);
  return { lang, setLang, t, tx, txs, date, tp, lp };
}
