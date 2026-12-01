import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isLinkActive = (path: string) => {
    return location.pathname === path;
  };

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Equipe', path: '/equipe' },
    { name: 'Galeria', path: '/galeria' },
    { name: 'Contato', path: '/contato' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-luxury-charcoal-black/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="/assets/classic-logo.jpeg"
                alt="Logotipo Barbearia CLASSIC"
                className="w-12 h-12 rounded-full object-contain"
                onError={(e) => {
                  // Fallback caso a imagem de logo demore a carregar
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <span className="font-display text-lg tracking-widest text-white hover:text-luxury-gold transition-colors">
                CLASSIC
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link-gold text-sm tracking-widest uppercase font-medium ${
                  isLinkActive(link.path) ? 'text-luxury-gold font-semibold' : 'text-gray-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Booking CTA Button (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/admin/login"
              className="text-xs tracking-widest uppercase text-gray-400 hover:text-white transition-colors"
            >
              Área Restrita
            </Link>
            <Link
              to="/agendamento"
              className="btn-gold flex items-center gap-2 hover:scale-105"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link
              to="/agendamento"
              className="btn-gold !px-3 !py-2 flex items-center gap-1 text-xs"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Agendar</span>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white focus:outline-none focus:text-white p-1"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden bg-luxury-charcoal-dark border-b border-white/5 animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium tracking-wide uppercase ${
                  isLinkActive(link.path)
                    ? 'bg-luxury-charcoal text-luxury-gold'
                    : 'text-gray-300 hover:bg-luxury-charcoal/50 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-white/5 my-2 pt-2 px-3 flex flex-col gap-3">
              <Link
                to="/admin/login"
                onClick={() => setIsOpen(false)}
                className="text-sm tracking-wide text-gray-400 hover:text-white py-1 block"
              >
                Acesso de Equipe (Área Restrita)
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
