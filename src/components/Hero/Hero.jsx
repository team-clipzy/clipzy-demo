import { Link } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import ContactLink from '../ContactLink/ContactLink.jsx';
import frog from '../../imgs/frog.png';
import styles from './Hero.module.css';

export default function Hero({ demoPath }) {
  const { t } = useT();

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.text}>
        <h1 id="hero-title" className={styles.title}>{t('landing.hero.title')}</h1>
        <p className={styles.subtitle}>{t('landing.hero.subtitle')}</p>
        <div className={styles.actions}>
          {demoPath && (
            <Link to={demoPath} className={styles.primary}>
              {t('landing.hero.ctaTry')}
            </Link>
          )}
          <ContactLink className={styles.secondary}>{t('landing.hero.ctaContact')}</ContactLink>
        </div>
      </div>
      <img src={frog} alt="" className={styles.character} width="160" height="160" />
    </section>
  );
}
