
import React from 'react';
import { Garment } from '../types';

interface ProductGridProps {
  garments: Garment[];
  onItemClick: (garment: Garment) => void;
  isAdmin?: boolean;
  onEditItem?: (garment: Garment) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ garments, onItemClick, isAdmin, onEditItem }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
      {garments.map((item) => (
        <div 
          key={item.id} 
          className="group relative"
        >
          {isAdmin && onEditItem && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onEditItem(item);
              }}
              className="absolute top-4 right-4 z-10 bg-[#f5a323] text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-xl"
              title="Editar Producto"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
            </button>
          )}
          
          <div 
            className="aspect-[4/5] overflow-hidden bg-[#0a0a0a] relative rounded-sm border border-white/5 cursor-pointer"
            onClick={() => onItemClick(item)}
          >
            {item.frontImage ? (
              <img 
                src={item.frontImage} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-800 text-[10px] uppercase tracking-widest">
                Sin Imagen
              </div>
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-3 group-hover:translate-y-0">
               <span className="text-[9px] uppercase tracking-[0.4em] text-white pangea-gradient px-8 py-3 rounded-full whitespace-nowrap font-bold shadow-2xl">
                 Explorar Detalles
               </span>
            </div>
          </div>
          <div className="mt-8 text-center cursor-pointer" onClick={() => onItemClick(item)}>
            <h3 className="text-2xl font-serif mb-2 tracking-tight text-white/90 group-hover:pangea-text-gradient transition-all">{item.name}</h3>
            <span className="text-[9px] uppercase tracking-[0.4em] text-gray-600 group-hover:text-[#649cb2] transition-colors">
              {item.category}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
