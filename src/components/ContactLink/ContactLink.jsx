import { Link } from 'react-router-dom';
import useT from '../../i18n/useT.js';

const CONTACT_URL = import.meta.env.VITE_CONTACT_URL;

// 문의 링크. VITE_CONTACT_URL(구글폼·mailto)이 없으면 같은 페이지 #creators 로 보낸다.
export default function ContactLink({ className, children }) {
  const { t, lang } = useT();

  if (!CONTACT_URL) {
    return (
      <Link to={`/${lang}#creators`} className={className}>
        {children}
      </Link>
    );
  }

  const external = CONTACT_URL.startsWith('http');
  return (
    <a
      href={CONTACT_URL}
      className={className}
      {...(external && { target: '_blank', rel: 'noopener noreferrer', title: t('common.newTab') })}
    >
      {children}
    </a>
  );
}
