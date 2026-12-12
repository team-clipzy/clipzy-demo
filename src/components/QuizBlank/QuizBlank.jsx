import useT from '../../i18n/useT.js';
import styles from './QuizBlank.module.css';

// 영상 속 문장의 빈칸(___)에 들어갈 말 고르기
export default function QuizBlank({ quiz, selected, checked, onSelect }) {
  const { t } = useT();
  const [before, after] = quiz.question.split('___');
  const filled = checked ? quiz.answer : selected;

  const classFor = (option) => {
    if (!checked) return option === selected ? styles.selected : styles.option;
    if (option === quiz.answer) return styles.correct;
    if (option === selected) return styles.wrong;
    return styles.option;
  };

  return (
    <div className={styles.quiz}>
      <p className={styles.instruction}>{t('quiz.blank.instruction')}</p>
      <div className={styles.card}>
        <p className={styles.sentence} lang="en">
          {before}
          <span className={filled ? styles.blankFilled : styles.blank}>
            {filled || <span className={styles.srOnly}>{t('quiz.blank.empty')}</span>}
          </span>
          {after}
        </p>
      </div>
      <div className={styles.options} role="group" aria-label={t('quiz.choicesLabel')}>
        {quiz.options.map((option) => (
          <button
            key={option}
            type="button"
            className={classFor(option)}
            aria-pressed={option === selected}
            disabled={checked}
            onClick={() => onSelect(option)}
            lang="en"
          >
            {checked && option === quiz.answer && <span aria-hidden="true">✓ </span>}
            {checked && option === selected && option !== quiz.answer && <span aria-hidden="true">✗ </span>}
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
