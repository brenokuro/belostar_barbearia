import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { 
  LayoutDashboard, 
  CalendarRange, 
  BookOpen, 
  Users, 
  Scissors, 
  Sparkles, 
  DollarSign, 
  Percent, 
  Award, 
  Settings, 
  LogOut,
  Menu,
  X,
  User as UserIcon
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { user, isAuthenticated, isLoading, fetchMe, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Buscar perfil do usuário logado se não estiver carregado e token existir
    if (isAuthenticated && !user) {
      fetchMe();
    }
  }, [isAuthenticated, user, fetchMe]);

  useEffect(() => {
    // Redirecionar se não estiver autenticado
    if (!isLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-luxury-charcoal-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
          <span className="font-display tracking-widest text-xs text-luxury-gold uppercase">Carregando painel...</span>
        </div>
      </div>
    );
  }

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Agenda', path: '/admin/agenda', icon: CalendarRange },
    { name: 'Agendamentos', path: '/admin/agendamentos', icon: BookOpen },
    { name: 'Clientes (CRM)', path: '/admin/clientes', icon: Users },
    { name: 'Barbeiros', path: '/admin/barbeiros', icon: Scissors },
    { name: 'Serviços', path: '/admin/servicos', icon: Sparkles },
    { name: 'Financeiro', path: '/admin/financeiro', icon: DollarSign },
    { name: 'Comissões', path: '/admin/comissoes', icon: Percent },
    { name: 'Fidelidade', path: '/admin/fidelidade', icon: Award },
    { name: 'Configurações', path: '/admin/configuracoes', icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const isLinkActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-luxury-charcoal-black text-gray-200 flex flex-col md:flex-row">
      
      {/* Mobile Top Header */}
      <header className="md:hidden h-16 bg-luxury-charcoal border-b border-white/5 px-4 flex items-center justify-between z-30 sticky top-0">
        <Link to="/admin/dashboard" className="flex items-center gap-2">
          <img src="/assets/classic-logo.jpeg" alt="Logotipo Barbearia CLASSIC" className="w-8 h-8 rounded-full object-contain" />
          <span className="font-display text-white tracking-widest text-sm">CLASSIC ADMIN</span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-gray-400 hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-20 w-64 bg-luxury-charcoal-dark border-r border-white/5 flex flex-col justify-between
        transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-screen
        ${mobileMenuOpen ? 'translate-x-0 pt-16 md:pt-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Brand Logo (Desktop) */}
          <div className="hidden md:flex items-center gap-3 h-20 px-6 border-b border-white/5">
            <img src="/assets/classic-logo.jpeg" alt="Logotipo Barbearia CLASSIC" className="w-10 h-10 rounded-full object-contain" />
            <span className="font-display tracking-widest text-white text-md">CLASSIC ADMIN</span>
          </div>

          {/* User Info Card */}
          <div className="px-6 py-4 border-b border-white/5 bg-luxury-charcoal/30 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-luxury-gold/10 border border-luxury-gold/25 flex items-center justify-center text-luxury-gold">
              <UserIcon className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-semibold text-white truncate">{user.name}</h4>
              <span className="text-xs text-luxury-gold uppercase font-medium">{user.role}</span>
            </div>
          </div>

          {/* Nav Menu */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isLinkActive(item.path)
                      ? 'bg-luxury-gold text-luxury-charcoal-black font-semibold shadow-lg shadow-luxury-gold/10'
                      : 'text-gray-400 hover:bg-luxury-charcoal/50 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Area with Logout */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/5 rounded-lg text-sm font-medium transition-colors"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            <span>Sair do Painel</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Main Content Scroll Container */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-10 md:hidden"
        />
      )}
    </div>
  );
};
