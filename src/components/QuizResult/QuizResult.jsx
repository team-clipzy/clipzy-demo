import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import ContactLink from '../ContactLink/ContactLink.jsx';
import frogGift from '../../imgs/image_809.png';
import frogStudy from '../../imgs/frog.png';
import styles from './QuizResult.module.css';

function tier(score, total) {
  if (score === total) return 'perfect';
  if (score * 2 >= total) return 'good';
  return 'retry';
}

// F4 결과
export default function QuizResult({ score, total, onRetry, playerPath, otherVideoPath }) {
  const { t } = useT();
  const headingRef = useRef(null);
  const level = tier(score, total);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section className={styles.result} aria-labelledby="result-title">
      <img
        src={level === 'retry' ? frogStudy : frogGift}
        alt=""
        className={styles.character}
        width="120"
        height="120"
      />
      <h1 id="result-title" ref={headingRef} tabIndex={-1} className={styles.score}>
        {t('quiz.result.scorePrefix')} <strong>{score}</strong> / {total}
      </h1>
      <p className={styles.message}>{t(`quiz.result.${level}`)}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={onRetry}>
          {t('quiz.result.retryButton')}
        </button>
        <Link to={playerPath} className={styles.secondary}>{t('quiz.result.rewatch')}</Link>
        {otherVideoPath && (
          <Link to={otherVideoPath} className={styles.secondary}>{t('quiz.result.otherVideo')}</Link>
        )}
        <ContactLink className={styles.secondary}>{t('quiz.result.contact')}</ContactLink>
      </div>
    </section>
  );
}
