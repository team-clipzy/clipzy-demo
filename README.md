# CLIPZY 데모 사이트

CLIPZY 서비스 소개 + 로그인 없이 써보는 체험 데모(이중 자막, 기본 퀴즈). 한국어(`/ko`)·영어(`/en`).
정적 사이트라 서버가 없다.

- 스펙(작업 기준): [`docs/SPEC.md`](docs/SPEC.md)
- 에이전트 작업 규칙: [`CLAUDE.md`](CLAUDE.md)

## 실행

```bash
npm install
cp .env.example .env   # VITE_CONTACT_URL 설정
npm run dev            # http://localhost:5173 → /ko 또는 /en
```

## 커밋 전

```bash
npm run check          # i18n 키 검사 + 데이터 검사 + lint + build
```

## 구조

```
src/
├─ i18n/        ko.json · en.json · useT() · LanguageProvider
├─ components/  Header · LanguageLayout · 소개 페이지 섹션들
├─ pages/       LandingPage · PlayerPage · QuizPage
├─ data/        videos.json (+ T1에서 자막·퀴즈 JSON)
├─ styles/      tokens.css · reset.css · global.css (presentk0/CLIP에서 복사)
└─ imgs/        캐릭터 이미지
```

## 자막·퀴즈 데이터 넣기 (T1)

유튜브 자막을 코드로 가져오지 않는다. 팀 소유 영상은 유튜브 스튜디오에서 자막 파일을 내려받고, 허락받은 영상은 크리에이터에게 파일을 받는다. VOA Learning English(퍼블릭 도메인) 영상은 VOA 사이트의 공개 원고로 자막을 만든다(`docs/SPEC.md` 6장). `videos.json`에 `credit`·`sourceUrl` 필수.

```bash
# 영어 자막(+ 있으면 한국어 자막) → JSON. SRT·VTT 둘 다 됨
npm run srt -- en.srt ko.srt -o src/data/sample-1.subtitles.json
# 한국어 파일이 없으면 ko는 빈칸 → AI 초안 후 사람 검수

npm run data:check              # 형식 검사 (파일 없으면 경고)
node scripts/check-data.js --strict   # T1 완료 확인 (파일 없으면 실패)
```

변환할 때 자동으로: 태그·HTML 엔티티 제거, 여러 줄 합치기, 같은 문장 반복(롤링 자막) 합치기, 시간 겹침은 앞 문장 끝을 잘라 정리.
퀴즈 형식은 `docs/SPEC.md` 6장.

## 배포 (Vercel)

1. [vercel.com/new](https://vercel.com/new) → GitHub `team-clipzy/clipzy-demo` Import
2. 설정은 `vercel.json`에 있음 (Vite, `npm run build`, `dist`, SPA 새로고침 404 방지). 그대로 Deploy
3. Settings → Environment Variables에 `VITE_CONTACT_URL` (구글폼·mailto). 바꾸면 Redeploy
4. `main`에 머지되면 자동 배포, PR마다 미리보기 URL
