import axios from 'axios';
import { handleMockRequest } from './mockDb';

const API_URL = 'mock-api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Adaptador customizado do Axios para interceptar chamadas e resolver localmente no LocalStorage
api.defaults.adapter = async (config) => {
  // Simular um atraso na resposta de rede para animações de carregamento (300ms)
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  try {
    const responseData = await handleMockRequest(config);
    return {
      data: responseData,
      status: 200,
      statusText: 'OK',
      headers: config.headers as any,
      config,
    };
  } catch (error: any) {
    const status = error.status || 500;
    const message = error.message || 'Erro interno do servidor';
    
    // Lançar um erro estruturado exatamente como o Axios faz
    const axiosError = new Error(message) as any;
    axiosError.response = {
      data: { status: 'error', message },
      status,
      statusText: status === 401 ? 'Unauthorized' : 'Error',
      headers: {},
      config,
    };
    throw axiosError;
  }
};

// Interceptador para injetar token JWT das requisições seguras
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('belostar_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptador para tratar erros globais (Ex: 401 desautorizado redireciona pro login)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('belostar_token');
      localStorage.removeItem('belostar_refresh_token');
      
      if (!window.location.pathname.startsWith('/admin/login')) {
        window.location.href = '/admin/login?expired=true';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
export { API_URL };
