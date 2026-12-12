import useT from '../../i18n/useT.js';
import ContactLink from '../ContactLink/ContactLink.jsx';
import frog2 from '../../imgs/frog2.png';
import styles from './CreatorsSection.module.css';

// 혜택 문구는 초안. 팀 확정 필요(SPEC 10장, EDSD-110)
const BENEFITS = ['benefit1', 'benefit2', 'benefit3'];

export default function CreatorsSection() {
  const { t } = useT();

  return (
    <section id="creators" className={styles.section} aria-labelledby="creators-title">
      <img src={frog2} alt="" className={styles.character} width="96" height="96" />
      <p className={styles.eyebrow}>{t('landing.creators.eyebrow')}</p>
      <h2 id="creators-title" className={styles.heading}>{t('landing.creators.title')}</h2>
      <ul className={styles.benefits}>
        {BENEFITS.map((key) => (
          <li key={key} className={styles.benefit}>
            <span className={styles.check} aria-hidden="true">✓</span>
            <span>{t(`landing.creators.${key}`)}</span>
          </li>
        ))}
      </ul>
      <ContactLink className={styles.cta}>{t('landing.creators.cta')}</ContactLink>
    </section>
  );
}
