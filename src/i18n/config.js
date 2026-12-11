export const SUPPORTED_LANGS = ['ko', 'en'];
export const DEFAULT_LANG = 'en';
export const FALLBACK_LANG = 'ko';

export function isSupportedLang(lang) {
  return SUPPORTED_LANGS.includes(lang);
}

// 브라우저 언어가 ko로 시작하면 ko, 아니면 en
export function detectLang() {
  const nav = typeof navigator !== 'undefined' ? navigator.language || '' : '';
  return nav.toLowerCase().startsWith('ko') ? 'ko' : DEFAULT_LANG;
}
