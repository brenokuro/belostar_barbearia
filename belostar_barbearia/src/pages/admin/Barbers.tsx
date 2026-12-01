import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Barber, Service } from '../../types';
import { Plus, X, Edit, Trash2, CheckCircle2 } from 'lucide-react';

export const Barbers: React.FC = () => {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados dos Modais
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [photo, setPhoto] = useState('');
  const [active, setActive] = useState(true);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [modalError, setModalError] = useState('');

  const loadData = async () => {
    setIsLoading(true);
    try {
      const barbersRes = await api.get('/barbers?all=true');
      setBarbers(barbersRes.data.data.barbers);

      const servicesRes = await api.get('/services?all=true');
      setServices(servicesRes.data.data.services);
    } catch (err) {
      console.error('Erro ao carregar barbeiros/serviços:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenCreateModal = () => {
    setSelectedBarber(null);
    setName('');
    setBio('');
    setPhoto('/assets/classic-logo.jpeg');
    setActive(true);
    setSelectedServiceIds([]);
    setModalError('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (barber: Barber) => {
    setSelectedBarber(barber);
    setName(barber.name);
    setBio(barber.bio || '');
    setPhoto(barber.photo || '');
    setActive(barber.active);
    setSelectedServiceIds(barber.services?.map(s => s.id) || []);
    setModalError('');
    setIsModalOpen(true);
  };

  const handleToggleService = (serviceId: string) => {
    if (selectedServiceIds.includes(serviceId)) {
      setSelectedServiceIds(selectedServiceIds.filter(id => id !== serviceId));
    } else {
      setSelectedServiceIds([...selectedServiceIds, serviceId]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError('');

    if (!name.trim()) {
      setModalError('Nome do barbeiro é obrigatório.');
      return;
    }

    const payload = {
      name,
      bio: bio || null,
      photo: photo || null,
      active,
      serviceIds: selectedServiceIds,
    };

    try {
      if (selectedBarber) {
        await api.put(`/barbers/${selectedBarber.id}`, payload);
      } else {
        await api.post('/barbers', payload);
      }
      setIsModalOpen(false);
      loadData();
    } catch (err: any) {
      setModalError(err.response?.data?.message || 'Falha ao salvar barbeiro.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja deletar este barbeiro? Se ele possuir agendamentos anteriores, ele será apenas desativado.')) return;
    try {
      await api.delete(`/barbers/${id}`);
      loadData();
    } catch (err) {
      alert('Falha ao excluir barbeiro.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Barbeiros da Equipe</h1>
          <p className="text-gray-500 text-xs mt-1">Gerencie a equipe de barbeiros ativos e configure quais serviços cada um executa.</p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="btn-gold !py-2.5 !px-4 flex items-center gap-1.5 text-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar Barbeiro</span>
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {barbers.map((barber) => (
            <div key={barber.id} className="glass-card p-6 flex gap-4 hover:border-luxury-gold/20 transition-all duration-300 relative overflow-hidden group">
              {/* Photo */}
              <img
                src={barber.photo || '/assets/classic-logo.jpeg'}
                alt={barber.name}
                className="w-20 h-20 rounded-full object-cover border border-white/10 flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop';
                }}
              />
              
              {/* Info */}
              <div className="flex-grow space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-bold font-display text-base tracking-wide">{barber.name}</h3>
                  {barber.active ? (
                    <span className="px-1.5 py-0.5 text-[8px] uppercase font-bold rounded bg-green-500/10 text-green-500">Ativo</span>
                  ) : (
                    <span className="px-1.5 py-0.5 text-[8px] uppercase font-bold rounded bg-red-500/10 text-red-500">Inativo</span>
                  )}
                </div>
                <p className="text-gray-500 text-xs font-light leading-relaxed line-clamp-2">{barber.bio || 'Sem biografia cadastrada.'}</p>
                
                {/* Serviços Vinculados */}
                <div className="pt-2">
                  <span className="text-[10px] text-gray-500 block uppercase font-bold">Serviços executados:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {barber.services && barber.services.length > 0 ? (
                      barber.services.map((s) => (
                        <span key={s.id} className="px-1.5 py-0.5 rounded bg-luxury-charcoal text-luxury-gold text-[9px] border border-white/5">
                          {s.name}
                        </span>
                      ))
                    ) : (
                      <span className="text-red-400 text-[9px] italic">Nenhum serviço vinculado.</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="absolute top-4 right-4 flex gap-1">
                <button
                  onClick={() => handleOpenEditModal(barber)}
                  className="text-gray-500 hover:text-luxury-gold p-1"
                  title="Editar Barbeiro"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(barber.id)}
                  className="text-gray-500 hover:text-red-500 p-1"
                  title="Excluir/Desativar"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* CREATE/EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-luxury-charcoal-dark border border-white/10 rounded-xl p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h2 className="text-lg font-bold font-display text-white">
                {selectedBarber ? 'Editar Barbeiro' : 'Adicionar Barbeiro'}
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

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold">Nome do Barbeiro *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field !py-2.5"
                    placeholder="Nome do profissional"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold">URL Foto (assets/)</label>
                  <input
                    type="text"
                    value={photo}
                    onChange={(e) => setPhoto(e.target.value)}
                    className="input-field !py-2.5"
                    placeholder="Ex: /assets/classic-1.webp"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold">Biografia / Especialidade</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="input-field !py-2.5 resize-none"
                  rows={2}
                  placeholder="Ex: Especialista em Fade e cortes urbanos."
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="active"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="rounded border-white/10 text-luxury-gold focus:ring-luxury-gold bg-luxury-charcoal"
                />
                <label htmlFor="active" className="text-xs text-gray-400 font-semibold">Barbeiro Ativo (Exibir na agenda e site público)</label>
              </div>

              {/* Checkboxes de Serviços */}
              <div className="space-y-2 border-t border-white/5 pt-4">
                <span className="text-xs text-gray-400 font-semibold block">Vincular Serviços Executados</span>
                <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto pr-2">
                  {services.map((s) => (
                    <div 
                      key={s.id} 
                      onClick={() => handleToggleService(s.id)}
                      className={`p-2 rounded border cursor-pointer text-xs flex justify-between items-center transition-all ${
                        selectedServiceIds.includes(s.id)
                          ? 'border-luxury-gold bg-luxury-gold/5 text-white'
                          : 'border-white/5 bg-luxury-charcoal/20 text-gray-500 hover:border-white/10'
                      }`}
                    >
                      <span>{s.name}</span>
                      {selectedServiceIds.includes(s.id) && <CheckCircle2 className="w-4 h-4 text-luxury-gold" />}
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-gold !py-3 text-xs"
              >
                {selectedBarber ? 'Salvar Alterações' : 'Cadastrar Barbeiro'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
