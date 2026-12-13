import { useEffect, useMemo, useReducer, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import { getVideoData, videos } from '../../data/videoData.js';
import ProgressBar from '../../components/ProgressBar/ProgressBar.jsx';
import QuizOX from '../../components/QuizOX/QuizOX.jsx';
import QuizBlank from '../../components/QuizBlank/QuizBlank.jsx';
import QuizFeedback from '../../components/QuizFeedback/QuizFeedback.jsx';
import QuizResult from '../../components/QuizResult/QuizResult.jsx';
import styles from './QuizPage.module.css';

const INITIAL = { index: 0, selected: null, checked: false, score: 0, finished: false };

function reducer(state, action) {
  switch (action.type) {
    case 'select':
      return state.checked ? state : { ...state, selected: action.value };
    case 'check':
      if (state.selected == null || state.checked) return state;
      return { ...state, checked: true, score: state.score + (action.correct ? 1 : 0) };
    case 'next':
      if (state.index + 1 >= action.total) return { ...state, finished: true };
      return { ...state, index: state.index + 1, selected: null, checked: false };
    case 'reset':
      return INITIAL;
    default:
      return state;
  }
}

// F3 퀴즈 → F4 결과 (같은 화면에서 전환, 저장 없음)
export default function QuizPage() {
  const { t, lang } = useT();
  const { videoKey } = useParams();
  const data = useMemo(() => getVideoData(videoKey), [videoKey]);
  const [state, dispatch] = useReducer(reducer, INITIAL);
  const questionRef = useRef(null);
  const nextRef = useRef(null);

  // 다음 문제로 넘어가면 문제로 포커스
  useEffect(() => {
    if (state.index > 0 && !state.checked) questionRef.current?.focus();
  }, [state.index, state.checked]);

  // 확인하면 "다음" 버튼으로 포커스
  useEffect(() => {
    if (state.checked) nextRef.current?.focus();
  }, [state.checked]);

  if (!data || data.quizzes.length === 0) {
    return (
      <section className={styles.empty}>
        <p>{t('common.notFound')}</p>
        <Link to={`/${lang}`} className={styles.backLink}>{t('common.backHome')}</Link>
      </section>
    );
  }

  const { video, subtitles, quizzes } = data;
  const total = quizzes.length;
  const playerPath = `/${lang}/demo/${video.key}`;
  const other = videos.find((v) => v.key !== video.key);
  const otherVideoPath = other ? `/${lang}/demo/${other.key}` : null;

  if (state.finished) {
    return (
      <QuizResult
        score={state.score}
        total={total}
        onRetry={() => dispatch({ type: 'reset' })}
        playerPath={playerPath}
        otherVideoPath={otherVideoPath}
      />
    );
  }

  const quiz = quizzes[state.index];
  const sentence = subtitles.find((s) => s.id === quiz.sentenceId);
  const correct = state.selected === quiz.answer;
  const isLast = state.index + 1 === total;
  const QuizBody = quiz.type === 'OX' ? QuizOX : QuizBlank;

  return (
    <section className={styles.page} aria-labelledby="quiz-title">
      <div className={styles.top}>
        <Link to={playerPath} className={styles.backLink}>← {t('quiz.backToVideo')}</Link>
        <ProgressBar current={state.index + (state.checked ? 1 : 0)} total={total} />
      </div>

      <h1 id="quiz-title" ref={questionRef} tabIndex={-1} className={styles.badge}>
        Q{state.index + 1}. {t(quiz.type === 'OX' ? 'quiz.ox.title' : 'quiz.blank.title')}
      </h1>

      <QuizBody
        key={quiz.id}
        quiz={quiz}
        selected={state.selected}
        checked={state.checked}
        onSelect={(value) => dispatch({ type: 'select', value })}
      />

      {state.checked && (
        <QuizFeedback
          correct={correct}
          quiz={quiz}
          sentence={sentence}
          scenePath={sentence ? `${playerPath}?t=${Math.floor(sentence.start)}` : playerPath}
        />
      )}

      <div className={styles.bottom}>
        {state.checked ? (
          <button
            ref={nextRef}
            type="button"
            className={styles.primary}
            onClick={() => dispatch({ type: 'next', total })}
          >
            {isLast ? t('quiz.seeResult') : t('quiz.next')}
          </button>
        ) : (
          <button
            type="button"
            className={styles.primary}
            disabled={state.selected == null}
            onClick={() => dispatch({ type: 'check', correct })}
          >
            {t('quiz.check')}
          </button>
        )}
      </div>
    </section>
  );
}
