import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Appointment, Barber } from '../../types';
import { format, parseISO } from 'date-fns';
import { Trash2, CheckCircle, XCircle, Search, Clock } from 'lucide-react';

export const Appointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filtros
  const [search, setSearch] = useState('');
  const [selectedBarberId, setSelectedBarberId] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const loadAppointmentsData = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/appointments');
      setAppointments(res.data.data.appointments);
    } catch (err) {
      console.error('Erro ao carregar agendamentos:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAppointmentsData();

    async function loadBarbers() {
      try {
        const res = await api.get('/barbers');
        setBarbers(res.data.data.barbers);
      } catch (err) {
        console.error('Erro ao carregar barbeiros:', err);
      }
    }
    loadBarbers();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      await api.patch(`/appointments/${id}/status`, { status: newStatus });
      loadAppointmentsData();
    } catch (err) {
      alert('Falha ao atualizar status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja deletar este agendamento permanentemente do histórico?')) return;
    try {
      await api.delete(`/appointments/${id}`);
      loadAppointmentsData();
    } catch (err) {
      alert('Falha ao deletar agendamento.');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <span className="px-2 py-1 text-[10px] uppercase font-semibold rounded bg-yellow-500/10 text-yellow-500">Pendente</span>;
      case 'CONFIRMED':
        return <span className="px-2 py-1 text-[10px] uppercase font-semibold rounded bg-blue-500/10 text-blue-500">Confirmado</span>;
      case 'COMPLETED':
        return <span className="px-2 py-1 text-[10px] uppercase font-semibold rounded bg-green-500/10 text-green-500">Concluído</span>;
      case 'CANCELLED':
        return <span className="px-2 py-1 text-[10px] uppercase font-semibold rounded bg-red-500/10 text-red-500">Cancelado</span>;
      case 'NO_SHOW':
        return <span className="px-2 py-1 text-[10px] uppercase font-semibold rounded bg-gray-500/10 text-gray-500">Falta</span>;
      default:
        return null;
    }
  };

  // Filtragem no Client-side para agilidade
  const filteredAppointments = appointments.filter((app) => {
    const matchesSearch = app.customer.name.toLowerCase().includes(search.toLowerCase()) || 
                          app.customer.phone.includes(search) ||
                          app.service.name.toLowerCase().includes(search.toLowerCase());
    
    const matchesBarber = selectedBarberId ? app.barberId === selectedBarberId : true;
    const matchesStatus = selectedStatus ? app.status === selectedStatus : true;
    
    let matchesDate = true;
    if (selectedDate) {
      const appDateStr = format(parseISO(app.date), 'yyyy-MM-dd');
      matchesDate = appDateStr === selectedDate;
    }

    return matchesSearch && matchesBarber && matchesStatus && matchesDate;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Agendamentos</h1>
        <p className="text-gray-500 text-xs mt-1">Lista completa de atendimentos e históricos registrados.</p>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-luxury-charcoal/40 p-4 border border-white/5 rounded-xl">
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10 !py-2.5 text-xs"
            placeholder="Buscar por cliente, serviço..."
          />
        </div>

        {/* Barber select */}
        <select
          value={selectedBarberId}
          onChange={(e) => setSelectedBarberId(e.target.value)}
          className="input-field !py-2.5 text-xs bg-luxury-charcoal"
        >
          <option value="">Todos os Barbeiros</option>
          {barbers.map(b => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>

        {/* Status select */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="input-field !py-2.5 text-xs bg-luxury-charcoal"
        >
          <option value="">Todos os Status</option>
          <option value="CONFIRMED">Confirmado</option>
          <option value="COMPLETED">Concluído</option>
          <option value="CANCELLED">Cancelado</option>
          <option value="NO_SHOW">Falta (No-Show)</option>
        </select>

        {/* Date input */}
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="input-field !py-2.5 text-xs"
        />

      </div>

      {/* Grid Table */}
      <div className="glass-card p-6">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 uppercase tracking-wider text-[10px] font-semibold">
                  <th className="py-3 px-4">Cliente</th>
                  <th className="py-3 px-4">Serviço</th>
                  <th className="py-3 px-4">Barbeiro</th>
                  <th className="py-3 px-4">Data / Hora</th>
                  <th className="py-3 px-4">Valor</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-500 italic">
                      Nenhum agendamento encontrado para os filtros selecionados.
                    </td>
                  </tr>
                ) : (
                  filteredAppointments.map((app) => (
                    <tr key={app.id} className="border-b border-white/5 hover:bg-luxury-charcoal/20 transition-colors">
                      <td className="py-3 px-4">
                        <span className="font-semibold text-white block">{app.customer.name}</span>
                        <span className="text-[10px] text-gray-500">{app.customer.phone}</span>
                      </td>
                      <td className="py-3 px-4">{app.service.name}</td>
                      <td className="py-3 px-4">{app.barber.name.split(' ')[0]}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-luxury-gold" />
                          <span>{format(parseISO(app.date), 'dd/MM/yyyy')} às {app.startTime}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-luxury-gold font-semibold">R$ {Number(app.service.price).toFixed(2)}</td>
                      <td className="py-3 px-4">{getStatusBadge(app.status)}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-2">
                          {app.status === 'CONFIRMED' && (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(app.id, 'COMPLETED')}
                                className="text-green-500 hover:text-green-400 p-1"
                                title="Concluir"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(app.id, 'CANCELLED')}
                                className="text-red-400 hover:text-red-300 p-1"
                                title="Cancelar"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => handleDelete(app.id)}
                            className="text-gray-500 hover:text-red-500 p-1"
                            title="Deletar Histórico"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
