import useT from '../../i18n/useT.js';
import styles from './WordList.module.css';

// "내 단어장" 탭: 모은 순서대로, 처음 나온 문장과 함께
export default function WordList({ words, findLine, onScene, onRemove }) {
  const { t, pick } = useT();

  if (words.length === 0) {
    return <p className={styles.empty}>{t('word.empty')}</p>;
  }

  return (
    <ul className={styles.list} aria-label={t('word.listLabel')}>
      {words.map((word) => {
        const line = findLine(word);
        return (
          <li key={word.id} className={styles.item}>
            <div className={styles.head}>
              <p className={styles.word} lang="en">{word.word}</p>
              <span className={styles.pos}>{pick(word.pos)}</span>
            </div>
            <p className={styles.meaning}>{pick(word.meaning)}</p>
            {line && <p className={styles.sentence} lang="en">“{line.en}”</p>}
            <div className={styles.actions}>
              {line && (
                <button type="button" className={styles.action} onClick={() => onScene(line)}>
                  <span aria-hidden="true">▶ </span>
                  {t('word.scene')}
                  <span className={styles.srOnly}>: {word.word}</span>
                </button>
              )}
              <button type="button" className={styles.action} onClick={() => onRemove(word.id)}>
                {t('word.remove')}
                <span className={styles.srOnly}>: {word.word}</span>
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
