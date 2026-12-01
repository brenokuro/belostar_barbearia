import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export const Footer: React.FC = () => <footer className="bg-luxury-charcoal-black border-t border-white/10 text-gray-400 mt-auto">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
      <div className="space-y-4"><div className="flex items-center gap-3"><img src="/assets/classic-logo.jpeg" alt="Logotipo Barbearia CLASSIC" className="w-12 h-12 rounded-full object-contain" /><span className="font-display tracking-widest text-white text-lg">CLASSIC</span></div><p className="text-sm leading-relaxed max-w-sm">Barbearia masculina com técnica, estilo e atendimento profissional para todas as idades.</p></div>
      <div className="space-y-3"><h3 className="font-display text-white text-sm uppercase tracking-widest">Localização</h3><p className="flex gap-2 text-sm leading-relaxed"><MapPin className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />Avenida João Ferraz Neto, 1027<br />Jardim Ferreira Dias, Jaú – SP</p></div>
      <div className="space-y-3"><h3 className="font-display text-white text-sm uppercase tracking-widest">Navegação</h3><div className="flex flex-wrap gap-x-5 gap-y-2 text-sm"><Link to="/servicos" className="hover:text-luxury-gold">Serviços</Link><Link to="/equipe" className="hover:text-luxury-gold">Equipe</Link><Link to="/galeria" className="hover:text-luxury-gold">Galeria</Link><Link to="/agendamento" className="hover:text-luxury-gold">Agendar</Link></div></div>
    </div>
    <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-gray-500"><span>© {new Date().getFullYear()} Barbearia CLASSIC. Todos os direitos reservados.</span><Link to="/admin/login" className="hover:text-gray-300">Área da equipe</Link></div>
  </div>
</footer>;
