import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { Eye, EyeOff, Lock, Mail, ShieldAlert } from 'lucide-react';

export const Login: React.FC = () => {
  const { login, isAuthenticated, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [expiredMsg, setExpiredMsg] = useState(false);

  useEffect(() => {
    // Se o token expirou no Axios, mostramos aviso
    if (searchParams.get('expired') === 'true') {
      setExpiredMsg(true);
    }
    
    // Redirecionar se já estiver autenticado
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setExpiredMsg(false);

    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(
        err.response?.data?.message || 
        'Falha no login. Verifique seu e-mail e senha.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-luxury-charcoal-black flex items-center justify-center p-4">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(142,169,193,0.08)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <img src="/assets/classic-logo.jpeg" alt="Logotipo Barbearia CLASSIC" className="w-20 h-20 mx-auto rounded-full object-contain" />
          <h1 className="text-2xl font-bold font-display tracking-widest text-white uppercase">
            CLASSIC Digital
          </h1>
          <p className="text-gray-500 text-xs uppercase tracking-widest">Painel da Equipe</p>
        </div>

        {/* Login Box */}
        <div className="glass-card p-8 border-luxury-gold/10">
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-xs flex items-center gap-2 mb-6 animate-fade-in">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {expiredMsg && (
            <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 p-4 rounded-lg text-xs flex items-center gap-2 mb-6">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>Sessão expirada. Faça login novamente.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Email field */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs uppercase tracking-widest text-gray-400 font-semibold block">E-mail corporativo</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  id="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                  placeholder="Seu e-mail corporativo"
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="text-xs uppercase tracking-widest text-gray-400 font-semibold block">Senha</label>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-500 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-gold !py-3.5 flex justify-center items-center gap-2 hover:scale-[1.02] disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-luxury-charcoal-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span>Acessar Painel</span>
              )}
            </button>

          </form>

        </div>

        {/* Back Link */}
        <div className="text-center">
          <button
            onClick={() => navigate('/')}
            className="text-xs text-gray-500 hover:text-white transition-colors"
          >
            &larr; Voltar para o Site Público
          </button>
        </div>

      </div>
    </div>
  );
};
