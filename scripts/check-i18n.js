// ko.json 과 en.json 의 키 구조가 같은지 검사한다. 다르면 실패(exit 1).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'i18n');
const load = (lang) => JSON.parse(readFileSync(join(dir, `${lang}.json`), 'utf8'));

function keys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) => {
    const path = prefix ? `${prefix}.${k}` : k;
    return v && typeof v === 'object' ? keys(v, path) : [path];
  });
}

const ko = new Set(keys(load('ko')));
const en = new Set(keys(load('en')));
const onlyKo = [...ko].filter((k) => !en.has(k));
const onlyEn = [...en].filter((k) => !ko.has(k));

if (onlyKo.length || onlyEn.length) {
  if (onlyKo.length) console.error('en.json 에 없는 키:', onlyKo.join(', '));
  if (onlyEn.length) console.error('ko.json 에 없는 키:', onlyEn.join(', '));
  process.exit(1);
}
console.log(`i18n OK — 키 ${ko.size}개 일치`);
