import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Loginpage } from '../pages/loginpage';
import { Registerpage } from '../pages/registerpage';
import { Namepage } from '../pages/namepage';
import { Chatselection } from '../pages/chatselection';
import { Chat } from '../pages/chat';
import { isTokenValid, getToken, clearSession } from '../lib/auth';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = getToken();
  if (!isTokenValid(token)) {
    clearSession();
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route path="/register" element={<Registerpage />} />
        <Route path="/name" element={<ProtectedRoute><Namepage /></ProtectedRoute>} />
        <Route path="/chatselection" element={<ProtectedRoute><Chatselection /></ProtectedRoute>} />
        <Route path="/chat/:id" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
