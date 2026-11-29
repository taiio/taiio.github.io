import { Navigate, Route, Routes } from 'react-router-dom';
import Root from './pages/Root';
import LocaleLayout from './pages/LocaleLayout';
import Home from './pages/Home';
import FontsPage from './pages/FontsPage';
import MarksPage from './pages/MarksPage';
import RoomPage from './pages/RoomPage';

export default function App() {
  return (
    <Routes>
      <Route index element={<Root />} />
      <Route path=":locale" element={<LocaleLayout />}>
        <Route index element={<Home />} />
        <Route path="fonts" element={<FontsPage />} />
        <Route path="marks" element={<MarksPage />} />
        <Route path="room" element={<RoomPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
