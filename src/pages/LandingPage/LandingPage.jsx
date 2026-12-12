import { Link } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import videos from '../../data/videos.json';
import frog from '../../imgs/frog.png';
import styles from './LandingPage.module.css';

// T3에서 F1 섹션 6개로 채운다. 지금은 라우트·다국어 확인용 뼈대.
export default function LandingPage() {
  const { t, lang } = useT();
  const firstVideo = videos[0];

  return (
    <section className={styles.hero}>
      <img src={frog} alt="" className={styles.character} />
      <h1 className={styles.title}>{t('landing.hero.title')}</h1>
      <p className={styles.subtitle}>{t('landing.hero.subtitle')}</p>
      {firstVideo && (
        <Link to={`/${lang}/demo/${firstVideo.key}`} className={styles.cta}>
          {t('landing.hero.cta')}
        </Link>
      )}
      <p className={styles.note}>{t('landing.placeholder')}</p>
    </section>
  );
}
