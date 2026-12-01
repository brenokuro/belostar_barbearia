import { create } from 'zustand';
import api from '../services/api';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => Promise<void>;
  fetchMe: () => Promise<User | null>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem('belostar_token'),
  isAuthenticated: !!localStorage.getItem('belostar_token'),
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/login', { email, password });
      const { user, token, refreshToken } = response.data.data;

      localStorage.setItem('belostar_token', token);
      localStorage.setItem('belostar_refresh_token', refreshToken);

      set({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
      });

      return user;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      // Ignorar erros no logout backend
    } finally {
      localStorage.removeItem('belostar_token');
      localStorage.removeItem('belostar_refresh_token');
      set({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    }
  },

  fetchMe: async () => {
    const token = get().token;
    if (!token) return null;

    set({ isLoading: true });
    try {
      const response = await api.get('/auth/me');
      const { user } = response.data.data;
      set({ user, isAuthenticated: true, isLoading: false });
      return user;
    } catch (error) {
      localStorage.removeItem('belostar_token');
      localStorage.removeItem('belostar_refresh_token');
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      });
      return null;
    }
  },
}));
