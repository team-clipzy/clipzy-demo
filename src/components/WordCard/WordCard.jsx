import { useEffect, useRef } from 'react';
import useT from '../../i18n/useT.js';
import styles from './WordCard.module.css';

// 밑줄 표현을 누르면 그 줄 아래에 뜨는 뜻 카드
export default function WordCard({ id, word, collected, onToggle, onClose }) {
  const { t, pick, lang } = useT();
  const actionRef = useRef(null);

  useEffect(() => {
    actionRef.current?.focus();
  }, [word.id]);

  return (
    <div
      id={id}
      className={styles.card}
      role="group"
      aria-label={`${t('word.cardLabel')}: ${word.word}`}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div className={styles.head}>
        <p className={styles.word} lang="en">{word.word}</p>
        <span className={styles.pos}>{pick(word.pos)}</span>
        <button type="button" className={styles.close} aria-label={t('word.close')} onClick={onClose}>
          <span aria-hidden="true">✕</span>
        </button>
      </div>
      <p className={styles.meaning}>{pick(word.meaning)}</p>
      {lang !== 'ko' && (
        <p className={styles.meaningKo}>
          <span className={styles.koLabel}>{t('word.koMeaning')}</span>{' '}
          <span lang="ko">{word.meaning.ko}</span>
        </p>
      )}
      <button
        ref={actionRef}
        type="button"
        className={collected ? styles.added : styles.add}
        aria-pressed={collected}
        onClick={onToggle}
      >
        <span aria-hidden="true">{collected ? '✓ ' : '+ '}</span>
        {collected ? t('word.added') : t('word.add')}
      </button>
    </div>
  );
}
