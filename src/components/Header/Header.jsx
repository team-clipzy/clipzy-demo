import { Link, useLocation, useNavigate } from 'react-router-dom';
import useT from '../../i18n/useT.js';
import { SUPPORTED_LANGS } from '../../i18n/config.js';
import styles from './Header.module.css';

export default function Header() {
  const { t, lang } = useT();
  const location = useLocation();
  const navigate = useNavigate();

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
    </header>
  );
}
