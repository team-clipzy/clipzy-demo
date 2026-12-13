// src/data 검사 (SPEC 6장). 사용: node scripts/check-data.js [--strict]
// --strict: 자막·퀴즈 파일이 없거나 draft(임시 데이터)면 실패 (T1 완료 기준). 기본은 경고만.
import fs from 'node:fs';
import path from 'node:path';

const DATA = path.resolve('src/data');
const strict = process.argv.includes('--strict');
const errors = [];
const warnings = [];

const read = (file) => JSON.parse(fs.readFileSync(path.join(DATA, file), 'utf8'));
const isText = (v) => typeof v === 'string' && v.trim() !== '';
const isLangText = (v) => v && isText(v.ko) && isText(v.en);

function checkSubtitles(file, list) {
  const at = (i, msg) => errors.push(`${file} [${i}] ${msg}`);
  if (!Array.isArray(list) || list.length === 0) return errors.push(`${file}: 빈 배열`);
  const ids = new Set();
  list.forEach((s, i) => {
    if (!Number.isInteger(s.id)) at(i, 'id는 정수');
    if (ids.has(s.id)) at(i, `id 중복 ${s.id}`);
    ids.add(s.id);
    if (typeof s.start !== 'number' || typeof s.end !== 'number') at(i, 'start·end는 숫자(초)');
    else if (s.start >= s.end) at(i, `start(${s.start}) >= end(${s.end})`);
    if (i > 0 && list[i - 1].end > s.start) at(i, `앞 문장과 시간 겹침 (${list[i - 1].end} > ${s.start})`);
    if (!isText(s.en)) at(i, 'en 비어 있음');
    if (!isText(s.ko)) at(i, 'ko 비어 있음');
  });
  return ids;
}

function checkQuizzes(file, list, sentenceIds) {
  const at = (i, msg) => errors.push(`${file} [${i}] ${msg}`);
  if (!Array.isArray(list) || list.length === 0) return errors.push(`${file}: 빈 배열`);
  if (list.length < 5 || list.length > 10) warnings.push(`${file}: 문제 ${list.length}개 (권장 5~10)`);
  const ids = new Set();
  list.forEach((q, i) => {
    if (!isText(q.id) || ids.has(q.id)) at(i, `id 없음 또는 중복 (${q.id})`);
    ids.add(q.id);
    if (sentenceIds && !sentenceIds.has(q.sentenceId)) at(i, `sentenceId ${q.sentenceId}가 자막에 없음`);
    if (!isText(q.question)) at(i, 'question 비어 있음');
    if (!isLangText(q.explanation)) at(i, 'explanation.ko·en 필요');
    if (q.type === 'OX') {
      if (!isLangText(q.statement)) at(i, 'statement.ko·en 필요');
      if (q.answer !== 'O' && q.answer !== 'X') at(i, "answer는 'O' 또는 'X'");
    } else if (q.type === 'BLANK') {
      if (!q.question.includes('___')) at(i, "question에 '___' 필요");
      if (!Array.isArray(q.options) || q.options.length < 3 || q.options.length > 4) at(i, 'options 3~4개');
      else if (!q.options.includes(q.answer)) at(i, 'answer가 options에 없음');
    } else {
      at(i, `type은 OX 또는 BLANK (${q.type})`);
    }
  });
}

const videos = read('videos.json');
const keys = new Set();
videos.forEach((v, i) => {
  const at = (msg) => errors.push(`videos.json [${i}] ${msg}`);
  if (!/^[a-z0-9-]+$/.test(v.key || '')) at('key는 kebab-case');
  if (keys.has(v.key)) at(`key 중복 ${v.key}`);
  keys.add(v.key);
  if (!/^[\w-]{11}$/.test(v.youtubeId || '')) at('youtubeId는 11자');
  if (!isLangText(v.title)) at('title.ko·en 필요');
  if (!isText(v.permission)) at('permission(팀 소유·사용 허락·퍼블릭 도메인) 필요');
  if (/퍼블릭 도메인|public domain/i.test(v.permission || '')) {
    if (!isLangText(v.credit)) at('퍼블릭 도메인 영상은 credit.ko·en 필요 (SPEC 3장 8번)');
    if (!/^https:\/\//.test(v.sourceUrl || '')) at('퍼블릭 도메인 영상은 sourceUrl(원문 https 링크) 필요');
  }
  // draft: 개발용 임시 데이터(영상과 자막이 안 맞음). T1에서 실제 데이터로 바꾸고 지운다
  if (v.draft) (strict ? errors : warnings).push(`videos.json [${i}] ${v.key}: 임시 데이터(draft) — T1에서 교체`);

  let sentenceIds = null;
  for (const field of ['subtitles', 'quizzes']) {
    const file = v[field];
    if (!isText(file)) {
      at(`${field} 파일 이름 필요`);
      continue;
    }
    if (!fs.existsSync(path.join(DATA, file))) {
      (strict ? errors : warnings).push(`${file} 없음 (T1 대기)`);
      continue;
    }
    if (field === 'subtitles') sentenceIds = checkSubtitles(file, read(file));
    else checkQuizzes(file, read(file), sentenceIds);
  }
});

// 단어장 표현 (선택): 뜻·품사 한·영, match 문자열이 자막 영어 문장에 실제로 있는지
videos.forEach((v) => {
  if (!v.words) return;
  if (!fs.existsSync(path.join(DATA, v.words))) return errors.push(`${v.words} 없음`);
  const list = read(v.words);
  const subs = fs.existsSync(path.join(DATA, v.subtitles || '')) ? read(v.subtitles) : [];
  const text = subs.map((s) => s.en.toLowerCase()).join('\n');
  const ids = new Set();
  list.forEach((w, i) => {
    const at = (msg) => errors.push(`${v.words} [${i}] ${msg}`);
    if (!isText(w.id) || ids.has(w.id)) at(`id 없음 또는 중복 (${w.id})`);
    ids.add(w.id);
    if (!isText(w.word)) at('word 필요');
    if (!isLangText(w.pos)) at('pos.ko·en 필요');
    if (!isLangText(w.meaning)) at('meaning.ko·en 필요');
    if (!Array.isArray(w.match) || w.match.length === 0) at('match 배열 필요');
    else w.match.forEach((m) => {
      if (!new RegExp(`\\b${m.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text)) at(`"${m}"가 자막에 없음`);
    });
  });
});

warnings.forEach((w) => console.warn(`경고: ${w}`));
if (errors.length) {
  errors.forEach((e) => console.error(`오류: ${e}`));
  process.exit(1);
}
console.log(`data OK — 영상 ${videos.length}개`);
