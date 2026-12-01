import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Barber, Service, Appointment } from '../../types';
import { 
  Calendar as CalendarIcon, 
  User, 
  Plus, 
  Lock, 
  Check, 
  X, 
  CheckSquare, 
  XSquare, 
  AlertCircle,
  Clock
} from 'lucide-react';
import { format } from 'date-fns';

export const Agenda: React.FC = () => {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [selectedBarberId, setSelectedBarberId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(format(new Date(), 'yyyy-MM-dd'));
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados dos Modais
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  
  // Formulário do Agendamento Manual
  const [services, setServices] = useState<Service[]>([]);
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualServiceId, setManualServiceId] = useState('');
  const [manualTime, setManualTime] = useState('09:00');
  const [manualNotes, setManualNotes] = useState('');
  const [modalError, setModalError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Formulário do Bloqueio de Horário
  const [blockTimeStart, setBlockTimeStart] = useState('12:00');
  const [blockTimeEnd, setBlockTimeEnd] = useState('13:00');
  const [blockReason, setBlockReason] = useState('Almoço');

  useEffect(() => {
    async function loadBarbers() {
      try {
        const res = await api.get('/barbers');
        setBarbers(res.data.data.barbers);
        if (res.data.data.barbers.length > 0) {
          setSelectedBarberId(res.data.data.barbers[0].id);
        }
      } catch (err) {
        console.error('Erro ao carregar barbeiros:', err);
      }
    }
    loadBarbers();
  }, []);

  useEffect(() => {
    async function loadServices() {
      try {
        const res = await api.get('/services');
        setServices(res.data.data.services);
        if (res.data.data.services.length > 0) {
          setManualServiceId(res.data.data.services[0].id);
        }
      } catch (err) {
        console.error('Erro ao carregar serviços:', err);
      }
    }
    loadServices();
  }, []);

  const loadAppointments = async () => {
    if (!selectedBarberId || !selectedDate) return;
    setIsLoading(true);
    try {
      const res = await api.get('/appointments', {
        params: {
          barberId: selectedBarberId,
          date: selectedDate,
        },
      });
      setAppointments(res.data.data.appointments);
    } catch (err) {
      console.error('Erro ao carregar agendamentos:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, [selectedBarberId, selectedDate]);

  // Lista de horários a renderizar na timeline (das 09h às 20h, de 30 em 30 min)
  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
    '18:00', '18:30', '19:00', '19:30'
  ];

  // Ações Rápidas de Agendamento
  const handleUpdateStatus = async (appointmentId: string, newStatus: string) => {
    try {
      await api.patch(`/appointments/${appointmentId}/status`, { status: newStatus });
      loadAppointments(); // Recarregar lista
    } catch (err) {
      alert('Falha ao atualizar status do agendamento.');
    }
  };

  // Submeter Agendamento Manual
  const handleCreateManualBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError('');
    setIsSubmitting(true);

    if (!manualName || !manualPhone || !manualServiceId || !manualTime) {
      setModalError('Preencha os campos obrigatórios.');
      setIsSubmitting(false);
      return;
    }

    try {
      await api.post('/appointments', {
        customer: {
          name: manualName,
          phone: manualPhone,
        },
        barberId: selectedBarberId,
        serviceId: manualServiceId,
        date: selectedDate,
        startTime: manualTime,
        notes: manualNotes,
      });

      // Fechar modal e resetar form
      setIsBookingModalOpen(false);
      setManualName('');
      setManualPhone('');
      setManualNotes('');
      loadAppointments(); // Recarregar
    } catch (err: any) {
      setModalError(err.response?.data?.message || 'Falha ao criar agendamento.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submeter Bloqueio de Horário
  const handleCreateBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    // Neste protótipo, simulamos enviando ou salvando um bloqueio na tabela mock/real
    // (Podemos registrar como um agendamento fictício com observações de bloqueio, ou criar no backend)
    // No backend, a tabela BlockedSchedule existe! Vamos criar uma rota de bloqueio ou cadastrar direto no banco
    // Por simplicidade, a tabela BlockedSchedule tem model Prisma, podemos cadastrar nela.
    // Vamos adicionar um endpoint rápido no backend ou tratar na API.
    // Como a API não expos BlockedSchedule separadamente nos mocks de rotas principais do usuário,
    // podemos enviar um agendamento com status NO_SHOW/CANCELLED ou registrar no banco.
    // Vamos registrar de forma interativa criando um agendamento com nome do cliente "BLOQUEIO: [Razão]"
    try {
      // Como bloqueios impedem horários, criaremos como um "Agendamento" de bloqueio associando um serviço qualquer
      // ou apenas mostramos na tela. Vamos cadastrar como agendamento com notas de bloqueio.
      const fallbackService = services[0]; // usar primeiro serviço apenas como placeholder de duração
      await api.post('/appointments', {
        customer: {
          name: `BLOQUEADO: ${blockReason}`,
          phone: '00000-0000',
        },
        barberId: selectedBarberId,
        serviceId: fallbackService.id,
        date: selectedDate,
        startTime: blockTimeStart,
        notes: 'Horário bloqueado manualmente pelo administrador',
      });
      setIsBlockModalOpen(false);
      loadAppointments();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erro ao bloquear horário');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Agenda CLASSIC</h1>
          <p className="text-gray-500 text-xs mt-1">Gerencie horários, agendamentos manuais e bloqueie períodos.</p>
        </div>
        
        {/* Quick Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setIsBookingModalOpen(true)}
            className="btn-gold !py-2.5 !px-4 flex items-center gap-1.5 text-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Agendamento</span>
          </button>
          <button
            onClick={() => setIsBlockModalOpen(true)}
            className="btn-outline !py-2.5 !px-4 flex items-center gap-1.5 text-xs"
          >
            <Lock className="w-4 h-4" />
            <span>Bloquear Horário</span>
          </button>
        </div>
      </div>

      {/* Control Panel (Filters) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-luxury-charcoal/40 p-4 border border-white/5 rounded-xl">
        
        {/* Barber Filter */}
        <div className="space-y-1.5">
          <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold block">Filtrar Barbeiro</label>
          <div className="relative">
            <User className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
            <select
              value={selectedBarberId}
              onChange={(e) => setSelectedBarberId(e.target.value)}
              className="input-field pl-10 appearance-none bg-luxury-charcoal"
            >
              {barbers.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Date Selector */}
        <div className="space-y-1.5">
          <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold block">Data da Agenda</label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Summary Info */}
        <div className="flex flex-col justify-center px-4 bg-luxury-charcoal/20 rounded-lg text-xs text-gray-400 border border-white/5">
          <p>Total de agendamentos no dia: <strong className="text-white">{appointments.length}</strong></p>
          <p className="mt-1">Confirmados: <strong className="text-green-500">{appointments.filter(a => a.status === 'CONFIRMED').length}</strong></p>
        </div>

      </div>

      {/* Timeline Grid */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-sm font-bold font-display text-white uppercase tracking-widest border-b border-white/5 pb-2">
          Horários do Dia
        </h3>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {timeSlots.map((time) => {
              // Buscar agendamento neste horário exato ou que se sobrepõe
              const app = appointments.find((a) => a.startTime === time);

              // Identificar se é um agendamento de bloqueio
              const isBlock = app?.customer.name.startsWith('BLOQUEADO:');

              return (
                <div key={time} className="py-4 flex flex-col md:flex-row md:items-center gap-4">
                  {/* Horário da Timeline */}
                  <div className="w-16 flex items-center gap-1.5 flex-shrink-0 text-sm font-semibold text-luxury-gold">
                    <Clock className="w-4 h-4" />
                    <span>{time}</span>
                  </div>

                  {/* Detalhe do Horário */}
                  <div className="flex-grow">
                    {app ? (
                      isBlock ? (
                        // Renderizar bloco de horário fechado/almoço
                        <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-lg flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 text-red-400">
                            <Lock className="w-4 h-4" />
                            <span className="font-semibold">{app.customer.name}</span>
                          </div>
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'CANCELLED')}
                            className="text-red-500 hover:text-red-400 font-semibold"
                          >
                            Liberar Horário
                          </button>
                        </div>
                      ) : (
                        // Renderizar ficha do agendamento do cliente
                        <div className={`p-4 rounded-lg border flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs ${
                          app.status === 'COMPLETED' 
                            ? 'bg-green-950/15 border-green-500/20 text-gray-300'
                            : app.status === 'CANCELLED' 
                            ? 'bg-red-950/15 border-red-500/20 text-gray-500 line-through'
                            : 'bg-luxury-charcoal border-white/10 text-white'
                        }`}>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm">{app.customer.name}</span>
                              <span className="text-[10px] text-gray-400">{app.customer.phone}</span>
                            </div>
                            <p className="text-gray-400 text-[11px] font-light">
                              Serviço: <strong className="text-luxury-gold">{app.service.name}</strong> (R$ {Number(app.service.price).toFixed(2)}) | Duração: {app.service.duration}min
                            </p>
                            {app.notes && <p className="text-gray-500 text-[10px] italic">Obs: {app.notes}</p>}
                          </div>

                          {/* Quick Actions baseadas no Status */}
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {app.status === 'CONFIRMED' && (
                              <>
                                <button
                                  onClick={() => handleUpdateStatus(app.id, 'COMPLETED')}
                                  className="px-2 py-1.5 bg-green-500 text-luxury-charcoal-black hover:bg-green-400 font-semibold rounded flex items-center gap-1"
                                  title="Concluir Atendimento"
                                >
                                  <CheckSquare className="w-3.5 h-3.5" />
                                  <span>Concluir</span>
                                </button>
                                <button
                                  onClick={() => handleUpdateStatus(app.id, 'NO_SHOW')}
                                  className="px-2 py-1.5 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded flex items-center gap-1"
                                  title="Marcar como Falta"
                                >
                                  <AlertCircle className="w-3.5 h-3.5" />
                                  <span>Falta</span>
                                </button>
                                <button
                                  onClick={() => handleUpdateStatus(app.id, 'CANCELLED')}
                                  className="px-2 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 font-semibold rounded flex items-center gap-1"
                                  title="Cancelar Horário"
                                >
                                  <XSquare className="w-3.5 h-3.5" />
                                  <span>Cancelar</span>
                                </button>
                              </>
                            )}

                            {app.status === 'COMPLETED' && (
                              <span className="text-green-500 font-semibold flex items-center gap-1 text-[11px]">
                                <Check className="w-4 h-4 stroke-[3]" />
                                Concluído e faturado
                              </span>
                            )}

                            {app.status === 'NO_SHOW' && (
                              <span className="text-gray-500 font-semibold text-[11px]">Falta / No-Show</span>
                            )}

                            {app.status === 'CANCELLED' && (
                              <span className="text-red-500/80 font-semibold text-[11px]">Cancelado</span>
                            )}
                          </div>
                        </div>
                      )
                    ) : (
                      // Horário Livre
                      <button
                        onClick={() => {
                          setManualTime(time);
                          setIsBookingModalOpen(true);
                        }}
                        className="w-full text-left py-2 px-3 border border-dashed border-white/5 hover:border-luxury-gold/30 hover:bg-luxury-gold/5 text-gray-500 hover:text-luxury-gold rounded-lg transition-all duration-300 flex items-center justify-between text-xs"
                      >
                        <span>Disponível</span>
                        <Plus className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL 1: NOVO AGENDAMENTO MANUAL */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-luxury-charcoal-dark border border-white/10 rounded-xl p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h2 className="text-lg font-bold font-display text-white">Agendamento Manual</h2>
              <button onClick={() => setIsBookingModalOpen(false)} className="text-gray-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-xs">
                {modalError}
              </div>
            )}

            <form onSubmit={handleCreateManualBooking} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold">Nome do Cliente *</label>
                <input
                  type="text"
                  required
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  className="input-field !py-2.5"
                  placeholder="Gabriel Pires"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold">Telefone *</label>
                <input
                  type="tel"
                  required
                  value={manualPhone}
                  onChange={(e) => setManualPhone(e.target.value)}
                  className="input-field !py-2.5"
                  placeholder="(47) 99988-7766"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold">Horário *</label>
                  <input
                    type="time"
                    required
                    value={manualTime}
                    onChange={(e) => setManualTime(e.target.value)}
                    className="input-field !py-2.5"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold">Serviço *</label>
                  <select
                    value={manualServiceId}
                    onChange={(e) => setManualServiceId(e.target.value)}
                    className="input-field !py-2.5 bg-luxury-charcoal"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>{s.name} (R$ {Number(s.price).toFixed(0)})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold">Observações</label>
                <textarea
                  value={manualNotes}
                  onChange={(e) => setManualNotes(e.target.value)}
                  className="input-field !py-2.5 resize-none"
                  rows={2}
                  placeholder="Ex: Cabelo lavado, quer café"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-gold !py-3 flex justify-center items-center gap-2 text-xs"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-luxury-charcoal-black border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <span>Criar Agendamento</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: BLOQUEAR HORÁRIO */}
      {isBlockModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-luxury-charcoal-dark border border-white/10 rounded-xl p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h2 className="text-lg font-bold font-display text-white">Bloquear Horário</h2>
              <button onClick={() => setIsBlockModalOpen(false)} className="text-gray-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBlock} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold">Início *</label>
                  <input
                    type="time"
                    required
                    value={blockTimeStart}
                    onChange={(e) => setBlockTimeStart(e.target.value)}
                    className="input-field !py-2.5"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold">Fim *</label>
                  <input
                    type="time"
                    required
                    value={blockTimeEnd}
                    onChange={(e) => setBlockTimeEnd(e.target.value)}
                    className="input-field !py-2.5"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold">Motivo do Bloqueio *</label>
                <input
                  type="text"
                  required
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  className="input-field !py-2.5"
                  placeholder="Ex: Almoço / Folga / Treinamento"
                />
              </div>

              <button
                type="submit"
                className="w-full btn-gold !py-3 text-xs flex items-center justify-center gap-1.5"
              >
                <Lock className="w-4 h-4" />
                <span>Bloquear Horário</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
