import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Transaction } from '../../types';
import { Plus, X, ArrowUpRight, ArrowDownRight, Landmark } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export const Financial: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados do Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [type, setType] = useState<'INCOME' | 'EXPENSE'>('EXPENSE');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<number>(0);
  const [date, setDate] = useState<string>(format(new Date(), 'yyyy-MM-dd'));
  const [modalError, setModalError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filtros
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [filterType, setFilterType] = useState('');

  const loadTransactions = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/financial/transactions', {
        params: {
          startDate: startDate || undefined,
          endDate: endDate || undefined,
          type: filterType || undefined,
        },
      });
      setTransactions(res.data.data.transactions);
    } catch (err) {
      console.error('Erro ao carregar lançamentos financeiros:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, [startDate, endDate, filterType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError('');
    setIsSubmitting(true);

    if (!description.trim() || amount <= 0) {
      setModalError('Preencha os campos obrigatórios com valores positivos.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Ajustar data do input para ISO string
      const isoDate = new Date(date).toISOString();

      await api.post('/financial/transactions', {
        type,
        description,
        amount,
        date: isoDate,
      });

      setIsModalOpen(false);
      setDescription('');
      setAmount(0);
      loadTransactions();
    } catch (err: any) {
      setModalError(err.response?.data?.message || 'Falha ao salvar lançamento.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Agregar totais rápidos da listagem filtrada
  const totalIncome = transactions
    .filter(t => t.type === 'INCOME')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const totalExpense = transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const netBalance = totalIncome - totalExpense;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Financeiro</h1>
          <p className="text-gray-500 text-xs mt-1">Fluxo de caixa de receitas e despesas registradas na barbearia.</p>
        </div>
        <button
          onClick={() => {
            setType('EXPENSE');
            setIsModalOpen(true);
          }}
          className="btn-gold !py-2.5 !px-4 flex items-center gap-1.5 text-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Lançamento</span>
        </button>
      </div>

      {/* Resumo Rápido da Seleção */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-widest block">Receitas</span>
            <span className="text-lg font-bold text-green-500 block mt-0.5">R$ {totalIncome.toFixed(2)}</span>
          </div>
          <ArrowUpRight className="w-8 h-8 text-green-500 bg-green-500/10 p-1.5 rounded-full" />
        </div>

        <div className="glass-card p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-widest block">Despesas</span>
            <span className="text-lg font-bold text-red-500 block mt-0.5">R$ {totalExpense.toFixed(2)}</span>
          </div>
          <ArrowDownRight className="w-8 h-8 text-red-500 bg-red-500/10 p-1.5 rounded-full" />
        </div>

        <div className="glass-card p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-widest block">Saldo Líquido</span>
            <span className={`text-lg font-bold block mt-0.5 ${netBalance >= 0 ? 'text-white' : 'text-red-500'}`}>
              R$ {netBalance.toFixed(2)}
            </span>
          </div>
          <Landmark className="w-8 h-8 text-luxury-gold bg-luxury-gold/10 p-1.5 rounded-full" />
        </div>
      </div>

      {/* Control Panel (Filtros) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-luxury-charcoal/40 p-4 border border-white/5 rounded-xl">
        
        {/* Date Start */}
        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-semibold uppercase block">Data Inicial</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="input-field !py-2 !text-xs"
          />
        </div>

        {/* Date End */}
        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-semibold uppercase block">Data Final</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="input-field !py-2 !text-xs"
          />
        </div>

        {/* Type Select */}
        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-semibold uppercase block">Tipo de Lançamento</label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="input-field !py-2 !text-xs bg-luxury-charcoal"
          >
            <option value="">Todos</option>
            <option value="INCOME">Receita (Entradas)</option>
            <option value="EXPENSE">Despesa (Saídas)</option>
          </select>
        </div>

      </div>

      {/* Grid Table */}
      <div className="glass-card p-6">
        <h3 className="text-xs uppercase tracking-widest text-white font-bold font-display mb-4">Registro de Transações</h3>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 uppercase tracking-wider text-[10px] font-semibold">
                  <th className="py-3 px-4">Descrição</th>
                  <th className="py-3 px-4">Data Lançamento</th>
                  <th className="py-3 px-4">Tipo</th>
                  <th className="py-3 px-4 text-right">Valor</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-gray-500 italic">
                      Nenhuma transação encontrada no período.
                    </td>
                  </tr>
                ) : (
                  transactions.map((t) => (
                    <tr key={t.id} className="border-b border-white/5 hover:bg-luxury-charcoal/20 transition-colors">
                      <td className="py-3 px-4">
                        <span className="font-semibold text-white block">{t.description}</span>
                        {t.appointment && (
                          <span className="text-[10px] text-gray-500">Agendamento ID: {t.appointmentId?.split('-')[0]}</span>
                        )}
                      </td>
                      <td className="py-3 px-4">{format(parseISO(t.date), 'dd/MM/yyyy')}</td>
                      <td className="py-3 px-4">
                        {t.type === 'INCOME' ? (
                          <span className="px-2 py-0.5 text-[9px] uppercase font-bold rounded bg-green-500/10 text-green-500">Receita</span>
                        ) : (
                          <span className="px-2 py-0.5 text-[9px] uppercase font-bold rounded bg-red-500/10 text-red-400">Despesa</span>
                        )}
                      </td>
                      <td className={`py-3 px-4 text-right font-bold text-sm ${t.type === 'INCOME' ? 'text-green-500' : 'text-red-400'}`}>
                        {t.type === 'INCOME' ? '+' : '-'} R$ {Number(t.amount).toFixed(2)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* CREATE TRANSACTION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-luxury-charcoal-dark border border-white/10 rounded-xl p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h2 className="text-lg font-bold font-display text-white">Registrar Transação</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-xs">
                {modalError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold block">Tipo de Lançamento</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setType('INCOME')}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      type === 'INCOME'
                        ? 'bg-green-500 border-green-500 text-luxury-charcoal-black'
                        : 'border-white/5 bg-luxury-charcoal/20 text-gray-400 hover:text-white'
                    }`}
                  >
                    Receita (Entrada)
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('EXPENSE')}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      type === 'EXPENSE'
                        ? 'bg-red-500 border-red-500 text-luxury-charcoal-black'
                        : 'border-white/5 bg-luxury-charcoal/20 text-gray-400 hover:text-white'
                    }`}
                  >
                    Despesa (Saída)
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold">Descrição *</label>
                <input
                  type="text"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="input-field !py-2.5"
                  placeholder="Ex: Aluguel da sala / Compra de pomadas"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold">Valor (R$) *</label>
                  <input
                    type="number"
                    required
                    min={0.01}
                    step={0.01}
                    value={amount || ''}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="input-field !py-2.5"
                    placeholder="100.00"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold">Data *</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="input-field !py-2.5"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-gold !py-3 text-xs"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-luxury-charcoal-black border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <span>Registrar Lançamento</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
