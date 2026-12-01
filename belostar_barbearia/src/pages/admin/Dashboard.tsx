import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { DashboardMetrics, Appointment } from '../../types';
import { 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  Users, 
  Slash, 
  XOctagon, 
  Scissors, 
  User, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingDown
} from 'lucide-react';
import { format, parseISO } from 'date-fns';


export const Dashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [recentAppointments, setRecentAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      setIsLoading(true);
      try {
        // Buscar métricas financeiras gerais
        const metricsRes = await api.get('/financial/summary');
        setMetrics(metricsRes.data.data);

        // Buscar agendamentos recentes
        const appointmentsRes = await api.get('/appointments', {
          params: { limit: 5 } // API Express filtra ou ordena
        });
        setRecentAppointments(appointmentsRes.data.data.appointments.slice(0, 5));
      } catch (error) {
        console.error('Erro ao carregar dados do dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  if (isLoading || !metrics) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="w-10 h-10 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Cards de métricas principais
  const statCards = [
    {
      title: 'Faturamento do Dia',
      value: `R$ ${metrics.dailyRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-green-500',
      bg: 'bg-green-500/10',
    },
    {
      title: 'Faturamento do Mês',
      value: `R$ ${metrics.monthlyRevenue.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-luxury-gold',
      bg: 'bg-luxury-gold/10',
    },
    {
      title: 'Despesas do Mês',
      value: `R$ ${metrics.monthlyExpenses.toFixed(2)}`,
      icon: TrendingDown,
      color: 'text-red-500',
      bg: 'bg-red-500/10',
    },
    {
      title: 'Ticket Médio',
      value: `R$ ${metrics.averageTicket.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      title: 'Atendimentos Realizados',
      value: metrics.completedCount,
      icon: Calendar,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
    },
    {
      title: 'Novos Clientes',
      value: metrics.newCustomersCount,
      icon: Users,
      color: 'text-teal-500',
      bg: 'bg-teal-500/10',
    },
    {
      title: 'Cancelamentos',
      value: metrics.cancellationsCount,
      icon: XOctagon,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
    },
    {
      title: 'No-Shows',
      value: metrics.noShowsCount,
      icon: Slash,
      color: 'text-red-400',
      bg: 'bg-red-400/10',
    },
  ];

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
        return <span className="px-2 py-1 text-[10px] uppercase font-semibold rounded bg-gray-500/10 text-gray-500">No-Show</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Dashboard Welcome Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Dashboard Gerencial</h1>
        <p className="text-gray-500 text-xs mt-1">Acompanhamento de faturamento, fluxo de caixa e agendamentos.</p>
      </div>

      {/* Grid de Estatísticas Rápidas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="glass-card p-5 flex items-center gap-4">
              <div className={`p-3 rounded-lg ${card.bg} ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="overflow-hidden">
                <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest block truncate">{card.title}</span>
                <span className="text-lg md:text-xl font-bold text-white block mt-0.5">{card.value}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Destaque Comercial (Serviço & Barbeiro) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Caixa Simplificado (Saldo Líquido) */}
        <div className="glass-card p-6 flex flex-col justify-between h-52">
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Fluxo de Caixa (Mês)</h3>
            <span className="text-3xl font-bold text-white block">
              R$ {(metrics.monthlyRevenue - metrics.monthlyExpenses).toFixed(2)}
            </span>
            <span className="text-[10px] text-gray-500">Lucro líquido estimado</span>
          </div>
          <div className="flex items-center gap-3 border-t border-white/5 pt-4 text-xs font-light text-gray-500">
            <div className="flex items-center gap-1">
              <ArrowUpRight className="w-4 h-4 text-green-500" />
              <span>Receitas: R$ {metrics.monthlyRevenue.toFixed(0)}</span>
            </div>
            <div className="flex items-center gap-1">
              <ArrowDownRight className="w-4 h-4 text-red-500" />
              <span>Despesas: R$ {metrics.monthlyExpenses.toFixed(0)}</span>
            </div>
          </div>
        </div>

        {/* Serviço Mais Vendido */}
        <div className="glass-card p-6 flex flex-col justify-between h-52">
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-gray-500 font-semibold flex items-center gap-1.5">
              <Scissors className="w-4 h-4 text-luxury-gold" />
              Serviço mais vendido
            </h3>
            {metrics.topService ? (
              <div className="space-y-1">
                <span className="text-xl font-bold text-white block font-display">{metrics.topService.name}</span>
                <span className="text-xs text-luxury-gold font-semibold">{metrics.topService.count} atendimentos concluídos</span>
              </div>
            ) : (
              <p className="text-gray-500 text-xs italic">Sem dados de atendimentos concluídos no período.</p>
            )}
          </div>
          <span className="text-[10px] text-gray-500">Calculado com base em atendimentos de status 'Concluído'.</span>
        </div>

        {/* Barbeiro Com Maior Faturamento */}
        <div className="glass-card p-6 flex flex-col justify-between h-52">
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-gray-500 font-semibold flex items-center gap-1.5">
              <User className="w-4 h-4 text-luxury-gold" />
              Barbeiro destaque
            </h3>
            {metrics.topBarber ? (
              <div className="space-y-1">
                <span className="text-xl font-bold text-white block font-display">{metrics.topBarber.name}</span>
                <span className="text-xs text-green-500 font-semibold">Faturamento: R$ {metrics.topBarber.revenue.toFixed(2)}</span>
              </div>
            ) : (
              <p className="text-gray-500 text-xs italic">Sem dados de atendimentos concluídos no período.</p>
            )}
          </div>
          <span className="text-[10px] text-gray-500">Faturamento bruto gerado em serviços individuais.</span>
        </div>

      </div>

      {/* Tabela de Agendamentos Recentes */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-sm uppercase tracking-widest text-white font-bold font-display">Agendamentos Recentes</h3>
        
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
              </tr>
            </thead>
            <tbody>
              {recentAppointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-500 italic">
                    Nenhum agendamento recente encontrado.
                  </td>
                </tr>
              ) : (
                recentAppointments.map((app) => (
                  <tr key={app.id} className="border-b border-white/5 hover:bg-luxury-charcoal/20 transition-colors">
                    <td className="py-3 px-4 font-semibold text-white">{app.customer.name}</td>
                    <td className="py-3 px-4">{app.service.name}</td>
                    <td className="py-3 px-4">{app.barber.name.split(' ')[0]}</td>
                    <td className="py-3 px-4">
                      {format(parseISO(app.date), 'dd/MM/yyyy')} às {app.startTime}
                    </td>
                    <td className="py-3 px-4 text-luxury-gold font-semibold">R$ {Number(app.service.price).toFixed(2)}</td>
                    <td className="py-3 px-4">{getStatusBadge(app.status)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
