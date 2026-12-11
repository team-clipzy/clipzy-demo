import { useContext } from 'react';
import { LanguageContext } from './LanguageContext.js';

// 사용: const { t, pick, lang } = useT();
// t('landing.hero.title') → 현재 언어 문구
// pick(quiz.explanation) → { ko, en } 중 현재 언어 값
export default function useT() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useT는 LanguageProvider 안에서만 쓸 수 있어요.');
  return ctx;
}
