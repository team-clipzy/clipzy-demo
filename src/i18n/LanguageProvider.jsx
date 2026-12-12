import { useEffect, useMemo } from 'react';
import { LanguageContext } from './LanguageContext.js';
import { FALLBACK_LANG } from './config.js';
import ko from './ko.json';
import en from './en.json';

const DICTIONARIES = { ko, en };

function lookup(dict, key) {
  return key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), dict);
}

export default function LanguageProvider({ lang, children }) {
  const value = useMemo(() => {
    const dict = DICTIONARIES[lang];
    const t = (key) => {
      const text = lookup(dict, key);
      if (typeof text === 'string') return text;
      if (import.meta.env.DEV) {
        console.warn(`[i18n] '${lang}' 사전에 키가 없어요: ${key}`);
      }
      const fallback = lookup(DICTIONARIES[FALLBACK_LANG], key);
      return typeof fallback === 'string' ? fallback : key;
    };
    // { ko, en } 형태의 데이터 필드에서 현재 언어 값을 꺼낸다
    const pick = (field) => {
      if (field == null || typeof field === 'string') return field ?? '';
      return field[lang] ?? field[FALLBACK_LANG] ?? '';
    };
    return { lang, t, pick };
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = value.t('meta.title');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', value.t('meta.description'));
  }, [lang, value]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
