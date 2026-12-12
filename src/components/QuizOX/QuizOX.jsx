import useT from '../../i18n/useT.js';
import styles from './QuizOX.module.css';

const CHOICES = ['O', 'X'];

// 영어 문장 + (한국어판: 한국어 해석 / 영어판: 영어 뜻풀이)이 맞는지
export default function QuizOX({ quiz, selected, checked, onSelect }) {
  const { t, pick } = useT();

  const classFor = (choice) => {
    if (!checked) return choice === selected ? styles.selected : styles.choice;
    if (choice === quiz.answer) return styles.correct;
    if (choice === selected) return styles.wrong;
    return styles.choice;
  };

  return (
    <div className={styles.quiz}>
      <p className={styles.instruction}>{t('quiz.ox.instruction')}</p>
      <div className={styles.card}>
        <p className={styles.sentence} lang="en">{quiz.question}</p>
        <p className={styles.statement}>{pick(quiz.statement)}</p>
      </div>
      <div className={styles.choices} role="group" aria-label={t('quiz.choicesLabel')}>
        {CHOICES.map((choice) => (
          <button
            key={choice}
            type="button"
            className={classFor(choice)}
            aria-pressed={choice === selected}
            disabled={checked}
            onClick={() => onSelect(choice)}
          >
            <span aria-hidden="true">{choice}</span>
            <span className={styles.srOnly}>{t(`quiz.ox.${choice}`)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
