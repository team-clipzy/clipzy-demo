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
npm run check          # i18n 키 검사 + lint + build
```

## 구조

```
src/
├─ i18n/        ko.json · en.json · useT() · LanguageProvider
├─ components/  Header(언어 전환) · LanguageLayout
├─ pages/       LandingPage · PlayerPage · QuizPage
├─ data/        videos.json (+ T1에서 자막·퀴즈 JSON)
├─ styles/      tokens.css · reset.css · global.css (presentk0/CLIP에서 복사)
└─ imgs/        캐릭터 이미지
```
