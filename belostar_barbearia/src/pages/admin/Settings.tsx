import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Clock, Save, ShieldAlert, CheckCircle } from 'lucide-react';

interface BusinessHour {
  id: string;
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  isOpen: boolean;
}

export const Settings: React.FC = () => {
  const [hours, setHours] = useState<BusinessHour[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const loadSettings = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/settings');
      setHours(res.data.data.hours);
    } catch (err) {
      console.error('Erro ao carregar configurações de horários:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleToggleOpen = (id: string) => {
    setHours(hours.map(h => h.id === id ? { ...h, isOpen: !h.isOpen } : h));
  };

  const handleTimeChange = (id: string, field: 'openTime' | 'closeTime', value: string) => {
    setHours(hours.map(h => h.id === id ? { ...h, [field]: value } : h));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSuccessMsg(false);
    setErrorMsg('');

    try {
      await api.put('/settings', { hours });
      setSuccessMsg(true);
      setTimeout(() => setSuccessMsg(false), 4000);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Falha ao salvar horários de funcionamento.');
    } finally {
      setIsSaving(false);
    }
  };

  const getDayName = (dayNum: number) => {
    const days = [
      'Domingo',
      'Segunda-feira',
      'Terça-feira',
      'Quarta-feira',
      'Quinta-feira',
      'Sexta-feira',
      'Sábado'
    ];
    return days[dayNum];
  };

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Configurações do Sistema</h1>
        <p className="text-gray-500 text-xs mt-1">Defina horários de atendimento padrão e as regras comerciais da CLASSIC.</p>
      </div>

      <div className="glass-card p-6 space-y-6">
        <h3 className="text-sm font-bold font-display text-white uppercase tracking-widest border-b border-white/5 pb-2 flex items-center gap-2">
          <Clock className="w-4 h-4 text-luxury-gold" />
          Horário de Funcionamento Semanal
        </h3>

        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-lg text-xs flex items-center gap-2">
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            <span>Configurações atualizadas com sucesso!</span>
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-6">
            <div className="space-y-4">
              {hours.map((hour) => (
                <div 
                  key={hour.id} 
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border gap-4 transition-colors ${
                    hour.isOpen 
                      ? 'bg-luxury-charcoal/20 border-white/5 text-white' 
                      : 'bg-red-950/5 border-red-500/5 text-gray-500'
                  }`}
                >
                  {/* Day Label */}
                  <div className="w-32 font-semibold text-xs uppercase tracking-wider">
                    {getDayName(hour.dayOfWeek)}
                  </div>

                  {/* Open Status Switch */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={`isOpen-${hour.id}`}
                      checked={hour.isOpen}
                      onChange={() => handleToggleOpen(hour.id)}
                      className="rounded border-white/10 text-luxury-gold focus:ring-luxury-gold bg-luxury-charcoal"
                    />
                    <label htmlFor={`isOpen-${hour.id}`} className="text-xs font-semibold cursor-pointer">
                      {hour.isOpen ? 'Aberto' : 'Fechado'}
                    </label>
                  </div>

                  {/* Hours Inputs */}
                  {hour.isOpen ? (
                    <div className="flex items-center gap-2 text-xs">
                      <span>Das</span>
                      <input
                        type="time"
                        value={hour.openTime}
                        onChange={(e) => handleTimeChange(hour.id, 'openTime', e.target.value)}
                        className="bg-luxury-charcoal border border-white/10 rounded px-2 py-1 text-white focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                      />
                      <span>às</span>
                      <input
                        type="time"
                        value={hour.closeTime}
                        onChange={(e) => handleTimeChange(hour.id, 'closeTime', e.target.value)}
                        className="bg-luxury-charcoal border border-white/10 rounded px-2 py-1 text-white focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                      />
                    </div>
                  ) : (
                    <span className="text-xs italic text-red-500/80">Sem expediente</span>
                  )}
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="btn-gold !py-3 flex items-center justify-center gap-2 text-xs w-full sm:w-auto"
            >
              {isSaving ? (
                <div className="w-4 h-4 border-2 border-luxury-charcoal-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Salvar Alterações</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
