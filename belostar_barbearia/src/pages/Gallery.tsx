import React, { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';

const photos = [
  { src: '/assets/classic-1.webp', title: 'Corte e acabamento', category: 'cortes' },
  { src: '/assets/classic-2.webp', title: 'Nosso espaço', category: 'ambiente' },
  { src: '/assets/classic-3.webp', title: 'Atendimento CLASSIC', category: 'atendimento' },
  { src: '/assets/classic-4.webp', title: 'Estilo personalizado', category: 'cortes' },
  { src: '/assets/classic-5.webp', title: 'Fachada CLASSIC', category: 'ambiente' },
];

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('todos');
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = filter === 'todos' ? photos : photos.filter(photo => photo.category === filter);
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
    <div className="text-center space-y-4"><span className="text-luxury-gold text-xs uppercase tracking-[.2em] font-semibold">Galeria</span><h1 className="text-3xl md:text-5xl font-black font-display">A identidade da CLASSIC.</h1><p className="text-gray-400 text-sm max-w-xl mx-auto">Conheça o ambiente, o atendimento e os trabalhos realizados na Barbearia CLASSIC.</p></div>
    <div className="flex flex-wrap justify-center gap-2">{[['todos', 'Todos'], ['cortes', 'Cortes'], ['ambiente', 'Ambiente'], ['atendimento', 'Atendimento']].map(([id, label]) => <button key={id} onClick={() => setFilter(id)} className={`px-5 py-2 text-xs uppercase tracking-widest rounded-md ${filter === id ? 'bg-luxury-gold text-luxury-charcoal-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>{label}</button>)}</div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{filtered.map(photo => <button key={photo.src} onClick={() => setSelected(photo.src)} className="group relative h-80 overflow-hidden rounded-md border border-white/10 text-left"><img src={photo.src} alt={photo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /><span className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/90 to-transparent text-white font-display flex justify-between items-end">{photo.title}<ZoomIn className="w-5 h-5 text-luxury-gold" /></span></button>)}</div>
    {selected && <div onClick={() => setSelected(null)} className="fixed inset-0 z-50 p-4 bg-black/90 flex items-center justify-center"><button aria-label="Fechar imagem" className="absolute top-5 right-5 text-white"><X /></button><img src={selected} alt="Foto ampliada da Barbearia CLASSIC" className="max-h-[90vh] max-w-full object-contain rounded-md" /></div>}
  </div>;
};
