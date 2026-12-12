// SRT·VTT 자막 → src/data/*.subtitles.json (SPEC 6장)
// 사용:
//   node scripts/srt-to-json.js <영어.srt|vtt> [한국어.srt|vtt] [-o 출력.json]
// 한국어 파일이 없으면 ko는 빈 문자열 → AI 초안 후 사람 검수.
// 유튜브 자막을 코드로 가져오지 않는다. 팀이 받은 파일만 변환한다.
import fs from 'node:fs';
import path from 'node:path';

const TIME = /(\d{1,2}:)?(\d{1,2}):(\d{2})[.,](\d{1,3})/;

function toSeconds(text) {
  const m = text.match(TIME);
  if (!m) return null;
  const h = m[1] ? Number(m[1].slice(0, -1)) : 0;
  return Math.round((h * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4].padEnd(3, '0')) / 1000) * 1000) / 1000;
}

function cleanText(lines) {
  return lines
    .join(' ')
    .replace(/<[^>]+>/g, '') // <i>, <c>, <00:00:01.000>
    .replace(/\{\\[^}]*\}/g, '') // {\an8}
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseCues(raw) {
  const blocks = raw.replace(/^\uFEFF/, '').replace(/\r/g, '').split(/\n{2,}/);
  const cues = [];
  for (const block of blocks) {
    const lines = block.split('\n').filter((l) => l.trim() !== '');
    const timeIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeIdx === -1) continue; // WEBVTT 헤더, NOTE, STYLE, 번호만 있는 줄
    const [a, b] = lines[timeIdx].split('-->');
    const start = toSeconds(a);
    const end = toSeconds(b);
    const text = cleanText(lines.slice(timeIdx + 1));
    if (start == null || end == null || !text) continue;
    cues.push({ start, end, text });
  }
  cues.sort((x, y) => x.start - y.start);
  // 유튜브식 롤링 자막: 같은 문장이 이어서 반복되면 합친다
  const merged = [];
  for (const cue of cues) {
    const prev = merged[merged.length - 1];
    if (prev && prev.text === cue.text) {
      prev.end = Math.max(prev.end, cue.end);
    } else {
      merged.push({ ...cue });
    }
  }
  // 겹치면 앞 문장 끝을 다음 문장 시작으로 자른다
  for (let i = 0; i < merged.length - 1; i += 1) {
    if (merged[i].end > merged[i + 1].start) merged[i].end = merged[i + 1].start;
  }
  return merged.filter((c) => c.end > c.start);
}

function overlap(a, b) {
  return Math.max(0, Math.min(a.end, b.end) - Math.max(a.start, b.start));
}

// 영어 문장마다 시간이 가장 많이 겹치는 한국어 문장을 붙인다
export function pairCues(en, ko) {
  return en.map((cue, i) => {
    let best = '';
    if (ko.length) {
      let max = 0;
      for (const k of ko) {
        const o = overlap(cue, k);
        if (o > max) {
          max = o;
          best = k.text;
        }
      }
      if (!best && ko.length === en.length) best = ko[i].text;
    }
    return { id: i + 1, start: cue.start, end: cue.end, en: cue.text, ko: best };
  });
}

function main() {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('-o');
  const out = outIdx !== -1 ? args.splice(outIdx, 2)[1] : null;
  const [enFile, koFile] = args;
  if (!enFile) {
    console.error('사용: node scripts/srt-to-json.js <영어.srt|vtt> [한국어.srt|vtt] [-o 출력.json]');
    process.exit(1);
  }
  const en = parseCues(fs.readFileSync(enFile, 'utf8'));
  const ko = koFile ? parseCues(fs.readFileSync(koFile, 'utf8')) : [];
  const result = pairCues(en, ko);
  const json = `${JSON.stringify(result, null, 2)}\n`;
  const missing = result.filter((r) => !r.ko).length;

  if (out) {
    fs.writeFileSync(out, json);
    console.error(`${path.basename(out)}: ${result.length}문장, 한국어 빈칸 ${missing}개`);
  } else {
    process.stdout.write(json);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  main();
}
