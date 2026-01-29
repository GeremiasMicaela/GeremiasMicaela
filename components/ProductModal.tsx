
import React, { useState, useEffect } from 'react';
import { Garment } from '../types';

interface ProductModalProps {
  garment: Garment;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ garment, onClose }) => {
  const [view, setView] = useState<'front' | 'back'>('front');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  const toggleView = (newView: 'front' | 'back') => {
    if (view === newView) return;
    setIsAnimating(true);
    setTimeout(() => {
      setView(newView);
      setIsAnimating(false);
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-8">
      <div 
        className="absolute inset-0 bg-black/98 transition-opacity animate-in fade-in duration-300" 
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-7xl bg-black border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row h-screen md:h-auto md:max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 z-10 text-gray-500 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        <div className="w-full md:w-3/5 relative bg-[#050505] flex flex-col items-center">
          <div className={`w-full h-full relative transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
            <img 
              src={view === 'front' ? garment.frontImage : garment.backImage} 
              alt={`${garment.name} ${view}`}
              className="w-full h-full object-contain p-6 md:p-12 opacity-95"
            />
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 bg-white/5 backdrop-blur-xl p-1.5 rounded-full border border-white/10">
            <button 
              onClick={() => toggleView('front')}
              className={`px-8 py-2.5 rounded-full text-[9px] uppercase tracking-[0.3em] transition-all duration-500 ${
                view === 'front' ? 'bg-[#649cb2] text-white shadow-lg font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              Frente
            </button>
            <button 
              onClick={() => toggleView('back')}
              className={`px-8 py-2.5 rounded-full text-[9px] uppercase tracking-[0.3em] transition-all duration-500 ${
                view === 'back' ? 'bg-[#ae4a2c] text-white shadow-lg font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              Espalda
            </button>
          </div>
        </div>

        <div className="w-full md:w-2/5 p-10 md:p-20 flex flex-col justify-center overflow-y-auto hide-scrollbar bg-black">
          <div className="mb-10">
            <span className="text-[9px] uppercase tracking-[0.5em] text-[#649cb2] block mb-4">
              {garment.category}
            </span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight text-white">{garment.name}</h2>
            <div className="w-16 h-[1px] pangea-gradient mb-10" />
            <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base mb-12">
              {garment.description}
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="text-[9px] uppercase tracking-[0.4em] font-semibold text-gray-500 mb-3">Composición</h4>
              <p className="text-xs text-gray-400 tracking-wide">{garment.material}</p>
            </div>
            <div>
              <h4 className="text-[9px] uppercase tracking-[0.4em] font-semibold text-gray-500 mb-3">ID de Pieza</h4>
              <p className="text-xs text-gray-400 font-mono tracking-widest uppercase">PNG-ARC-{garment.id.padStart(3, '0')}</p>
            </div>
            
            <div className="pt-10">
               <button className="w-full pangea-gradient py-5 text-[10px] uppercase tracking-[0.4em] font-bold text-black hover:opacity-90 transition-all duration-500 rounded-sm shadow-xl">
                 Consultar Disponibilidad
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
