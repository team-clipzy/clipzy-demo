import { Navigate, Route, Routes } from 'react-router-dom';
import LanguageLayout from './components/LanguageLayout/LanguageLayout.jsx';
import LandingPage from './pages/LandingPage/LandingPage.jsx';
import PlayerPage from './pages/PlayerPage/PlayerPage.jsx';
import QuizPage from './pages/QuizPage/QuizPage.jsx';
import { detectLang } from './i18n/config.js';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${detectLang()}`} replace />} />
      <Route path="/:lang" element={<LanguageLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="demo/:videoKey" element={<PlayerPage />} />
        <Route path="demo/:videoKey/quiz" element={<QuizPage />} />
        <Route path="*" element={<Navigate to="." replace />} />
      </Route>
    </Routes>
  );
}
