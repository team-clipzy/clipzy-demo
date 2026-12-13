import { Navigate, Route, Routes } from 'react-router-dom';
import RootRedirect from './components/RootRedirect/RootRedirect.jsx';
import LanguageLayout from './components/LanguageLayout/LanguageLayout.jsx';
import LandingPage from './pages/LandingPage/LandingPage.jsx';
import PlayerPage from './pages/PlayerPage/PlayerPage.jsx';
import QuizPage from './pages/QuizPage/QuizPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/:lang" element={<LanguageLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="demo/:videoKey" element={<PlayerPage />} />
        <Route path="demo/:videoKey/quiz" element={<QuizPage />} />
        <Route path="*" element={<Navigate to=".." replace />} />
      </Route>
    </Routes>
  );
}
