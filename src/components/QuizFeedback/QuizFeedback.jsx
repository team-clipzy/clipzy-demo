import { Link } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import styles from './QuizFeedback.module.css';

// 확인 후 정답·오답, 해설, 원문 문장, "이 장면 다시 보기"
export default function QuizFeedback({ correct, quiz, sentence, scenePath }) {
  const { t, pick } = useT();

  return (
    <div className={correct ? styles.correct : styles.wrong} role="status">
      <p className={styles.verdict}>
        <span aria-hidden="true">{correct ? '✓ ' : '✗ '}</span>
        {correct ? t('quiz.feedback.correct') : t('quiz.feedback.wrong')}
        {!correct && (
          <span className={styles.answer}>
            {' '}{t('quiz.feedback.answerIs')} <strong lang="en">{quiz.answer}</strong>
          </span>
        )}
      </p>
      <p className={styles.explanation}>{pick(quiz.explanation)}</p>
      {sentence && (
        <div className={styles.source}>
          <p className={styles.sourceEn} lang="en">{sentence.en}</p>
          <p className={styles.sourceKo} lang="ko">{sentence.ko}</p>
          <Link to={scenePath} className={styles.scene}>
            ▶ {t('quiz.feedback.rewatch')}
          </Link>
        </div>
      )}
    </div>
  );
}
