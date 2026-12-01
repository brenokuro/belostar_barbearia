import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBookingStore } from '../stores/bookingStore';
import { Calendar, Clock, Sparkles } from 'lucide-react';

export const Services: React.FC = () => {
  const { fetchServices, services, isLoading } = useBookingStore();

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      
      {/* Title Header */}
      <div className="text-center space-y-4">
        <span className="text-luxury-gold text-xs uppercase tracking-[0.2em] font-semibold block">
          Menu de Serviços
        </span>
        <h1 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white leading-tight">
          Cortes, Barbas & Estilo
        </h1>
        <div className="w-16 h-1 bg-luxury-gold mx-auto"></div>
        <p className="text-gray-400 max-w-xl mx-auto text-sm font-light">
          Confira nossa lista completa de serviços executados com as melhores técnicas de visagismo e produtos premium do mercado.
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="glass-card glass-card-hover p-6 flex flex-col justify-between h-64 relative overflow-hidden group"
            >
              {/* Efeito decorativo sutil */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-luxury-gold/5 rounded-full blur-xl group-hover:bg-luxury-gold/10 transition-colors"></div>

              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-white font-bold font-display text-lg tracking-wide group-hover:text-luxury-gold transition-colors">
                    {service.name}
                  </h3>
                  <span className="text-luxury-gold font-display font-semibold text-lg whitespace-nowrap">
                    R$ {Number(service.price).toFixed(2)}
                  </span>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed font-light line-clamp-4">
                  {service.description || 'Executado por profissionais especialistas, utilizando toalha quente, cremes protetores e técnicas modernas de barbearia.'}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-white/5">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-luxury-gold" />
                  Duração: {service.duration} min
                </span>
                <Link 
                  to="/agendamento" 
                  className="flex items-center gap-1 text-luxury-gold hover:text-white transition-colors font-semibold uppercase tracking-wider text-xs"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Agendar
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Experience Callout Banner */}
      <div className="glass-card p-8 border-luxury-gold/10 flex flex-col md:flex-row items-center justify-between gap-6 mt-16 bg-luxury-charcoal/20">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-luxury-gold/10 border border-luxury-gold/25 rounded-full text-luxury-gold flex-shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-display text-lg font-semibold">Gostaria de combinar serviços?</h3>
            <p className="text-gray-400 text-xs font-light">Você pode selecionar múltiplos serviços durante o fluxo de agendamento online.</p>
          </div>
        </div>
        <Link to="/agendamento" className="btn-gold whitespace-nowrap hover:scale-105">
          Agendar Agora
        </Link>
      </div>

    </div>
  );
};
