import useT from '../../i18n/useT.js';
import styles from './FeatureCards.module.css';

const FEATURES = [
  { key: 'dual', icon: 'Aa' },
  { key: 'quiz', icon: 'OX' },
  { key: 'result', icon: '✓' },
];

export default function FeatureCards() {
  const { t } = useT();

  return (
    <section className={styles.section} aria-labelledby="features-title">
      <h2 id="features-title" className={styles.heading}>{t('landing.features.title')}</h2>
      <ul className={styles.cards}>
        {FEATURES.map(({ key, icon }) => (
          <li key={key} className={styles.card}>
            <span className={styles.icon} aria-hidden="true">{icon}</span>
            <h3 className={styles.cardTitle}>{t(`landing.features.${key}.title`)}</h3>
            <p className={styles.cardBody}>{t(`landing.features.${key}.body`)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
