import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBookingStore } from '../stores/bookingStore';
import { Calendar, Award, Star } from 'lucide-react';

export const Team: React.FC = () => {
  const { fetchBarbers, barbers, isLoading } = useBookingStore();

  useEffect(() => {
    fetchBarbers();
  }, [fetchBarbers]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      
      {/* Title Header */}
      <div className="text-center space-y-4">
        <span className="text-luxury-gold text-xs uppercase tracking-[0.2em] font-semibold block">
          Nossa Equipe
        </span>
        <h1 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white leading-tight">
          Mestres da Tesoura & Navalha
        </h1>
        <div className="w-16 h-1 bg-luxury-gold mx-auto"></div>
        <p className="text-gray-400 max-w-xl mx-auto text-sm font-light">
          Conheça os profissionais cadastrados na Barbearia CLASSIC e escolha quem vai cuidar do seu próximo visual.
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-8 pt-6">
          {barbers.map((barber) => (
            <div 
              key={barber.id} 
              className="glass-card overflow-hidden hover:border-luxury-gold/30 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Barber Profile Image Container */}
                <div className="h-96 w-full overflow-hidden border-b border-white/5 relative">
                  <img 
                    src={barber.photo || '/assets/classic-logo.jpeg'}
                    alt={barber.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback em caso de falha de carregamento da foto real
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop';
                    }}
                  />
                  {/* Badge de Destaque */}
                  <div className="absolute top-4 left-4 bg-luxury-charcoal-black/80 backdrop-blur-md px-3 py-1 border border-luxury-gold/25 rounded-md flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-luxury-gold fill-current" />
                    <span className="text-[10px] text-white tracking-widest font-semibold uppercase">5.0 Estrelas</span>
                  </div>
                </div>

                {/* Barber Details */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-white font-bold font-display text-xl tracking-wide group-hover:text-luxury-gold transition-colors">
                      {barber.name}
                    </h3>
                    <span className="text-xs text-luxury-gold uppercase tracking-wider font-semibold flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      Mestre Barbeiro
                    </span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed font-light">
                    {barber.bio || 'Profissional gabaritado com especialização em visagismo, barboterapia premium, pigmentação de barba e cortes de cabelo do clássico ao moderno.'}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Link 
                  to="/agendamento" 
                  className="w-full btn-outline flex items-center justify-center gap-2 hover:bg-luxury-gold hover:text-luxury-charcoal-black !py-2.5 text-xs"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Agendar com {barber.name.split(' ')[0]}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
