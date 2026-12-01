import React from 'react';
import { BookingWizard } from '../components/BookingWizard';
import { Clock, ShieldCheck, HelpCircle } from 'lucide-react';

export const Booking: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      
      {/* Title Header */}
      <div className="text-center space-y-4">
        <span className="text-luxury-gold text-xs uppercase tracking-[0.2em] font-semibold block">
          Agendamento Online
        </span>
        <h1 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white leading-tight">
          Reserve seu Horário
        </h1>
        <div className="w-16 h-1 bg-luxury-gold mx-auto"></div>
        <p className="text-gray-400 max-w-xl mx-auto text-sm font-light">
          Escolha o serviço, o profissional cadastrado e o horário que melhor funciona para você.
        </p>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start pt-6">
        
        {/* Helper Instructions Sidebar */}
        <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24">
          <div className="glass-card p-6 space-y-4">
            <h2 className="text-white font-display text-base font-semibold border-b border-white/5 pb-2">
              Regras & Orientações
            </h2>
            <ul className="space-y-4 text-xs font-light text-gray-400">
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                <div>
                  <strong className="text-white block font-medium">Horário de Funcionamento</strong>
                  Os horários disponíveis são definidos pela agenda e configurações da barbearia.
                </div>
              </li>
              <li className="flex gap-3">
                <ShieldCheck className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                <div>
                  <strong className="text-white block font-medium">Confirmação Imediata</strong>
                  O sistema valida conflitos de horários em tempo real. Uma vez confirmado, seu espaço está garantido.
                </div>
              </li>
              <li className="flex gap-3">
                <HelpCircle className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                <div>
                  <strong className="text-white block font-medium">Cancelamentos & Remarcações</strong>
                  Consulte a equipe para orientações sobre cancelamentos e remarcações.
                </div>
              </li>
            </ul>
          </div>
          
          <div className="p-6 rounded-xl border border-white/5 bg-luxury-charcoal/20 text-center space-y-3">
            <span className="text-[10px] uppercase text-luxury-gold font-bold tracking-widest block">Precisando de ajuda?</span>
            <h3 className="text-white font-display text-sm font-semibold">Sua agenda, do seu jeito.</h3>
            <p className="text-gray-500 text-xs font-light">Selecione uma opção em cada etapa para visualizar os horários disponíveis.</p>
          </div>
        </div>

        {/* Wizard Column */}
        <div className="lg:col-span-2">
          <BookingWizard />
        </div>

      </div>

    </div>
  );
};
