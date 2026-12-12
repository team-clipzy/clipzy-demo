import useT from '../../i18n/useT.js';
import styles from './Faq.module.css';

const QUESTIONS = ['q1', 'q2', 'q3', 'q4', 'q5'];

// <details>로 열고 닫는다. 키보드·스크린리더 기본 지원
export default function Faq() {
  const { t } = useT();

  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <h2 id="faq-title" className={styles.heading}>{t('landing.faq.title')}</h2>
      <div className={styles.list}>
        {QUESTIONS.map((key) => (
          <details key={key} className={styles.item}>
            <summary className={styles.question}>{t(`landing.faq.${key}.q`)}</summary>
            <p className={styles.answer}>{t(`landing.faq.${key}.a`)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
