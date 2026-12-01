import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Customer } from '../../types';
import { Search, User, X, Edit, Trash2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [selectedDetails, setSelectedDetails] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [search, setSearch] = useState('');

  // Estados de Edição
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editNotes, setEditNotes] = useState('');
  const [editEmail, setEditEmail] = useState('');

  const loadCustomers = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/customers');
      setCustomers(res.data.data.customers);
    } catch (err) {
      console.error('Erro ao carregar clientes:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadDetails = async (id: string) => {
    setIsDetailsLoading(true);
    setSelectedCustomerId(id);
    try {
      const res = await api.get(`/customers/${id}`);
      setSelectedDetails(res.data.data.customer);
      setEditNotes(res.data.data.customer.notes || '');
      setEditEmail(res.data.data.customer.email || '');
    } catch (err) {
      console.error('Erro ao carregar detalhes do cliente:', err);
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const handleUpdateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomerId) return;

    try {
      await api.put(`/customers/${selectedCustomerId}`, {
        notes: editNotes,
        email: editEmail,
      });
      setIsEditOpen(false);
      loadDetails(selectedCustomerId);
      loadCustomers(); // Atualizar lista principal
    } catch (err) {
      alert('Falha ao atualizar observações do cliente.');
    }
  };

  const handleDeleteCustomer = async (id: string) => {
    if (!window.confirm('Excluir este cliente apagará seu histórico de fidelidade e agendamentos. Deseja prosseguir?')) return;
    try {
      await api.delete(`/customers/${id}`);
      setSelectedCustomerId(null);
      setSelectedDetails(null);
      loadCustomers();
    } catch (err) {
      alert('Falha ao excluir cliente.');
    }
  };

  const filteredCustomers = customers.filter((c) => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search) || 
    (c.email && c.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Clientes (CRM)</h1>
        <p className="text-gray-500 text-xs mt-1">Gerencie a carteira de clientes, preferências e histórico de fidelidade.</p>
      </div>

      {/* Control Panel */}
      <div className="flex gap-4 items-center bg-luxury-charcoal/40 p-4 border border-white/5 rounded-xl">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10 !py-2.5 text-xs"
            placeholder="Pesquisar por nome, telefone ou e-mail..."
          />
        </div>
      </div>

      {/* Main Grid: List left, Details right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Customer List Column */}
        <div className="glass-card p-6 lg:col-span-2 space-y-4">
          <h3 className="text-xs uppercase tracking-widest text-white font-bold font-display">Carteira de Clientes</h3>
          
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-gray-500 uppercase tracking-wider text-[10px] font-semibold">
                    <th className="py-3 px-4">Nome</th>
                    <th className="py-3 px-4">Telefone</th>
                    <th className="py-3 px-4">Fidelidade</th>
                    <th className="py-3 px-4">Última Visita</th>
                    <th className="py-3 px-4 text-center">Ficha</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-500 italic">
                        Nenhum cliente cadastrado ou encontrado.
                      </td>
                    </tr>
                  ) : (
                    filteredCustomers.map((c) => (
                      <tr 
                        key={c.id} 
                        onClick={() => loadDetails(c.id)}
                        className={`border-b border-white/5 hover:bg-luxury-charcoal/20 transition-colors cursor-pointer ${
                          selectedCustomerId === c.id ? 'bg-luxury-gold/5 border-l-2 border-l-luxury-gold' : ''
                        }`}
                      >
                        <td className="py-3 px-4 font-semibold text-white">{c.name}</td>
                        <td className="py-3 px-4">{c.phone}</td>
                        <td className="py-3 px-4 text-luxury-gold font-semibold">{c.points} pts</td>
                        <td className="py-3 px-4">
                          {c.lastVisit ? format(parseISO(c.lastVisit), 'dd/MM/yyyy') : 'Nunca'}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              loadDetails(c.id);
                            }}
                            className="text-luxury-gold hover:text-white transition-colors"
                          >
                            Ver Perfil
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Customer Details Drawer Column */}
        <div className="lg:col-span-1">
          {selectedCustomerId ? (
            isDetailsLoading || !selectedDetails ? (
              <div className="glass-card p-6 flex flex-col items-center justify-center h-96">
                <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
                <span className="text-xs text-gray-500 mt-3">Buscando histórico...</span>
              </div>
            ) : (
              <div className="glass-card p-6 space-y-6 animate-fade-in relative">
                
                {/* Header Profile */}
                <div className="flex justify-between items-start border-b border-white/5 pb-4">
                  <div className="flex gap-3 items-center">
                    <div className="w-12 h-12 rounded-full bg-luxury-gold/15 border border-luxury-gold/25 flex items-center justify-center text-luxury-gold font-bold text-lg">
                      {selectedDetails.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-white font-bold font-display text-base leading-tight">{selectedDetails.name}</h4>
                      <span className="text-[10px] text-gray-500">{selectedDetails.phone}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedCustomerId(null)}
                    className="text-gray-500 hover:text-white p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Edit Form / Details Section */}
                {isEditOpen ? (
                  <form onSubmit={handleUpdateCustomer} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-gray-400 font-semibold">E-mail</label>
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="input-field !py-2 !text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-gray-400 font-semibold">Notas de Preferência (CRM)</label>
                      <textarea
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        className="input-field !py-2 !text-xs resize-none"
                        rows={3}
                      />
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="btn-gold !py-1.5 !px-3 text-xs">Salvar</button>
                      <button 
                        type="button" 
                        onClick={() => setIsEditOpen(false)}
                        className="btn-outline !py-1.5 !px-3 text-xs"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4 text-xs font-light text-gray-400">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-500 block">Observações do Barbeiro</span>
                        <p className="text-white mt-1 italic">
                          {selectedDetails.notes || 'Sem observações ou preferências cadastradas.'}
                        </p>
                      </div>
                      <button 
                        onClick={() => setIsEditOpen(true)}
                        className="text-luxury-gold hover:text-white p-1"
                        title="Editar Observações"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {selectedDetails.email && (
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-500 block">E-mail</span>
                        <span className="text-white font-medium">{selectedDetails.email}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* KPI Metrics */}
                <div className="grid grid-cols-3 gap-2 bg-luxury-charcoal/20 p-3 rounded-lg border border-white/5">
                  <div className="text-center">
                    <span className="text-[9px] uppercase text-gray-500 block">Cortes</span>
                    <strong className="text-white text-sm font-display block mt-0.5">{selectedDetails.crmSummary.completedAppointmentsCount}</strong>
                  </div>
                  <div className="text-center border-x border-white/5">
                    <span className="text-[9px] uppercase text-gray-500 block">Total Gasto</span>
                    <strong className="text-luxury-gold text-sm font-display block mt-0.5">R$ {selectedDetails.crmSummary.totalSpent.toFixed(0)}</strong>
                  </div>
                  <div className="text-center">
                    <span className="text-[9px] uppercase text-gray-500 block">Pontos</span>
                    <strong className="text-luxury-gold text-sm font-display block mt-0.5">{selectedDetails.points}</strong>
                  </div>
                </div>

                {/* History list */}
                <div className="space-y-3">
                  <h5 className="text-[10px] uppercase tracking-widest text-white font-bold border-b border-white/5 pb-1">Histórico Recente</h5>
                  <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                    {selectedDetails.appointments.length === 0 ? (
                      <p className="text-gray-500 text-[10px] italic">Sem agendamentos registrados.</p>
                    ) : (
                      selectedDetails.appointments.slice(0, 4).map((app: any) => (
                        <div key={app.id} className="flex justify-between items-center text-[10px] bg-luxury-charcoal/10 p-2 rounded border border-white/5">
                          <div>
                            <span className="text-white font-medium">{app.service.name}</span>
                            <p className="text-gray-500 text-[9px]">{format(parseISO(app.date), 'dd/MM/yyyy')} com {app.barber.name.split(' ')[0]}</p>
                          </div>
                          <span className={`px-1.5 py-0.5 rounded text-[8px] uppercase font-semibold ${
                            app.status === 'COMPLETED' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {app.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px]">
                  <span className="text-gray-500">Membro desde: {format(parseISO(selectedDetails.createdAt), 'dd/MM/yyyy')}</span>
                  <button 
                    onClick={() => handleDeleteCustomer(selectedDetails.id)}
                    className="text-red-400 hover:text-red-300 flex items-center gap-1 font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Excluir</span>
                  </button>
                </div>

              </div>
            )
          ) : (
            <div className="glass-card p-8 text-center text-gray-500 italic h-96 flex flex-col justify-center items-center gap-3">
              <User className="w-10 h-10 text-gray-600" />
              <p className="text-xs">Selecione um cliente para visualizar sua ficha completa de CRM, extrato de fidelidade e histórico financeiro.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
