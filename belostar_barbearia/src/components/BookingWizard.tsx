import React, { useEffect, useState } from 'react';
import { useBookingStore } from '../stores/bookingStore';
import { 
  Scissors, 
  User, 
  Calendar as CalendarIcon, 
  Check, 
  ArrowLeft, 
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const BookingWizard: React.FC = () => {
  const {
    // Selecionados
    selectedService,
    selectedBarber,
    selectedDate,
    selectedTime,
    clientName,
    clientPhone,
    clientEmail,
    // Listagens
    services,
    barbers,
    availableSlots,
    // Estados carregamento
    isLoading,
    isSubmitting,
    // Ações
    setSelectedService,
    setSelectedBarber,
    setSelectedDate,
    setSelectedTime,
    setClientDetails,
    // API
    fetchServices,
    fetchBarbers,
    submitBooking,
    resetBooking,
  } = useBookingStore();

  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [successBooking, setSuccessBooking] = useState<any>(null);

  useEffect(() => {
    // Resetar agendamento ao iniciar o componente
    resetBooking();
    fetchServices();
    fetchBarbers();
  }, [resetBooking, fetchServices, fetchBarbers]);

  // Bloquear datas anteriores a hoje no input do calendário
  const todayStr = format(new Date(), 'yyyy-MM-dd');

  const handleNextStep = () => {
    setError('');
    if (step === 1 && !selectedService) {
      setError('Por favor, selecione um serviço.');
      return;
    }
    if (step === 2 && !selectedBarber) {
      setError('Por favor, selecione um barbeiro.');
      return;
    }
    if (step === 3 && (!selectedDate || !selectedTime)) {
      setError('Por favor, selecione uma data e horário.');
      return;
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setError('');
    setStep(step - 1);
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!clientName.trim() || !clientPhone.trim()) {
      setError('Nome e telefone são obrigatórios.');
      return;
    }

    try {
      const appointment = await submitBooking();
      setSuccessBooking(appointment);
      setStep(5);
    } catch (err: any) {
      setError(
        err.response?.data?.message || 
        'Ocorreu um erro ao confirmar seu agendamento. Verifique a disponibilidade e tente novamente.'
      );
    }
  };

  // Formatar data para exibição (ex: 22 de Agosto)
  const getFormattedDate = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      const date = parseISO(dateStr);
      return format(date, "dd 'de' MMMM", { locale: ptBR });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="max-w-2xl mx-auto glass-card border-luxury-gold/10 p-6 md:p-8 space-y-8 min-h-[500px] flex flex-col justify-between">
      
      {/* Step Progress Indicators */}
      {step < 5 && (
        <div className="flex items-center justify-between border-b border-white/5 pb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
          <div className="flex items-center gap-4 flex-wrap justify-center w-full">
            <span className={step >= 1 ? 'text-luxury-gold' : ''}>1. Serviço</span>
            <span className="text-gray-700">&rarr;</span>
            <span className={step >= 2 ? 'text-luxury-gold' : ''}>2. Barbeiro</span>
            <span className="text-gray-700">&rarr;</span>
            <span className={step >= 3 ? 'text-luxury-gold' : ''}>3. Data & Hora</span>
            <span className="text-gray-700">&rarr;</span>
            <span className={step >= 4 ? 'text-luxury-gold' : ''}>4. Confirmação</span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Content for each Step */}
      <div className="flex-grow py-4">
        
        {/* STEP 1: SELECT SERVICE */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
              <Scissors className="w-5 h-5 text-luxury-gold" />
              Selecione o Serviço
            </h2>
            <div className="grid grid-cols-1 gap-4 max-h-[350px] overflow-y-auto pr-2">
              {services.map((service) => (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className={`p-4 border rounded-lg cursor-pointer flex justify-between items-center transition-all duration-300 ${
                    selectedService?.id === service.id
                      ? 'border-luxury-gold bg-luxury-gold/5 shadow-md shadow-luxury-gold/5'
                      : 'border-white/5 bg-luxury-charcoal/40 hover:border-white/10'
                  }`}
                >
                  <div className="space-y-1">
                    <h3 className="text-white font-semibold text-sm">{service.name}</h3>
                    <p className="text-gray-500 text-xs line-clamp-1">{service.description}</p>
                    <span className="text-[10px] text-gray-500 block">Duração: {service.duration} min</span>
                  </div>
                  <div className="text-right flex items-center gap-3">
                    <span className="text-luxury-gold font-semibold text-sm">R$ {Number(service.price).toFixed(2)}</span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      selectedService?.id === service.id 
                        ? 'border-luxury-gold bg-luxury-gold text-luxury-charcoal-black' 
                        : 'border-white/20'
                    }`}>
                      {selectedService?.id === service.id && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: SELECT BARBER */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
              <User className="w-5 h-5 text-luxury-gold" />
              Escolha seu Barbeiro
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {barbers.map((barber) => (
                <div
                  key={barber.id}
                  onClick={() => setSelectedBarber(barber)}
                  className={`p-4 border rounded-lg cursor-pointer flex items-center gap-4 transition-all duration-300 ${
                    selectedBarber?.id === barber.id
                      ? 'border-luxury-gold bg-luxury-gold/5 shadow-md'
                      : 'border-white/5 bg-luxury-charcoal/40 hover:border-white/10'
                  }`}
                >
                  <img
                    src={barber.photo || '/assets/classic-logo.jpeg'}
                    alt={barber.name}
                    className="w-14 h-14 rounded-full object-cover border border-white/10 flex-shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/classic-logo.jpeg';
                    }}
                  />
                  <div className="flex-grow">
                    <h3 className="text-white font-semibold text-sm">{barber.name}</h3>
                    <p className="text-gray-500 text-[10px] line-clamp-2 mt-0.5 leading-relaxed font-light">{barber.bio}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex-shrink-0 flex items-center justify-center ${
                    selectedBarber?.id === barber.id 
                      ? 'border-luxury-gold bg-luxury-gold text-luxury-charcoal-black' 
                      : 'border-white/20'
                  }`}>
                    {selectedBarber?.id === barber.id && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: SELECT DATE & TIME */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-luxury-gold" />
              Data & Horário
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Date Input */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-400 font-semibold block">Escolha a data</label>
                <input
                  type="date"
                  min={todayStr}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input-field"
                />
              </div>

              {/* Time Slots */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-400 font-semibold block">Horários livres</label>
                {!selectedDate ? (
                  <p className="text-gray-500 text-xs italic py-3">Selecione uma data para consultar horários.</p>
                ) : isLoading ? (
                  <div className="flex items-center gap-2 text-xs text-luxury-gold py-3">
                    <div className="w-4 h-4 border-2 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
                    <span>Consultando disponibilidade...</span>
                  </div>
                ) : availableSlots.length === 0 ? (
                  <p className="text-red-400/80 text-xs italic py-3">
                    Nenhum horário livre disponível ou barbearia fechada neste dia.
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-2 max-h-[180px] overflow-y-auto pr-2">
                    {availableSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 text-xs font-semibold rounded-md border transition-all duration-300 ${
                          selectedTime === time
                            ? 'bg-luxury-gold border-luxury-gold text-luxury-charcoal-black shadow-md shadow-luxury-gold/5'
                            : 'bg-luxury-charcoal/40 border-white/5 text-white hover:border-white/10'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* STEP 4: CLIENT DETAILS & CONFIRM */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
              <User className="w-5 h-5 text-luxury-gold" />
              Informações do Cliente
            </h2>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-semibold block">Seu Nome completo *</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientDetails({ name: e.target.value, phone: clientPhone, email: clientEmail })}
                    className="input-field"
                    placeholder="Ex: Gabriel Pires"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-semibold block">Telefone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientDetails({ name: clientName, phone: e.target.value, email: clientEmail })}
                    className="input-field"
                    placeholder="Ex: (47) 99988-7766"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-widest text-gray-400 font-semibold block">E-mail (Opcional)</label>
                <input
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientDetails({ name: clientName, phone: clientPhone, email: e.target.value })}
                  className="input-field"
                  placeholder="Ex: gabriel@gmail.com"
                />
              </div>

              {/* Summary Card */}
              <div className="p-4 rounded-lg bg-luxury-charcoal border border-white/5 space-y-2 mt-6">
                <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Resumo do Agendamento</h3>
                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div>
                    <span className="text-gray-500">Serviço:</span>
                    <p className="text-white font-medium">{selectedService?.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Barbeiro:</span>
                    <p className="text-white font-medium">{selectedBarber?.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Data:</span>
                    <p className="text-white font-medium">{getFormattedDate(selectedDate)}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Horário:</span>
                    <p className="text-white font-medium">{selectedTime}</p>
                  </div>
                </div>
                <div className="border-t border-white/5 pt-2 flex justify-between items-center text-xs">
                  <span className="text-gray-500">Total a pagar na barbearia:</span>
                  <span className="text-luxury-gold font-bold text-sm">
                    R$ {selectedService ? Number(selectedService.price).toFixed(2) : '0.00'}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-gold !py-3.5 flex items-center justify-center gap-2 hover:scale-[1.02] disabled:opacity-50 mt-4"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-luxury-charcoal-black border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Confirmar Agendamento</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* STEP 5: SUCCESS SCREEN */}
        {step === 5 && successBooking && (
          <div className="flex flex-col items-center justify-center text-center space-y-6 py-8 animate-fade-in">
            <CheckCircle className="w-16 h-16 text-green-500 animate-bounce" />
            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-display text-white">Agendamento Confirmado!</h2>
              <p className="text-gray-400 text-xs max-w-sm mx-auto font-light leading-relaxed">
                Seu horário foi reservado com sucesso no sistema da Barbearia CLASSIC.
              </p>
            </div>

            {/* Confirmed Ticket Card */}
            <div className="w-full max-w-sm p-6 rounded-xl border border-white/10 bg-luxury-charcoal-dark space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-white/5 pb-2 text-[10px] uppercase tracking-widest text-gray-500">
                <span>Código: {successBooking.id.split('-')[0]}</span>
                <span className="text-green-500 font-semibold">Confirmado</span>
              </div>
              <div className="space-y-3 text-left text-xs">
                <div>
                  <span className="text-gray-500 block uppercase text-[10px]">Cliente</span>
                  <span className="text-white font-medium">{clientName}</span>
                </div>
                <div>
                  <span className="text-gray-500 block uppercase text-[10px]">Serviço</span>
                  <span className="text-white font-medium">{selectedService?.name} (R$ {selectedService ? Number(selectedService.price).toFixed(2) : '0.00'})</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-500 block uppercase text-[10px]">Barbeiro</span>
                    <span className="text-white font-medium">{selectedBarber?.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase text-[10px]">Horário</span>
                    <span className="text-white font-medium">{selectedTime} ({getFormattedDate(selectedDate)})</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 w-full flex flex-col gap-2 max-w-sm">
              <button
                onClick={() => {
                  setStep(1);
                  resetBooking();
                  setSuccessBooking(null);
                }}
                className="w-full text-xs text-gray-500 hover:text-white py-2 font-medium"
              >
                Fazer novo agendamento
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Step Navigation Bar (Prev / Next Buttons) */}
      {step < 4 && (
        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
          <button
            type="button"
            disabled={step === 1}
            onClick={handlePrevStep}
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors disabled:opacity-30 disabled:hover:text-gray-400"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar</span>
          </button>
          
          <button
            type="button"
            onClick={handleNextStep}
            className="btn-gold !py-2.5 !px-5 flex items-center gap-1.5 text-xs"
          >
            <span>Avançar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};
