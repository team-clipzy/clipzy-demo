# CLIPZY 서비스 소개·체험 데모 사이트 — 개발 스펙

> 이 문서가 데모 사이트 작업의 단일 기준이다. 사람이든 AI 에이전트(Claude, Claude Code)든 작업 전에 이 문서를 먼저 읽고, 작업 후 **8장 작업 상태**와 **11장 진행 상황**을 갱신한다.
> 원본: 노션 `CLIPZY > 크리에이터 제휴 > 데모 사이트 개발 스펙` / 레포: `docs/SPEC.md`
> 최종 수정: 2026-12-11

---

## 1. 목적

CLIPZY **서비스 소개 페이지 + 바로 써보는 체험 데모**다. 로그인·설치 없이 링크 하나로 "이런 서비스구나"를 1~2분 안에 이해하고 직접 써보게 한다.

- 1차 대상: 일반 방문자(영어 학습자). 메인 문구는 학습자 기준으로 쓴다.
- 2차 대상: 컨택하는 유튜브 크리에이터. 페이지 하단 `#creators` 섹션으로 따로 설명하고, 컨택 메일에는 `https://<도메인>/#creators` 링크를 보낸다.
- 성공 기준: 링크를 열고 → 영상 재생하며 이중 자막을 보고 → 퀴즈 몇 문제를 풀고 → 문의 버튼까지 가는 데 막힘이 없다.

## 2. 범위

### 포함 (이번에 만든다)

| # | 기능 | 설명 |
| --- | --- | --- |
| F1 | 서비스 소개 페이지 | 한 줄 가치(학습자 기준), 기능 2개(이중 자막, 퀴즈), 체험 버튼, 크리에이터 제휴 섹션(`#creators`), 문의 링크 |
| F2 | 이중 자막 플레이어 | 유튜브 공식 임베드 + 옆 패널에 영어·한국어 자막. 재생 위치에 맞춰 현재 문장 하이라이트·자동 스크롤. 문장 클릭 시 그 시점으로 이동 |
| F3 | 기본 퀴즈 | OX, 빈칸 2종. 미리 만든 문제 JSON 사용. 정답·오답 피드백 |
| F4 | 결과 화면 | 맞힌 개수, 짧은 격려 문구, 다시 하기, 문의하기 버튼 |
| F6 | 단어 수집(체험용) | 자막 영어 문장 속 핵심 표현(밑줄)을 누르면 뜻 카드 → "단어장에 담기". 자막 패널의 "내 단어장(n)" 탭에서 모은 표현 확인·빼기·장면 보기. 표현과 뜻은 미리 만든 JSON |
| F5 | 한·영 두 언어 | 모든 화면 UI 문구와 퀴즈 문항·해설을 한국어/영어로 제공. 헤더에서 전환, 주소로 언어 고정(`/ko`, `/en`) |

### 제외 (이번에 만들지 않는다)

로그인·회원가입, 백엔드·DB, 모든 단어 뜻 보기(사전 API), 별도 단어장 페이지·단어 퀴즈·서버 저장, 매칭 퀴즈, 따라 말하기(음성), AI 채팅, AI 실시간 퀴즈 생성, 추천, 관리자 페이지, 유튜브 자막 자동 수집.

> 다음 단계 후보(이번 범위 아님): 단어 탭 수집(1~2일). 유튜버 반응이 좋으면 추가.

## 3. 반드시 지킬 규칙 (정책·법적)

