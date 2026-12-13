import useT from '../../i18n/useT.js';
import styles from './TrustBadges.module.css';

const BADGES = ['noLogin', 'free', 'bilingual'];

export default function TrustBadges() {
  const { t } = useT();

  return (
    <ul className={styles.badges} aria-label={t('landing.badges.label')}>
      {BADGES.map((key) => (
        <li key={key} className={styles.badge}>
          <span className={styles.check} aria-hidden="true">✓</span>
          {t(`landing.badges.${key}`)}
        </li>
      ))}
    </ul>
  );
}
