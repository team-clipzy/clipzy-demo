import useT from '../../i18n/useT.js';
import ContactLink from '../ContactLink/ContactLink.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useT();

  return (
    <footer className={styles.footer}>
      <span className={styles.team}>{t('footer.team')}</span>
      <ContactLink className={styles.link}>{t('footer.contact')}</ContactLink>
      <span className={styles.copy}>{t('footer.copyright')}</span>
    </footer>
  );
}