1. **영상은 유튜브 공식 IFrame 임베드로만 재생한다.** 유튜브에서 영상 다운로드·오디오 추출 금지. (퍼블릭 도메인 영상의 원 출처가 공식 배포하는 MP3·MP4는 자막 타이밍 맞추기에만 로컬에서 쓰고, 레포·사이트에 올리지 않는다.)
2. **플레이어 위에 자막을 덮지 않는다.** 자막은 플레이어 옆(모바일은 아래) 별도 패널에 둔다.
3. **유튜브 자막을 코드로 가져오지 않는다.** 유튜브 내부 자막 주소 호출, 스크래핑, 자동 수집 모두 금지. 자막 데이터는 사람이 준비한 정적 JSON만 쓴다. 자막 원문 출처는 ① 팀이 직접 작성 ② 크리에이터가 준 파일 ③ 퍼블릭 도메인 원고(VOA 사이트 공개 원고) 셋 중 하나. **예전 RDS에 저장했던 자막은 유튜브에서 가져온 것이라 다시 쓰지 않는다.**
4. **샘플 영상은 아래 셋 중 하나만** 쓴다.
   - 팀 소유 영상
   - 사용 허락을 받은 영상 (노션 컨택 리스트 "데모 영상 사용 허락"으로 확인)
   - **퍼블릭 도메인 영상: VOA Learning English 자체 제작물** (Let's Learn English, English in a Minute, Everyday Grammar 등). VOA 공식 안내([learningenglish.voanews.com/p/6861.html](https://learningenglish.voanews.com/p/6861.html))상 Learning English 텍스트·MP3·사진·영상은 퍼블릭 도메인이고 출처를 밝히면 교육·상업 목적 재게시 가능. **AP·Reuters·AFP 자료가 들어간 영상은 제외**(통신사 저작권).
   - 쓰지 않는 것: TED-Ed(유튜브 표준 라이선스, 별도 라이선스 필요), TED Talk(CC BY-NC-ND: 비상업·변경 금지라 번역·퀴즈·제휴 페이지와 충돌), 그 밖에 허락 없는 외부 영상.
5. **자막 텍스트를 서버에 저장하지 않는다.** (이번 범위에는 서버 자체가 없다.)
6. 유튜브 로고·채널 로고를 허락 없이 홍보용으로 쓰지 않는다.
7. 기존 확장 코드의 `chrome.*` API, `apiFetch`, `/api/videos/{videoId}/subtitles` 저장 로직을 **가져오지 않는다.**
8. **퍼블릭 도메인 영상은 출처를 표시한다.** 플레이어 아래에 `videos.json`의 `credit`(한·영)과 원문 링크(`sourceUrl`). 예: "영상·원고: VOA Learning English (퍼블릭 도메인)". VOA가 우리를 보증하는 것처럼 보이는 문구는 쓰지 않는다.

## 4. 기술 스택

| 구분 | 선택 | 비고 |
| --- | --- | --- |
| 빌드 | Vite 7 | 기존 프로젝트와 동일 |
| UI | React 19 + react-router-dom 7 | 기존과 동일 |
| 스타일 | CSS Modules + 기존 `styles/tokens.css`, `global.css`, `reset.css` | 브랜드 색 `--primitive-green-500: #01CF8A` 등 그대로 사용 |
| 영상 | YouTube IFrame Player API | `https://www.youtube.com/iframe_api` 동적 로드 |
| 데이터 | `src/data/*.json` 정적 파일 | 서버 없음 |
| 배포 | Vercel 또는 Netlify (정적) | SPA 라우팅 rewrite 설정 필요 |
| 언어 | JavaScript (JSX) | 기존과 맞춤. TS 전환은 하지 않음 |

외부 라이브러리는 최소로 한다. 새 의존성을 추가하면 **9장 결정 로그**에 이유를 남긴다.

## 4-1. 디자인 컨벤션

기존 CLIPZY 확장의 디자인 시스템(`styles/tokens.css`)을 그대로 따른다. 새 브랜드를 만들지 않는다.

| 항목 | 규칙 |
| --- | --- |
| 색 | 컴포넌트에서는 `--semantic-*` 변수만 쓴다. hex 값 직접 입력 금지. 주 색은 `--semantic-brand-*`(그린 #01CF8A 계열), 바탕은 크림 계열, 정답·오답은 `--semantic-state-*` |
| 글꼴 | Pretendard (`--primitive-font-sans`). 크기는 `--semantic-font-heading-*`, `--semantic-font-body-*` 단계만 쓴다 |
| 모서리 | 카드·버튼 `--semantic-radius-card`/`-button`(16px), 칩 `-chip`, 알약형 `-pill`, 히어로 `-hero` |
| 간격 | `--semantic-space-*`만 쓴다(4·8·12·16·20·24·32·48 단계) |
| 그림자 | 카드 `--semantic-shadow-card`, 모달 `--semantic-shadow-popover`. 그 외 새 그림자 금지 |
| 캐릭터 | 기존 개구리 이미지(`imgs/frog*.png`, `image_809.png`)를 히어로·결과 화면에 쓴다 |
| 문구 톤 | 해요체, 짧게. 기존 앱 문구와 맞춘다(예: "맞으면 O, 아니면 X예요.") |
| 반응형 | 모바일 우선. 기준 폭 375 / 768 / 1280px. 768px 미만은 1단 레이아웃 |
| 움직임 | 전환 150~250ms ease-out. `prefers-reduced-motion`이면 애니메이션 끔 |
| 접근성 | 글자 대비 4.5:1 이상, 모든 버튼 키보드로 조작 가능, 포커스 링 보이게, 이미지 `alt`, 아이콘 버튼 `aria-label` |

디자이너가 피그마로 화면을 주면 피그마가 우선이다. 피그마와 토큰이 다르면 10장 열린 질문에 남기고 토큰을 고치지 않는다.

## 4-2. 프론트엔드 컨벤션

| 항목 | 규칙 |
| --- | --- |
| 컴포넌트 | 함수형 + 훅만. 파일당 컴포넌트 1개, `export default` |
| 파일·폴더 | 컴포넌트는 `PascalCase/PascalCase.jsx` + `PascalCase.module.css` 한 폴더에. 훅은 `useCamelCase.js`, 데이터는 `kebab-case.json` |
| 스타일 | CSS Modules만. 클래스명 camelCase. `!important` 금지. 인라인 `style`은 실행 중 계산되는 값(진행률 등)에만 |
| 상태 | React `useState`/`useReducer`로 충분하다. 전역 상태 라이브러리(Redux, Zustand 등) 쓰지 않는다 |
| 데이터 | `src/data/*.json`을 정적 import. fetch로 외부 API 호출 없음 |
| 문구 | **화면에 보이는 글자를 JSX에 직접 쓰지 않는다.** 전부 `src/i18n/ko.json`·`en.json` 키로 넣고 `t('landing.hero.title')`로 꺼낸다. 두 파일의 키는 항상 같아야 한다 |
| 유튜브 | `window.YT` 접근은 `hooks/useYouTubePlayer.js` 한 곳에서만. 컴포넌트는 훅이 주는 `currentTime`, `seekTo`, `state`만 쓴다 |
| 라우팅 | `react-router-dom`. 경로는 5장 표에 있는 것만. 모든 화면 경로에 `:lang` 포함 |
| 코드 스타일 | 작은따옴표, 세미콜론, 2칸 들여쓰기(기존 코드와 동일). 변수·함수명은 영어, 주석은 한국어 가능 |
| 린트·빌드 | 커밋 전 `npm run lint` 에러 0, `npm run build` 성공 |
| 브랜치 | `main` 보호. 작업은 `feat/T4-player`처럼 작업 ID로 브랜치 → PR → 리뷰 후 squash merge |
| 커밋 | `T4: 자막 동기화 하이라이트` 형식(작업 ID + 한국어 요약) |
| 의존성 | 새 패키지는 꼭 필요할 때만. 추가하면 9장 결정 로그에 이유를 적는다 |
| 확인 | 작업 끝나면 8장 완료 기준을 직접 확인. UI 작업은 375px·1280px 스크린샷을 PR에 첨부 |

## 4-3. 권장 Claude Code 스킬

| 스킬 | 언제 | 설치 |
| --- | --- | --- |
| frontend-design (Anthropic 공식) | 화면 만들 때. 단, 4-1장 토큰 안에서만 | `/plugin marketplace add anthropics/claude-code` → `/plugin install frontend-design@claude-code-plugins` |
| webapp-testing (Anthropic 공식) | Playwright로 로컬 화면 확인·스크린샷·콘솔 에러 점검(T4~T7) | `/plugin marketplace add anthropics/skills` → `/plugin install example-skills@anthropic-agent-skills` |
| web-design-guidelines (Vercel) | 접근성·UX 점검(T6·T7, PR 전) | `npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines` |
| figma-design-to-code (Figma MCP) | 디자이너가 피그마 시안을 줬을 때 | Figma MCP 연결 |

frontend-design은 일부러 과감한 디자인을 시도하는 성향이 있다. 쓸 때는 "기존 tokens.css만 사용"을 프롬프트에 명시한다. 커뮤니티 스킬은 설치 전 SKILL.md와 스크립트를 읽어 본다.

## 5. 화면·동작 명세

### 라우트

| 경로 | 화면 |
| --- | --- |
| `/` | 브라우저 언어에 따라 `/ko` 또는 `/en`으로 이동 |
| `/:lang` | 서비스 소개 페이지 (F1), 하단 `#creators` |
| `/:lang/demo/:videoKey` | 이중 자막 플레이어 (F2) |
| `/:lang/demo/:videoKey/quiz` | 퀴즈 (F3) → 끝나면 결과 (F4) 같은 화면에서 전환 |

`lang`은 `ko` 또는 `en`. 그 외 값은 `/en`으로 보낸다.

`videoKey`는 `src/data/videos.json`의 `key`.

### F1 서비스 소개 페이지

레퍼런스: [heimdex.co](https://www.heimdex.co/) — 짧은 H1, CTA 2개(웹에서 체험하기/문의하기), 신뢰 배지, 제품 목업, 기능 카드, FAQ로 이어지는 깔끔한 소개 + 체험 구조. **구조만 참고하고 디자인은 4-1장 토큰을 따른다.**

섹션 순서(위→아래):
1. 헤더: 로고, 언어 전환, "체험하기"·"문의하기" 버튼
2. 히어로: 짧은 H1(동작+결과, 예: "좋아하는 영상으로, 영어가 들리게") + 2줄 부연 + CTA 2개(**웹에서 체험하기** / 문의하기) + 캐릭터
3. 신뢰 배지 3개: 로그인 없이 체험 / 무료 / 한·영 지원
4. 제품 미리보기: 플레이어+자막 패널 스크린샷 또는 짧은 GIF
5. 기능 카드 2~3개: 이중 자막, 영상 기반 퀴즈 (+ 결과·학습 기록)
6. 성과·증거 한 줄: 크롬 웹스토어 출시, 실사용자 수 등 (README 기준)
7. `#creators` 크리에이터 제휴: 혜택 3줄 + 제휴 문의 버튼 → **문구는 팀이 확정** (10장)
8. FAQ 4~5개: 무료인가요? 로그인이 필요한가요? 어떤 영상으로 공부하나요?(체험 영상 출처 VOA 명시) 크리에이터는 어떻게 참여하나요?
9. 푸터: 문의(`VITE_CONTACT_URL`), 팀 이름, 연도

### F2 이중 자막 플레이어
- 레이아웃: 데스크톱은 영상(좌, 16:9) + 자막 패널(우). 768px 이하에서는 영상 위, 자막 아래.
- 자막 패널: 문장 목록. 각 문장에 영어(굵게) + 한국어(작게).
- 동기화: 재생 중 250ms 간격으로 `player.getCurrentTime()`을 읽어 `start <= t < end`인 문장을 활성화. 활성 문장은 배경 강조 + 패널 안에서 자동 스크롤(사용자가 패널을 직접 스크롤 중이면 3초간 자동 스크롤 중지).
- 문장 클릭: `player.seekTo(start, true)` 후 재생.
- 표시 토글: 영어만 / 한국어만 / 둘 다 (기본: 둘 다).
- 하단 버튼: "퀴즈 풀기" → `/demo/:videoKey/quiz`. 영상이 끝나면(`ENDED` 상태) 버튼 강조.
- 정리: 언마운트 시 interval 해제, `player.destroy()`.

### F6 단어 수집 (체험용)
- 자막 영어 문장 속 `words` JSON의 `match` 표현에 밑줄. 긴 표현 우선·겹치지 않게·대소문자 무시(`src/utils/segmentWords.js`).
- 문장 줄: 왼쪽 ▶ 버튼(키보드용, "이 문장부터 재생") + 줄 클릭(마우스) = 그 시점 재생. 밑줄 표현은 별도 버튼(줄 클릭과 분리).
- 표현을 누르면 그 줄 아래에 뜻 카드: 표제어, 품사, 뜻(한국어판 `meaning.ko`, 영어판 `meaning.en` + `meaning.ko`), "단어장에 담기 / 담았어요 ✓", 닫기.
- 패널 위 탭: "자막" | "내 단어장 (n)". 단어장: 담은 순서, 표제어·뜻·처음 나온 문장, "장면 보기"(그 문장 시점 재생), "빼기". 비었으면 안내 문구.
- 저장: 같은 브라우저 탭 동안만 유지(`sessionStorage`, 영상별 키). 탭을 닫으면 사라짐. 서버 저장 없음.
- 한국어만 보기 모드에서는 영어 문장이 없으므로 밑줄도 없음(단어장 탭은 그대로).

### F3 퀴즈
- 문제는 `quizzes`에서 순서대로. 상단 진행 바(n/전체).
- OX: 영어 문장 + 한국어 해석이 맞는지 판단 → O / X 버튼.
- 빈칸: 영상 속 문장에서 한 단어를 ___ 로 가리고 보기 3~4개 중 선택.
- 선택 → "확인" → 정답·오답 표시 + `explanation` + 원문 문장(가능하면 "이 장면 다시 보기"로 해당 시점 링크) → "다음".
- 기존 `frontend/src/pages/QuizPage/QuizPage.jsx`(2,310줄)의 OX·빈칸 **UI와 CSS만** 참고·복사한다. 서버 호출, 세션, 메시지 리스너, 매칭 퀴즈 로직은 가져오지 않는다. 떼어내기 어려우면 새로 짠다.

### F4 결과
- 맞힌 개수 / 전체, 캐릭터 이미지(기존 `imgs/frog*.png`, `image_809.png`), 격려 문구.
- 버튼: 다시 풀기 / 다른 영상 보기(영상이 2개 이상일 때) / 문의하기.

### 상태 저장
- 퀴즈 진행은 저장하지 않는다. 새로고침하면 처음부터. (localStorage 안 씀)
- 예외: F6 모은 단어만 `sessionStorage`(브라우저 탭 동안).

## 5-1. 다국어(한·영) 명세

해외 크리에이터(영어권 유튜버)도 컨택 대상이므로 **영어 버전은 필수**다.

**핵심 원칙: 화면 언어(UI)와 학습 콘텐츠를 구분한다.**
CLIPZY는 한국인이 영어를 배우는 서비스다. 그래서 영어 버전에서도 영상 자막은 그대로 **영어 + 한국어 이중 자막**이다(이게 제품이다). 대신 영어 버전에서는 "이 서비스는 한국인 학습자가 당신의 영상으로 영어를 배우게 해준다"는 설명을 붙이고, 퀴즈 지시문·해설은 영어로 보여 크리에이터가 내용을 이해할 수 있게 한다.

| 요소 | 한국어 버전 (`/ko`) | 영어 버전 (`/en`) |
| --- | --- | --- |
| 메뉴·버튼·소개 문구 | 한국어 | 영어 |
| 히어로 메시지 | 학습자 대상: "좋아하는 영상으로 영어 공부" | 크리에이터·해외 방문자 대상: "Turn your videos into English lessons for Korean learners" 성격 |
| 이중 자막 | 영어 + 한국어 | 영어 + 한국어 (같음). 패널 위에 "Korean translation for Korean learners" 안내 한 줄 |
| 자막 표시 토글 | 영어만 / 한국어만 / 둘 다 | 같음 (라벨만 영어) |
| 퀴즈 지시문·버튼 | 한국어 | 영어 |
| OX 문항 | "영어 문장 + 한국어 해석이 맞나요?" | "영어 문장 + 영어 뜻풀이가 맞나요?" (`statement.en` 사용) |
| 빈칸 문항 | 영어 문장 (같음) | 영어 문장 (같음) |
| 해설 | `explanation.ko` | `explanation.en` |
| `#creators` 섹션 | 한국어 | 영어 (해외 크리에이터용 핵심) |
| 문의 | 한국어 폼 | 영어 폼 또는 같은 폼에 영어 안내 |

**동작 규칙**
- 주소: `/ko/...`, `/en/...`. `/`로 들어오면 브라우저 언어(`navigator.language`)가 `ko`로 시작하면 `/ko`, 아니면 `/en`으로 보낸다.
- 헤더에 `한국어 | English` 전환 버튼. 전환 시 같은 화면의 다른 언어 주소로 이동하고 진행 상태(퀴즈 몇 번째인지)는 초기화해도 된다.
- 컨택 메일 링크: 국내 크리에이터 `/ko#creators`, 해외 크리에이터 `/en#creators`.
- `<html lang>`과 문서 `<title>`, 메타 설명도 언어에 맞게 바꾼다.
- 라이브러리 없이 작은 `useT()` 훅으로 구현한다(키 → 문구 사전). 키가 없으면 개발 중 콘솔 경고 + 한국어로 대체.
- 영어 문구는 AI 초안 → **팀이 검수**. 가능하면 영어권 지인 1명에게 소개·`#creators` 문구만 확인받는다.

## 6. 데이터 형식

`src/data/videos.json`
```json
[
  {
    "key": "sample-1",
    "youtubeId": "XXXXXXXXXXX",
    "title": { "ko": "영상 제목", "en": "Video title" },
    "channel": "채널명",
    "permission": "팀 소유 | 사용 허락(날짜, 담당자) | 퍼블릭 도메인",
    "credit": { "ko": "영상·원고: VOA Learning English (퍼블릭 도메인)", "en": "Video and transcript: VOA Learning English (public domain)" },
    "sourceUrl": "https://learningenglish.voanews.com/a/...",
    "subtitles": "sample-1.subtitles.json",
    "quizzes": "sample-1.quizzes.json"
  }
]
```

`src/data/sample-1.subtitles.json` — 시간은 초 단위(소수 허용), 겹치지 않게, 시간순.
```json
[
  { "id": 1, "start": 0.0, "end": 3.2, "en": "Hey guys, welcome back to my channel.", "ko": "여러분 안녕하세요, 제 채널에 다시 오신 걸 환영해요." },
  { "id": 2, "start": 3.2, "end": 6.8, "en": "Today we're going to talk about coffee.", "ko": "오늘은 커피에 대해 이야기해 볼게요." }
]
```

`src/data/sample-1.quizzes.json`
```json
[
  {
    "id": "q1",
    "type": "OX",
    "sentenceId": 2,
    "question": "Today we're going to talk about coffee.",
    "statement": {
      "ko": "오늘은 차에 대해 이야기해 볼게요.",
      "en": "Today's topic is tea."
    },
    "answer": "X",
    "explanation": {
      "ko": "coffee는 '커피'예요.",
      "en": "The speaker says coffee, not tea."
    }
  },
  {
    "id": "q2",
    "type": "BLANK",
    "sentenceId": 1,
    "question": "Hey guys, ___ back to my channel.",
    "options": ["welcome", "welcomes", "welcoming"],
    "answer": "welcome",
    "explanation": {
      "ko": "welcome back to ~ : ~에 다시 온 걸 환영해요",
      "en": "\"Welcome back to ~\" greets returning viewers."
    }
  }
]
```

`src/i18n/ko.json`, `src/i18n/en.json` — 화면 문구. 두 파일의 키 구조가 같아야 한다.
```json
{ "landing": { "hero": { "title": "좋아하는 영상으로 영어 공부", "cta": "지금 써보기" } }, "player": { "toQuiz": "퀴즈 풀기" } }
```

`credit`·`sourceUrl`은 퍼블릭 도메인 영상일 때 필수(`check-data.js`가 검사), 나머지는 선택.

`src/data/<key>.words.json` (선택, `videos.json`의 `"words"`에 파일 이름) — F6 단어 수집용 핵심 표현
```json
[
  {
    "id": "w3",
    "word": "the bottom line",
    "match": ["bottom line"],
    "pos": { "ko": "관용 표현", "en": "idiom" },
    "meaning": { "ko": "가장 중요한 점, 핵심 / 최종 결과", "en": "the most important point; also the final result" }
  }
]
```
`match`는 자막 영어 문장에 실제로 있는 문자열(단어 경계, 대소문자 무시). 한 영상 10~15개. `check-data.js`가 `match`가 자막에 있는지 검사.

**자막 준비 방법**
- 팀 소유 영상: 유튜브 스튜디오에서 자막 파일(SRT·VTT)을 내려받거나 직접 작성.
- 허락받은 영상: 크리에이터에게 파일을 받는다.
- VOA 영상:
  1. learningenglish.voanews.com에서 영상 글을 고른다. 같은 영상이 VOA Learning English 유튜브 채널에 있어야 한다(임베드용 ID).
  2. 원고: 글 페이지의 공개 원고(Transcript)를 복사해 문장 단위로 나눈다. 사이트에 원고가 없는 시리즈(English in a Minute 등)는 **VOA가 직접 쓴 공식 유튜브 영상 설명란 대본**을 사람이 복사해도 된다(VOA 저작물, 퍼블릭 도메인). **유튜브 자막(캡션) 데이터는 쓰지 않는다.** 원고·출처는 `docs/transcripts/<key>.md`에 남긴다.
  3. 타이밍: 영상을 보며 직접 SRT를 찍거나, VOA 사이트의 공식 MP3로 자동 정렬 도구(예: aeneas, whisper 계열)를 로컬에서 돌린다. 원고 문장은 바꾸지 않는다.
  4. 영상과 원고가 다른 부분(인트로·광고 멘트 등)은 영상 기준으로 맞춘다.
- 공통: `scripts/srt-to-json.js`로 변환, 한국어 번역은 AI 초안 → 사람 검수.

## 7. 폴더 구조 (목표)

```
clipzy-demo/
├─ CLAUDE.md              # 에이전트용 작업 규칙 (이 문서 요약)
├─ docs/SPEC.md           # 이 문서
├─ public/
├─ scripts/              # srt-to-json.js, check-data.js, check-i18n.js
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx             # 라우터
│  ├─ styles/             # tokens.css, global.css, reset.css (기존에서 복사)
│  ├─ imgs/               # 필요한 캐릭터 이미지만 (기존에서 복사)
│  ├─ data/               # videos.json, *.subtitles.json, *.quizzes.json
│  ├─ i18n/               # ko.json, en.json, useT.js, LanguageProvider.jsx
│  ├─ hooks/useYouTubePlayer.js
│  ├─ components/         # SubtitlePanel, QuizOX, QuizBlank, ProgressBar ...
│  └─ pages/              # LandingPage, PlayerPage, QuizPage
├─ .env.example           # VITE_CONTACT_URL
└─ vercel.json 또는 netlify.toml
```

기존 코드 위치(복사 원본): `presentk0/CLIP` 레포의 `frontend/src/styles/`, `frontend/src/imgs/`, `frontend/src/pages/QuizPage/`, `frontend/src/pages/SettlementPage/`.

## 8. 작업 목록 · 완료 기준

예상은 1명 기준 작업일, 합계 약 9일. 2명이면 T4 ‖ (T3, T5)를 병렬로, 약 6일. **T8(다국어) 구조는 T2 세팅 때 먼저 깔고**, 각 화면을 만들 때부터 문구를 키로 넣는다(나중에 바꾸면 두 배로 든다).

| ID | 작업 | 완료 기준 | 예상 | 상태 |
| --- | --- | --- | --- | --- |
| T1 | 준비: 샘플 영상 선정, 자막·번역 JSON, 퀴즈 5~10문제(해설·OX 문장 한·영), SRT→JSON 스크립트 | `src/data`에 3개 JSON이 있고 스키마(6장)대로 검증됨 (`node scripts/check-data.js --strict` 통과) | 1 | 완료 (VOA The Bottom Line, 2026-12-13. 한국어·해설 검수는 T8에서) |
| T2 | 프로젝트 세팅 | `npm run dev`로 `/ko`·`/en` 빈 라우트 동작, `useT()` 훅과 빈 ko/en 사전 준비, 기존 토큰 CSS 적용, `npm run build` 성공 | 0.5 | 완료 |
| T3 | 서비스 소개 페이지 | F1 섹션 9개 `/ko`·`/en` 모두 표시, 체험 버튼으로 플레이어 이동, `#creators` 앵커 이동, 문의 링크 동작 | 1.5 | 완료 (#creators 혜택 문구·문의 URL은 팀 확정 대기) |
| T4 | 이중 자막 플레이어 | F2 동작 전부 확인: 하이라이트 오차 0.5초 이내, 문장 클릭 이동, 토글 3종, 모바일 레이아웃 | 2 | 완료 (임시 데이터·유튜브 API 스텁으로 확인. 실제 영상은 T1 후 재확인) |
| T5 | 퀴즈 + 결과 | OX·빈칸 채점, 피드백, 진행 바, 결과 화면, 다시 풀기 | 1.5 | 완료 (임시 퀴즈 6문제로 확인. 실제 퀴즈는 T1) |
| T6 | 반응형·배포 | 375px·768px·1280px에서 깨짐 없음, 배포 URL 동작, 새로고침 시 404 없음 | 0.5 | 완료 (https://clipzy-demo.vercel.app, 2026-12-13 배포 확인) |
| T8 | 한·영 다국어 | `/ko`·`/en` 모든 화면에 하드코딩 문구 0, 두 언어 키 일치(스크립트 검사), 전환 버튼·언어 자동 이동·`<html lang>` 동작, 영어 문구 팀 검수 완료 | 1.5 | 진행 중 (영어 검수 반영 시작) |
| T9 | 단어 수집(체험용) | F6 동작: 밑줄 표현 → 뜻 카드·담기, "내 단어장(n)" 탭·빼기·장면 보기, 탭 동안 유지, 한·영, 키보드 조작 | 1 | 진행 중 |
| T7 | 점검 | 크롬·사파리·iOS 사파리·안드로이드 크롬에서 **한·영 각각** 1장 성공 기준 통과, 콘솔 에러 0 | 0.5 | 대기 |

상태 값: 대기 / 진행 중 / 완료 / 막힘(이유 적기)

## 9. 결정 로그

| 날짜 | 결정 | 이유 |
| --- | --- | --- |
| 2026-12-09 | 데모 범위를 이중 자막 + 기본 퀴즈로 축소 | 유튜버가 서비스 성격만 이해하면 충분 |
| 2026-12-11 | 서버 없이 정적 사이트로 | 데모 범위에 저장·로그인 없음. 기존 ECS·RDS는 중단 상태 |
| 2026-12-11 | 기존 CLIP 레포가 아닌 새 레포 | 확장·서버 코드와 분리, 배포 단순화 |
| 2026-12-11 | 크리에이터 전용이 아닌 서비스 소개 + 체험 페이지로, 크리에이터 내용은 `#creators` 섹션 | 페이지 하나로 일반 방문자와 크리에이터 모두에게 쓴다 |
| 2026-12-11 | 한·영 두 언어 필수, 주소로 언어 구분(`/ko`, `/en`), 라이브러리 없이 `useT()` | 해외 크리에이터 컨택. 문구 수가 적어 i18n 라이브러리 불필요 |
| 2026-12-11 | 소개 페이지 구조는 heimdex.co 참고(히어로 CTA 2개, 신뢰 배지, 미리보기, FAQ), 섹션 9개로 확장 | 깔끔한 소개 + 바로 체험 흐름. T3 1일 → 1.5일 |
| 2026-12-11 | Jira EDSD에 에픽 + 작업별 이슈로 관리, 담당 김현재 | 작업 추적 |
| 2026-12-11 | ~~배포 설정은 `vercel.json`과 `public/_redirects`(Netlify) 둘 다 둠~~ → 12-12 Vercel 확정 후 `_redirects` 삭제 | 배포처 미정. 둘 다 SPA 새로고침 404 방지 |
| 2026-12-11 | `videos.json`의 임시 영상은 팀 데모 영상(Zj8KIFEDGQQ) | T1에서 실제 샘플로 교체 |
| 2026-12-11 | 디자인·프론트 컨벤션 확정(4-1, 4-2장), 기존 tokens.css 그대로 사용 | 사람·에이전트 누가 작업해도 같은 결과 |
| 2026-12-12 | `reset.css`의 `min-width: 402px` → `320px` | 확장 사이드패널 폭이 남아 있어 375px 화면 오른쪽이 잘림(`overflow-x: hidden`) |
| 2026-12-12 | 브랜드 그린 버튼 글자색을 `--semantic-text-on-brand`(흰색) → `--semantic-text-ink` | 흰 글자 대비 2.0:1로 4-1장 기준(4.5:1) 미달. ink는 10.1:1. 새 색 추가 없음. 디자이너가 다르게 정하면 10장에 질문 |
| 2026-12-12 | `--semantic-state-correct-ink`는 흰색이라 밝은 배경 위 체크·아이콘에 안 씀. 장식 체크는 `--semantic-brand-primary-press` | 배경 위에서 안 보임 |
| 2026-12-12 | 소개 페이지 제품 미리보기는 정적 목업(`src/data/preview-lines.json`), 유튜브 영상 없음 | T4 전이라 실제 화면 없음. T4 후 스크린샷·GIF로 교체 가능 |
| 2026-12-12 | `VITE_CONTACT_URL`이 비어 있으면 문의 버튼은 `/:lang#creators`로 이동 | 문의 창구 미정(10장) |
| 2026-12-12 | 성과 한 줄은 CLIP README 기준: 웹스토어 출시, 실사용자 48명 | 근거 있는 숫자만 |
| 2026-12-12 | 배포처 Vercel 확정. `vercel.json`에 framework·빌드 명령·출력 폴더 명시. `public/_redirects`(Netlify)는 삭제 | 팀 결정. 설정이 코드에 있어 누가 연결해도 같음 |
| 2026-12-12 | `npm run check`에 데이터 검사(`check-data.js`) 추가. 자막·퀴즈 파일 없으면 기본은 경고, `--strict`면 실패 | T1 전에도 check가 통과해야 다른 작업 가능 |
| 2026-12-12 | T1 전에 개발용 임시 자막·퀴즈(`sample-1`)를 넣고 `videos.json`에 `"draft": true` 표시. `--strict` 검사는 draft면 실패 | 영상 기다리지 않고 T4·T5 개발. 실제 데이터와 섞이지 않게 |
| 2026-12-12 | 플레이어는 `youtube-nocookie.com` 호스트, `cc_load_policy: 0`(유튜브 자체 자막 끔), `?t=초`로 시작 위치 | 개인정보 쿠키 최소화, 자막은 옆 패널만. 퀴즈 "이 장면 다시 보기"에 사용 |
| 2026-12-12 | 영상·자막 좌우 배치는 1024px 이상. 그 미만은 영상 위·자막 아래 | 768px에서 좌우로 나누면 자막 패널이 너무 좁음(5장 "768px 이하 세로"보다 넓게 적용) |
| 2026-12-12 | 데이터 로딩은 `src/data/videoData.js`의 `getVideoData(key)` (`import.meta.glob` 정적 import) | 영상이 늘어도 페이지 코드 수정 없음 |
| 2026-12-12 | 퀴즈 흐름은 기존 QuizPage 구조(문제 카드 → O/X 큰 버튼 → 정답 확인 → 계속하기)를 따르되 코드는 새로 작성. "건너뛰기"는 뺌 | 기존 파일은 서버·세션 로직과 얽혀 있음. 데모는 짧아서 건너뛰기 불필요 |
| 2026-12-12 | 정답·오답은 색 + ✓/✗ 기호 + 글자로 표시. 확인하면 "다음" 버튼, 다음 문제면 문제 제목, 결과면 점수로 포커스 이동 | 색만으로 구분 금지(접근성), 키보드·스크린리더 흐름 |
| 2026-12-12 | 결과 캐릭터: 절반 이상 맞히면 선물 개구리(`image_809.png`), 아니면 책 개구리(`frog.png`). 버튼에 "영상 다시 보기" 추가 | 결과에 맞는 반응, 틀린 문장 다시 듣기 유도 |
| 2026-12-12 | 캐릭터 이미지에 `image-rendering: pixelated` | 원본이 38~60px 픽셀 아트라 확대 시 흐려짐 |
| 2026-12-12 | **체험 영상 출처를 VOA Learning English(퍼블릭 도메인)로 확대**. 3장 4·8번 수정, `credit`·`sourceUrl` 추가 | 팀 소유 영상(Zj8KIFEDGQQ)은 확장 사용법 데모라 영어 대사가 거의 없음. 외부 영상 중 번역·퀴즈까지 합법적으로 가능한 건 퍼블릭 도메인뿐 |
| 2026-12-12 | TED-Ed·TED Talk, 예전 RDS 자막은 쓰지 않음 | TED-Ed는 CC 아님(별도 라이선스). TED Talk은 NC·ND. RDS 자막은 유튜브에서 가져온 것. 사이트 문구("허락·공개 라이선스 영상만")와도 충돌 |
| 2026-12-12 | 소개 페이지 문구 수정: FAQ q3에 VOA 체험 영상 명시, 크리에이터 혜택 2번은 "제휴하면"으로 | 체험 영상(VOA)과 크리에이터 제휴 설명이 서로 오해되지 않게 |
| 2026-12-12 | `/` 리다이렉트가 쿼리·해시 유지(`RootRedirect`). `/#creators` → `/en#creators` | 컨택 메일 링크(`/#creators`)에서 해시가 빠지던 버그 (PR #1 리뷰) |
| 2026-12-12 | 성과 한 줄에서 사용자 수 숫자 뺌 | 자료마다 48명·61명 등 다름(집계 기간·기준 차이). 팀이 숫자·기준 확정하면 다시 넣기 (10장) |
| 2026-12-12 | FAQ q3 "공개 라이선스 영상" → "퍼블릭 도메인 영상" | CC 영상(TED Talk 등)까지 포함하는 걸로 읽히지 않게 (PR #6 리뷰) |
| 2026-12-13 | 배포 주소 `https://clipzy-demo.vercel.app` (Vercel Hobby, public 레포). 커스텀 도메인은 미정 | Hobby는 비상업용. 유료화·정식 출시 전 Pro 검토 |
| 2026-12-13 | 없는 경로(`/en/xyz`)는 `/:lang`으로 이동(`Navigate to=".."`). 백그라운드 탭에서는 `#creators` 스크롤을 즉시 이동 | 배포 확인 중 없는 경로가 빈 화면, 숨은 탭에서 부드러운 스크롤이 멈추는 것 발견 |
| 2026-12-13 | **범위 확대: F6 단어 수집(체험용) 추가.** 제외 목록에서 "단어 수집·단어장" 삭제, 대신 사전 API·별도 단어장 페이지·서버 저장은 계속 제외 | 크리에이터에게 "보면서 단어 모으기"도 하는 서비스임을 보여주기(팀장 결정). 퀴즈는 그대로 |
| 2026-12-13 | 누를 수 있는 건 핵심 표현 13개만(모든 단어 X), 뜻은 사람이 쓴 JSON | 사전 API 없이 정확한 뜻, 데모 분량에 맞음 |
| 2026-12-13 | 모은 단어만 `sessionStorage`에 저장(탭 동안) | 퀴즈 갔다 와도 단어장이 남아야 체험이 이어짐. 서버·localStorage는 안 씀 |
| 2026-12-13 | 자막 줄을 `<button>`에서 `<div>`(마우스 클릭) + ▶ 버튼(키보드)으로 바꿈 | 줄 안에 단어 버튼을 넣으면 버튼 안 버튼이 돼 접근성 위반 |
| 2026-12-12 | 체험 영상: VOA English in a Minute "The Bottom Line"(2025-01-06, 1분). 개발용 `sample-1` 삭제 | 원고가 영상 전체를 덮음(Let's Learn English는 사이트 원고가 대화 부분뿐), 1분이라 데모 길이에 맞음, 스튜디오 제작이라 통신사 화면 없음 |
| 2026-12-12 | VOA 원고 출처에 "VOA가 쓴 공식 유튜브 설명란 대본(사람이 복사)" 추가 | English in a Minute은 사이트 페이지에 원고가 없음. 설명란은 VOA 저작물이고 캡션 데이터가 아님 |

## 10. 열린 질문 (팀 확정 필요)

- [ ] 레포 이름 (예: `team-clipzy/clipzy-demo`) — 사람이 생성 후 에이전트에 연결
- [ ] 성과 한 줄에 넣을 사용자 수와 기준(예: 웹스토어 설치 수, 기간 내 실사용자) — 자료마다 48·61명으로 다름
- [x] 샘플 영상: VOA English in a Minute "The Bottom Line" (2026-12-12), 유튜브 ID `K9sRWHidjDk`(2026-12-13). 타이밍·번역 검수 남음
- [ ] 크리에이터 혜택 문구 3줄 — 초안 들어가 있음(`landing.creators.benefit1~3`), 팀 확정 필요
- [ ] 문의 창구: 구글폼 / 메일
- [x] 배포처: Vercel (2026-12-12). 도메인 여부는 미정
- [ ] 영어 문구 검수자 (팀 내 또는 영어권 지인)
- [ ] 영어 버전 문의 창구 (영문 폼 별도 / 같은 폼)

## 11. 진행 상황 기록

작업할 때마다 맨 위에 한 줄 추가한다. 형식: `날짜 · 작업 ID · 누가(사람/에이전트) · 한 일 · 다음 할 일`

- 2026-12-13 · T9 · Claude · 단어 수집(F6): 핵심 표현 13개 데이터·검사, 밑줄 → 뜻 카드·담기, 내 단어장 탭, sessionStorage, 소개 페이지 기능 카드 · 다음: 뜻·품사 한국어 검수(T8), 기기 점검(T7)

- 2026-12-13 · T1 · 김현재·Claude · 자막 12문장 타이밍(사람 측정 14구간 → 영상 화면 문구와 대조해 12문장으로 합침), `draft` 삭제, `--strict` 통과 · 다음: 배포 사이트에서 하이라이트 확인, 한국어·해설 검수(T8), 기기 점검(T7)

- 2026-12-13 · T1 · Claude · 유튜브 ID `K9sRWHidjDk` 넣음(VOA 공식 채널, 60초, 임베드 허용, 설명란 대본과 자막 문장 일치 확인) · 다음(사람): 타이밍·번역 검수 → `draft` 삭제

- 2026-12-13 · T6 · Claude · 배포 사이트 확인: `/ko`·`/en`·깊은 주소 새로고침 404 없음, `/` 언어 이동·`#creators` 유지, 375/768/1280 넘침 없음, 영어판 학습자 안내·퀴즈 지시문. 없는 경로 빈 화면 수정 · 다음: 유튜브 ID·타이밍(T1), 영어 검수(T8), 기기 점검(T7)

- 2026-12-13 · T8 · Claude · 영어 검수 반영: 제휴 버튼 "Partner with us" → "Please partner with us", FAQ q4 인용도 맞춤 · 다음: 나머지 영어 문구 검수

- 2026-12-12 · T1 · Claude · 체험 영상 "The Bottom Line" 확정, 원고 12문장·한국어 초안·퀴즈 6개(OX 3·빈칸 3)·출처(`docs/transcripts/bottom-line.md`), 임시 `sample-1` 삭제 · 다음(사람): 유튜브 ID, 타이밍, 번역 검수 → `draft` 삭제

- 2026-12-12 · 리뷰 반영 · Claude · `/` 해시 유지, 성과 문구 숫자 제거, FAQ q3 "퍼블릭 도메인", SPEC VOA 근거 링크·AFP, `public/_redirects` 삭제 · 다음: PR #1~#6 순서대로 머지, VOA 영상 선정

- 2026-12-12 · T1 · Claude · 영상 출처 정책 변경(VOA 퍼블릭 도메인 허용, TED·RDS 자막 금지), `credit`·`sourceUrl` 필드와 검사, 플레이어 출처 표시, FAQ·크리에이터 문구 수정 · 다음: VOA 영상 1개 선정 → 원고·타이밍 → 변환 → 퀴즈

- 2026-12-12 · T5 · Claude · 퀴즈(OX: 한국어판 `statement.ko`·영어판 `statement.en`, 빈칸: 보기 선택), 정답 확인·피드백(해설·원문·이 장면 다시 보기 `?t=`), 진행 바, 결과(점수별 문구·캐릭터, 다시 풀기·영상 다시 보기·문의), 포커스 이동 · 다음: 영상·자막 받으면 T1 마무리 → 실제 데이터로 T4·T5 재확인, T8 영어 검수, Vercel 연결 후 T6

- 2026-12-12 · T4 · Claude · `useYouTubePlayer`(IFrame API, 250ms 시간 읽기, seekTo, 정리), `SubtitlePanel`(활성 문장 강조·패널 안 자동 스크롤·직접 스크롤 시 3초 멈춤·클릭 이동), 표시 토글 3종, 영어판 학습자 안내, 영상 끝나면 퀴즈 버튼 강조, 개발용 임시 데이터(draft) · 다음: T5

- 2026-12-12 · T1·T6 · Claude · `srt-to-json.js`(SRT·VTT, 한국어 시간 매칭, 롤링 자막·겹침 정리), `check-data.js`(6장 스키마 검사), `vercel.json` 명시, README에 데이터·배포 방법 · 다음: 사람이 Vercel Import → T6 확인. 영상·자막 받으면 변환 → 퀴즈 작성 → T4

- 2026-12-12 · T3 · Claude · 소개 페이지 9섹션(헤더 CTA·히어로·배지·미리보기 목업·기능 카드·성과·#creators·FAQ·푸터) 한·영, `#creators` 앵커 스크롤, 문의 링크(`ContactLink`), reset 402px 폭 수정, 버튼 대비 수정, 375/768/1280 스크린샷 · 다음: T6 배포 설정 확인, 영상 받으면 T1→T4

- 2026-12-11 · - · Claude · 소개 페이지 레퍼런스(heimdex.co) 반영, Jira 이슈 초안 작성
- 2026-12-11 · T2 · Claude · Vite+React 세팅, 폴더 구조, 토큰 CSS·캐릭터 이미지 복사, `/ko`·`/en` 라우트(그 외 → `/en`, `/` → 브라우저 언어), `useT()`·`pick()`, 헤더 언어 전환, `npm run check`(i18n 키 검사+lint+build), Vercel·Netlify SPA 설정. 페이지 3개는 뼈대만 · 다음: T1(샘플 영상·자막·퀴즈 데이터) → T3·T4·T5
- 2026-12-11 · - · Claude · 한·영 다국어 요구 반영(F5, 5-1장, T8)
- 2026-12-11 · - · Claude · 대상 변경(서비스 소개+체험), 디자인·프론트 컨벤션 추가
- 2026-12-11 · - · Claude · 스펙 작성 · 레포 생성과 샘플 영상 확정 후 T1·T2 시작
