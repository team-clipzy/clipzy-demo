// 영어 문장을 [일반 글자 | 단어장 표현] 조각으로 나눈다.
// 긴 표현부터 맞추고(“bottom line”이 “bottom”보다 먼저), 겹치지 않게, 대소문자 무시, 단어 경계 기준.
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function buildMatcher(words) {
  const entries = words
    .flatMap((w) => w.match.map((m) => ({ m, word: w })))
    .sort((a, b) => b.m.length - a.m.length);
  if (entries.length === 0) return null;
  const regex = new RegExp(`\\b(${entries.map((e) => escape(e.m)).join('|')})\\b`, 'gi');
  const byMatch = new Map(entries.map((e) => [e.m.toLowerCase(), e.word]));
  return { regex, byMatch };
}

export function segmentWords(text, matcher) {
  if (!matcher) return [{ text }];
  const parts = [];
  let last = 0;
  for (const found of text.matchAll(matcher.regex)) {
    if (found.index > last) parts.push({ text: text.slice(last, found.index) });
    parts.push({ text: found[0], word: matcher.byMatch.get(found[0].toLowerCase()) });
    last = found.index + found[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
