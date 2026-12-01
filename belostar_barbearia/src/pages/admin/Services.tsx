import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Service } from '../../types';
import { Plus, X, Edit, Trash2, Clock, DollarSign } from 'lucide-react';

export const ServicesAdmin: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados dos Modais
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState<number>(30);
  const [price, setPrice] = useState<number>(50);
  const [active, setActive] = useState(true);
  const [modalError, setModalError] = useState('');

  const loadServices = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/services?all=true');
      setServices(res.data.data.services);
    } catch (err) {
      console.error('Erro ao carregar serviços:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleOpenCreateModal = () => {
    setSelectedService(null);
    setName('');
    setDescription('');
    setDuration(30);
    setPrice(50);
    setActive(true);
    setModalError('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (service: Service) => {
    setSelectedService(service);
    setName(service.name);
    setDescription(service.description || '');
    setDuration(service.duration);
    setPrice(Number(service.price));
    setActive(service.active);
    setModalError('');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError('');

    if (!name.trim() || duration <= 0 || price <= 0) {
      setModalError('Preencha todos os campos obrigatórios com valores positivos.');
      return;
    }

    const payload = {
      name,
      description: description || null,
      duration,
      price,
      active,
    };

    try {
      if (selectedService) {
        await api.put(`/services/${selectedService.id}`, payload);
      } else {
        await api.post('/services', payload);
      }
      setIsModalOpen(false);
      loadServices();
    } catch (err: any) {
      setModalError(err.response?.data?.message || 'Falha ao salvar serviço.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Excluir este serviço apagará o serviço. Se houver histórico de agendamentos associados a ele, ele será apenas desativado.')) return;
    try {
      await api.delete(`/services/${id}`);
      loadServices();
    } catch (err) {
      alert('Falha ao excluir serviço.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Serviços da Barbearia</h1>
          <p className="text-gray-500 text-xs mt-1">Gerencie preços, tempos de atendimento e descritivos do catálogo CLASSIC.</p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="btn-gold !py-2.5 !px-4 flex items-center gap-1.5 text-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Serviço</span>
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-8 h-8 border-3 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.id} className="glass-card p-6 flex flex-col justify-between h-56 relative group hover:border-luxury-gold/20 transition-all duration-300">
              
              <div className="space-y-2">
                <div className="flex justify-between items-start pr-12">
                  <h3 className="text-white font-bold font-display text-base tracking-wide">{service.name}</h3>
                  <span className="text-luxury-gold font-display font-bold text-base">R$ {Number(service.price).toFixed(2)}</span>
                </div>
                <p className="text-gray-500 text-xs font-light leading-relaxed line-clamp-3">{service.description || 'Sem descrição cadastrada.'}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-white/5">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-luxury-gold" />
                  Duração: {service.duration} min
                </span>
                
                {service.active ? (
                  <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-500 text-[9px] font-semibold uppercase">Ativo</span>
                ) : (
                  <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 text-[9px] font-semibold uppercase">Inativo</span>
                )}
              </div>

              {/* Action buttons */}
              <div className="absolute top-4 right-4 flex gap-1">
                <button
                  onClick={() => handleOpenEditModal(service)}
                  className="text-gray-500 hover:text-luxury-gold p-1"
                  title="Editar Serviço"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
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
          <div className="w-full max-w-md bg-luxury-charcoal-dark border border-white/10 rounded-xl p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h2 className="text-lg font-bold font-display text-white">
                {selectedService ? 'Editar Serviço' : 'Novo Serviço'}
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
              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold">Nome do Serviço *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field !py-2.5"
                  placeholder="Ex: Corte Masculino"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-semibold">Descrição</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="input-field !py-2.5 resize-none"
                  rows={2.5}
                  placeholder="Descreva detalhes como lavagem, finalizações..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-luxury-gold" />
                    Duração (min) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="input-field !py-2.5"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-luxury-gold" />
                    Preço (R$) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0.01}
                    step={0.01}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="input-field !py-2.5"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="active-service"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="rounded border-white/10 text-luxury-gold focus:ring-luxury-gold bg-luxury-charcoal"
                />
                <label htmlFor="active-service" className="text-xs text-gray-400 font-semibold">Serviço Ativo (Exibir no site e agendamento)</label>
              </div>

              <button
                type="submit"
                className="w-full btn-gold !py-3 text-xs"
              >
                {selectedService ? 'Salvar Alterações' : 'Criar Serviço'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
