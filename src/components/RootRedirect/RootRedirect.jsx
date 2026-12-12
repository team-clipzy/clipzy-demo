import { Navigate, useLocation } from 'react-router-dom';
import { detectLang } from '../../i18n/config.js';

// / → /ko 또는 /en. 쿼리·해시 유지 (/#creators → /en#creators)
export default function RootRedirect() {
  const { search, hash } = useLocation();
  return <Navigate to={`/${detectLang()}${search}${hash}`} replace />;
}
