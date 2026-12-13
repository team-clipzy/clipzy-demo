# CLAUDE.md — CLIPZY 서비스 소개·체험 데모 사이트

CLIPZY 서비스 소개 페이지 + 로그인 없이 써보는 체험 데모(이중 자막, 기본 퀴즈). 정적 사이트(서버 없음).
하단 `#creators` 섹션은 유튜브 크리에이터 제휴용. **한국어(`/ko`)·영어(`/en`) 두 언어 필수.**

## 작업 전 필수
1. `docs/SPEC.md` 전체를 읽는다. 범위·컨벤션·데이터 형식·완료 기준은 거기가 기준이다.
2. `docs/SPEC.md` 8장 작업 목록에서 지금 할 작업 ID를 정하고, `feat/<ID>-<짧은이름>` 브랜치를 만든다.

## 작업 후 필수
- `docs/SPEC.md` 8장의 상태를 갱신하고, 11장 진행 상황에 한 줄 추가한다.
- 범위를 바꾸거나 새 의존성을 넣었으면 9장 결정 로그에 남긴다.
- `npm run lint` 에러 0, `npm run build` 성공을 확인한다.
- 커밋 메시지: `T4: 자막 동기화 하이라이트` (작업 ID + 한국어 요약).
- UI를 바꿨으면 375px·1280px 스크린샷을 PR에 붙인다.

## 디자인 규칙 (요약, 전체는 SPEC 4-1장)
- `src/styles/tokens.css`의 `--semantic-*` 변수만 쓴다. hex 직접 입력 금지. 새 색·그림자·간격 만들지 않는다.
- 글꼴 Pretendard, 해요체 짧은 문구, 기존 개구리 캐릭터 이미지 사용.
- 모바일 우선(375 / 768 / 1280px), 접근성(대비 4.5:1, 키보드 조작, alt, aria-label), `prefers-reduced-motion` 존중.
- 디자인 스킬(frontend-design 등)을 쓰더라도 **새 브랜드 스타일을 만들지 말고 기존 토큰 안에서** 작업한다. 피그마 시안이 있으면 피그마가 우선.

## 프론트 규칙 (요약, 전체는 SPEC 4-2장)
- 함수형 컴포넌트, 파일당 1개, `export default`. `PascalCase/PascalCase.jsx` + `PascalCase.module.css`.
- CSS Modules만, `!important` 금지, 인라인 style은 동적 값만.
- 전역 상태 라이브러리 금지. 데이터는 `src/data/*.json` 정적 import.
- **화면 문구를 JSX에 직접 쓰지 않는다.** `src/i18n/ko.json`·`en.json`에 같은 키로 넣고 `t('키')`로 꺼낸다. 새 화면을 만들 때 처음부터 두 언어 키를 같이 추가한다(SPEC 5-1장).
- 이중 자막은 언어 버전과 상관없이 항상 영어+한국어. 영어 버전에서 바뀌는 건 UI 문구와 퀴즈 지시문·해설(`explanation.en`, `statement.en`).
- `window.YT` 접근은 `src/hooks/useYouTubePlayer.js` 한 곳에서만.

## 절대 하지 말 것
- 유튜브 자막을 코드로 가져오기(내부 자막 URL 호출, 스크래핑, 자동 수집). 자막은 `src/data/*.json`만 쓴다. 예전 RDS 자막 재사용 금지.
- 허락 없는 외부 영상. 체험 영상은 팀 소유·사용 허락·퍼블릭 도메인(VOA Learning English)만, 퍼블릭 도메인은 출처 표시(SPEC 3장). TED·TED-Ed 안 씀.
- 플레이어 위에 자막 오버레이. 자막은 옆/아래 패널.
- 유튜브에서 영상 다운로드·오디오 추출.
- `chrome.*` API, 기존 `apiFetch`, 서버 호출 코드 복사.
- 범위 밖 기능 추가(로그인, 사전 API·별도 단어장 페이지·서버 저장, 매칭 퀴즈, 음성, AI 채팅). 단어 수집은 F6 체험용 범위만(SPEC 5장). 필요하면 SPEC 10장에 질문으로 남긴다.

## 작업 후 추가 확인
- `/ko`와 `/en` 둘 다 열어서 확인. 두 사전의 키가 같은지 검사 스크립트(`npm run i18n:check`, T2·T8에서 작성) 통과.

## 명령
- 개발: `npm run dev`
- 빌드: `npm run build`
- 린트: `npm run lint`

## 권장 스킬 (Claude Code)
- `frontend-design` — 화면 만들 때. 단, 위 디자인 규칙(기존 토큰) 안에서.
- `webapp-testing` — Playwright로 로컬 화면 확인·스크린샷·콘솔 에러 점검(T7).
- `web-design-guidelines` — 접근성·UX 점검(T6·T7, PR 전).
- 피그마 시안이 있으면 Figma MCP의 `figma-design-to-code`.

## 참고
- 기존 코드(복사 원본): GitHub `presentk0/CLIP` → `frontend/src/styles/`, `frontend/src/imgs/`, `frontend/src/pages/QuizPage/`
- 노션: `CLIPZY > 크리에이터 제휴` (컨택 리스트, 데모 스펙 요약)
