import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes';
import { useAuthStore } from './stores/authStore';

export const App: React.FC = () => {
  const { fetchMe, token } = useAuthStore();

  useEffect(() => {
    // Manter sessão ativa se o token existir
    if (token) {
      fetchMe();
    }
  }, [token, fetchMe]);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
