import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Customer } from '../../types';
import { Search, Award, Plus, Minus, X, AwardIcon } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export const Loyalty: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [selectedDetails, setSelectedDetails] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [search, setSearch] = useState('');

  // Modais de Ajuste de Pontos
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'ADD' | 'REDEEM'>('ADD');
  const [pointsInput, setPointsInput] = useState<number>(10);
  const [reasonInput, setReasonInput] = useState('Bônus de indicação de amigo');
  const [modalError, setModalError] = useState('');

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
      const res = await api.get(`/loyalty/${id}`);
      setSelectedDetails(res.data.data);
    } catch (err) {
      console.error('Erro ao carregar detalhes de pontos:', err);
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const handleAdjustPoints = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError('');
    if (!selectedCustomerId || pointsInput <= 0 || !reasonInput.trim()) {
      setModalError('Preencha os campos obrigatórios com valores válidos.');
      return;
    }

    try {
      const path = modalType === 'ADD' ? 'add' : 'redeem';
      await api.post(`/loyalty/${selectedCustomerId}/${path}`, {
        points: pointsInput,
        description: reasonInput,
      });

      setIsModalOpen(false);
      loadDetails(selectedCustomerId); // Atualizar ficha
      loadCustomers(); // Atualizar lista
    } catch (err: any) {
      setModalError(err.response?.data?.message || 'Falha ao ajustar pontos de fidelidade.');
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Fidelidade CLASSIC</h1>
        <p className="text-gray-500 text-xs mt-1">Gerencie saldos de pontos e benefícios dos clientes.</p>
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
            placeholder="Buscar por cliente, telefone..."
          />
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Customer List Column */}
        <div className="glass-card p-6 lg:col-span-2 space-y-4">
          <h3 className="text-xs uppercase tracking-widest text-white font-bold font-display">Saldos dos Clientes</h3>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-gray-500 uppercase tracking-wider text-[10px] font-semibold">
                    <th className="py-3 px-4">Nome do Cliente</th>
                    <th className="py-3 px-4">Contato</th>
                    <th className="py-3 px-4 text-center">Pontos Totais</th>
                    <th className="py-3 px-4 text-center">Extrato</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-gray-500 italic">
                        Nenhum cliente com pontos no clube de fidelidade.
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
                        <td className="py-3 px-4 text-gray-400">{c.phone}</td>
                        <td className="py-3 px-4 text-center text-luxury-gold font-bold text-sm">{c.points} pts</td>
                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              loadDetails(c.id);
                            }}
                            className="text-luxury-gold hover:text-white transition-colors"
                          >
                            Ver Extrato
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

        {/* Extrato Details Column */}
        <div className="lg:col-span-1">
          {selectedCustomerId ? (
            isDetailsLoading || !selectedDetails ? (
              <div className="glass-card p-6 flex flex-col items-center justify-center h-96">
                <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
                <span className="text-xs text-gray-500 mt-3">Carregando extrato...</span>
              </div>
            ) : (
              <div className="glass-card p-6 space-y-6 animate-fade-in">
                
                {/* Header Extrato */}
                <div className="flex justify-between items-start border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2">
                    <AwardIcon className="w-5 h-5 text-luxury-gold" />
                    <div>
                      <h4 className="text-white font-bold font-display text-sm">Extrato de Fidelidade</h4>
                      <span className="text-[10px] text-gray-500">Saldo Atual: <strong className="text-luxury-gold">{selectedDetails.points} pts</strong></span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedCustomerId(null)}
                    className="text-gray-500 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Pontos quick adjustments */}
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setModalType('ADD');
                      setPointsInput(10);
                      setReasonInput('Bônus de indicação de amigo');
                      setModalError('');
                      setIsModalOpen(true);
                    }}
                    className="flex-grow py-2 bg-green-500/10 border border-green-500/20 text-green-500 hover:bg-green-500/20 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Lançar Pontos</span>
                  </button>
                  <button
                    onClick={() => {
                      setModalType('REDEEM');
                      setPointsInput(10);
                      setReasonInput('Resgate de brinde CLASSIC');
                      setModalError('');
                      setIsModalOpen(true);
                    }}
                    className="flex-grow py-2 bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Minus className="w-4 h-4" />
                    <span>Resgatar Pontos</span>
                  </button>
                </div>

                {/* Extrato Logs */}
                <div className="space-y-3">
                  <h5 className="text-[10px] uppercase tracking-widest text-white font-bold border-b border-white/5 pb-1">Histórico de Transações</h5>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {selectedDetails.transactions.length === 0 ? (
                      <p className="text-gray-500 text-[10px] italic py-2">Sem movimentações de fidelidade registradas.</p>
                    ) : (
                      selectedDetails.transactions.map((t: any) => (
                        <div key={t.id} className="flex justify-between items-center text-[10px] bg-luxury-charcoal/10 p-2.5 rounded border border-white/5">
                          <div className="overflow-hidden pr-2">
                            <span className="text-white font-medium block truncate">{t.description}</span>
                            <p className="text-gray-500 text-[8px]">{format(parseISO(t.createdAt), 'dd/MM/yyyy HH:mm')}</p>
                          </div>
                          <span className={`font-bold text-xs ${t.points >= 0 ? 'text-green-500' : 'text-red-400'}`}>
                            {t.points >= 0 ? `+${t.points}` : t.points}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            )
          ) : (
            <div className="glass-card p-8 text-center text-gray-500 italic h-96 flex flex-col justify-center items-center gap-3">
              <Award className="w-10 h-10 text-gray-600 animate-pulse" />
              <p className="text-xs">Selecione um cliente ao lado para ver o extrato de fidelidade e realizar ajustes manuais de acúmulo ou resgate.</p>
            </div>
          )}
        </div>

      </div>

      {/* ADJUST POINTS MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-luxury-charcoal-dark border border-white/10 rounded-xl p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h2 className="text-lg font-bold font-display text-white">
                {modalType === 'ADD' ? 'Lançar Pontos' : 'Resgatar Pontos'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-xs">
                {modalError}
              </div>
            )}

            <form onSubmit={handleAdjustPoints} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold block">Quantidade de Pontos *</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={pointsInput || ''}
                  onChange={(e) => setPointsInput(Number(e.target.value))}
                  className="input-field !py-2.5"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold block">Motivo / Descrição *</label>
                <input
                  type="text"
                  required
                  value={reasonInput}
                  onChange={(e) => setReasonInput(e.target.value)}
                  className="input-field !py-2.5"
                  placeholder="Ex: Resgate de Pomada Mate"
                />
              </div>

              <button
                type="submit"
                className={`w-full font-bold py-3 rounded-lg text-xs uppercase tracking-wider transition-all duration-300 ${
                  modalType === 'ADD'
                    ? 'bg-green-500 text-luxury-charcoal-black hover:bg-green-400'
                    : 'bg-red-500 text-luxury-charcoal-black hover:bg-red-400'
                }`}
              >
                {modalType === 'ADD' ? 'Confirmar Acúmulo' : 'Confirmar Resgate'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
