import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Scissors, Sparkles, Users } from 'lucide-react';
import { useBookingStore } from '../stores/bookingStore';

const photos = [
  { src: '/assets/classic-1.webp', alt: 'Corte realizado na Barbearia CLASSIC' },
  { src: '/assets/classic-2.webp', alt: 'Ambiente da Barbearia CLASSIC' },
  { src: '/assets/classic-3.webp', alt: 'Atendimento na Barbearia CLASSIC' },
  { src: '/assets/classic-4.webp', alt: 'Detalhe de corte da Barbearia CLASSIC' },
];

export const Home: React.FC = () => {
  const { fetchServices, services } = useBookingStore();
  useEffect(() => { fetchServices(); }, [fetchServices]);

  return <div className="space-y-24 pb-20 overflow-x-hidden">
    <section className="relative min-h-[82vh] flex items-end md:items-center bg-[url('/assets/classic-2.webp')] bg-cover bg-center">
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-charcoal-black via-luxury-charcoal-black/75 to-luxury-charcoal-black/20" />
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-0"><div className="max-w-2xl space-y-6">
        <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-semibold">Barbearia masculina em Jaú</span>
        <h1 className="text-4xl md:text-6xl font-black font-display tracking-tight text-white leading-tight uppercase">Tradição no corte.<br /><span className="text-luxury-gold">Estilo no detalhe.</span></h1>
        <p className="text-gray-300 max-w-xl text-sm md:text-base leading-relaxed">Na Barbearia CLASSIC, cortes tradicionais, degradês, estilos modernos e desenhos personalizados se encontram em um atendimento profissional.</p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2"><Link to="/agendamento" className="btn-gold text-center">Agendar horário</Link><Link to="/galeria" className="btn-outline text-center">Conheça nosso trabalho</Link></div>
      </div></div>
    </section>
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="relative order-2 lg:order-1"><img src="/assets/classic-3.webp" alt="Atendimento no interior da Barbearia CLASSIC" className="w-full h-[420px] object-cover rounded-md border border-white/10 shadow-2xl" /></div>
      <div className="space-y-6 order-1 lg:order-2"><span className="text-luxury-gold text-xs uppercase tracking-widest font-semibold">A CLASSIC</span><h2 className="text-3xl md:text-4xl font-bold font-display">Seu estilo, com atenção a cada detalhe.</h2><div className="w-16 h-1 bg-luxury-gold" /><p className="text-gray-400 text-sm leading-relaxed">Um espaço pensado para quem valoriza um visual bem cuidado. Nosso atendimento atende adultos, jovens e crianças, respeitando o estilo e a personalidade de cada cliente.</p><p className="text-gray-400 text-sm leading-relaxed">Do clássico ao contemporâneo, executamos cortes com técnica, acabamento e presença.</p><p className="flex items-start gap-2 text-sm text-gray-300"><MapPin className="w-5 h-5 text-luxury-gold shrink-0" />Avenida João Ferraz Neto, 1027, Jardim Ferreira Dias, Jaú – SP.</p></div>
    </div></section>
    <section className="bg-luxury-charcoal/40 border-y border-white/5 py-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center max-w-2xl mx-auto space-y-4 mb-12"><span className="text-luxury-gold text-xs uppercase tracking-widest font-semibold">Especialidades</span><h2 className="text-3xl md:text-4xl font-bold font-display">Barbearia com identidade.</h2></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{[['Cortes clássicos', 'Precisão e acabamento para um visual atemporal.', Scissors], ['Degradês & fades', 'Transições bem construídas, do discreto ao marcante.', Sparkles], ['Cortes modernos', 'Técnica e referência atual para o seu estilo.', Users], ['Hair tattoo', 'Desenhos personalizados para deixar o corte único.', Scissors]].map(([title, desc, Icon]: any) => <div key={title} className="glass-card p-6 space-y-4"><Icon className="w-6 h-6 text-luxury-gold" /><h3 className="font-display text-lg text-white">{title}</h3><p className="text-gray-400 text-sm leading-relaxed">{desc}</p></div>)}</div></div></section>
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"><div className="flex flex-col md:flex-row justify-between md:items-end gap-4"><div className="space-y-3"><span className="text-luxury-gold text-xs uppercase tracking-widest font-semibold">Serviços</span><h2 className="text-3xl md:text-4xl font-bold font-display">Escolha o seu próximo visual.</h2></div><Link to="/servicos" className="text-xs uppercase tracking-widest text-luxury-gold hover:text-white">Ver serviços &rarr;</Link></div><div className="grid grid-cols-1 md:grid-cols-3 gap-5">{services.slice(0, 3).map(service => <div key={service.id} className="glass-card p-6 flex flex-col min-h-52 justify-between"><div><h3 className="font-display text-lg text-white">{service.name}</h3><p className="text-gray-400 text-sm mt-3">{service.description}</p></div><div className="pt-4 mt-4 border-t border-white/10 flex justify-between text-sm"><span className="text-gray-400">{service.duration} min</span><Link to="/agendamento" className="text-luxury-gold font-semibold">Agendar</Link></div></div>)}</div></section>
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"><div className="text-center space-y-3"><span className="text-luxury-gold text-xs uppercase tracking-widest font-semibold">Galeria</span><h2 className="text-3xl md:text-4xl font-bold font-display">O trabalho fala por si.</h2></div><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{photos.map(photo => <div key={photo.src} className="overflow-hidden rounded-md border border-white/10"><img src={photo.src} alt={photo.alt} className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-500" /></div>)}</div></section>
    <section className="max-w-4xl mx-auto px-4 text-center"><div className="glass-card p-10 md:p-14 space-y-6"><h2 className="text-3xl md:text-4xl font-bold font-display">Pronto para renovar o visual?</h2><p className="text-gray-400 text-sm max-w-lg mx-auto">Escolha o serviço, o profissional cadastrado e o melhor horário para você.</p><Link to="/agendamento" className="btn-gold inline-block">Agendar horário</Link></div></section>
  </div>;
};
