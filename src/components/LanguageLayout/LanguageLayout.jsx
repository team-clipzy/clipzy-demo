import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import LanguageProvider from '../../i18n/LanguageProvider.jsx';
import { DEFAULT_LANG, isSupportedLang } from '../../i18n/config.js';
import Header from '../Header/Header.jsx';
import Footer from '../Footer/Footer.jsx';
import styles from './LanguageLayout.module.css';

export default function LanguageLayout() {
  const { lang } = useParams();
  const location = useLocation();

  // ko·en 외의 값은 /en 으로
  if (!isSupportedLang(lang)) {
    const rest = location.pathname.split('/').slice(2).join('/');
    return <Navigate to={`/${DEFAULT_LANG}${rest ? `/${rest}` : ''}${location.hash}`} replace />;
  }

  return (
    <LanguageProvider lang={lang}>
      <div className={styles.layout}>
        <Header />
        <main className={styles.main}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
