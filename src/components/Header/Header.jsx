import { Link, useLocation, useNavigate } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import { SUPPORTED_LANGS } from '../../i18n/config.js';
import videos from '../../data/videos.json';
import ContactLink from '../ContactLink/ContactLink.jsx';
import styles from './Header.module.css';

export default function Header() {
  const { t, lang } = useT();
  const location = useLocation();
  const navigate = useNavigate();
  const firstVideo = videos[0];

  // 같은 화면의 다른 언어 주소로 이동 (/ko/demo/x → /en/demo/x)
  const switchTo = (next) => {
    if (next === lang) return;
    const rest = location.pathname.split('/').slice(2).join('/');
    navigate(`/${next}${rest ? `/${rest}` : ''}${location.hash}`);
  };

  return (
    <header className={styles.header}>
      <Link to={`/${lang}`} className={styles.logo} aria-label={t('header.home')}>
        CLIPZY
      </Link>
      <div className={styles.right}>
        <nav className={styles.langSwitch} aria-label={t('header.language')}>
          {SUPPORTED_LANGS.map((code) => (
            <button
              key={code}
              type="button"
              className={code === lang ? styles.langActive : styles.langButton}
              aria-pressed={code === lang}
              lang={code}
              onClick={() => switchTo(code)}
            >
              {t(`header.${code}`)}
            </button>
          ))}
        </nav>
        <ContactLink className={styles.contact}>{t('header.contact')}</ContactLink>
        {firstVideo && (
          <Link to={`/${lang}/demo/${firstVideo.key}`} className={styles.try}>
            {t('header.try')}
          </Link>
        )}
      </div>
    </header>
  );
}
