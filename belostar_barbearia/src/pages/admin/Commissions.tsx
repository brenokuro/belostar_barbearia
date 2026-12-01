import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { format, parseISO } from 'date-fns';
import { User } from 'lucide-react';

export const Commissions: React.FC = () => {
  const [commissionsData, setCommissionsData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filtros de Data
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const loadCommissions = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/financial/commissions', {
        params: {
          startDate: startDate || undefined,
          endDate: endDate || undefined,
        },
      });
      setCommissionsData(res.data.data.commissions);
    } catch (err) {
      console.error('Erro ao carregar comissões:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCommissions();
  }, [startDate, endDate]);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Comissões de Barbeiros</h1>
        <p className="text-gray-500 text-xs mt-1">Gere relatórios de comissionamentos devidos a cada profissional no período selecionado.</p>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-luxury-charcoal/40 p-4 border border-white/5 rounded-xl max-w-xl">
        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-semibold uppercase block">Data Inicial</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="input-field !py-2 !text-xs"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-semibold uppercase block">Data Final</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="input-field !py-2 !text-xs"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="space-y-6">
          {commissionsData.length === 0 ? (
            <div className="glass-card p-8 text-center text-gray-500 italic">
              Nenhum barbeiro ativo registrado ou nenhuma comissão lançada no período.
            </div>
          ) : (
            commissionsData.map((report) => (
              <div key={report.barberId} className="glass-card p-6 space-y-4">
                
                {/* Cabecalho do Barbeiro */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded bg-luxury-gold/10 border border-luxury-gold/25 text-luxury-gold">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold font-display text-base">{report.barberName}</h3>
                      <span className="text-[10px] text-gray-500">Total de atendimentos: {report.appointmentsCount}</span>
                    </div>
                  </div>

                  <div className="bg-luxury-charcoal-dark border border-white/10 px-4 py-2 rounded-lg flex items-center gap-3">
                    <span className="text-[10px] uppercase text-gray-500 font-semibold">Comissão Acumulada</span>
                    <strong className="text-luxury-gold text-base font-display">
                      R$ {report.totalCommissions.toFixed(2)}
                    </strong>
                  </div>
                </div>

                {/* Subtabela de servicos executados */}
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/5 text-gray-500 uppercase tracking-wider text-[9px] font-semibold">
                        <th className="py-2 px-2">Cliente</th>
                        <th className="py-2 px-2">Serviço Realizado</th>
                        <th className="py-2 px-2">Data / Hora</th>
                        <th className="py-2 px-2 text-right">Valor Serviço</th>
                        <th className="py-2 px-2 text-right text-luxury-gold">Comissão (50%)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.appointments.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-4 text-center text-gray-500 italic">
                            Sem atendimentos concluídos neste período.
                          </td>
                        </tr>
                      ) : (
                        report.appointments.map((app: any) => (
                          <tr key={app.id} className="border-b border-white/5 hover:bg-luxury-charcoal/10 transition-colors">
                            <td className="py-2 px-2 font-medium text-white">{app.customer.name}</td>
                            <td className="py-2 px-2">{app.service.name}</td>
                            <td className="py-2 px-2">
                              {format(parseISO(app.date), 'dd/MM/yyyy')} às {app.startTime}
                            </td>
                            <td className="py-2 px-2 text-right">R$ {Number(app.service.price).toFixed(2)}</td>
                            <td className="py-2 px-2 text-right text-luxury-gold font-semibold">
                              R$ {Number(app.commission?.amount || (Number(app.service.price) * 0.5)).toFixed(2)}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
};
