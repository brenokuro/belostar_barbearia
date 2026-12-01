import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export const PublicLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-luxury-charcoal-black text-gray-200">
      {/* Cabeçalho */}
      <Header />

      {/* Conteúdo Principal */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Rodapé */}
      <Footer />
    </div>
  );
};
