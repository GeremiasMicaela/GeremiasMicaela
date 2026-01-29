
import React, { useState } from 'react';
import { Garment } from '../types';

interface ProductEditorProps {
  garment: Garment;
  onSave: (garment: Garment) => void;
  onDelete: () => void;
  onClose: () => void;
  isNew?: boolean;
}

const ProductEditor: React.FC<ProductEditorProps> = ({ garment, onSave, onDelete, onClose, isNew }) => {
  const [formData, setFormData] = useState<Garment>(garment);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, side: 'frontImage' | 'backImage') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [side]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const categories = ['Remeras Personalizadas', 'Remeras Basicas', 'Productos', 'Tazas', 'Buzos'];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-end p-0 md:p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-[#0a0a0a] h-full border-l border-white/10 overflow-y-auto hide-scrollbar p-8 md:p-12 animate-in slide-in-from-right duration-500">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-2xl font-serif text-white uppercase tracking-widest">
            {isNew ? 'Nueva Pieza' : 'Editar Pieza'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <div className="space-y-10">
          <div>
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-3">Nombre del Producto</label>
            <input 
              type="text" name="name" value={formData.name} onChange={handleChange}
              className="w-full bg-transparent border-b border-white/10 py-3 text-xl focus:outline-none focus:border-[#649cb2] transition-colors"
            />
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-3">Subdivisión</label>
            <select 
              name="category" value={formData.category} onChange={handleChange}
              className="w-full bg-black border border-white/10 py-4 px-4 text-xs uppercase tracking-widest focus:outline-none focus:border-[#f5a323] transition-colors appearance-none"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-4 text-center">Frente</label>
              <label className="block cursor-pointer aspect-[3/4] bg-white/5 border border-dashed border-white/10 hover:border-[#649cb2] transition-all rounded overflow-hidden relative">
                {formData.frontImage ? (
                  <img src={formData.frontImage} className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-[8px] uppercase tracking-widest text-gray-600">Cargar</div>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'frontImage')} />
              </label>
            </div>
            <div>
              <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-4 text-center">Espalda</label>
              <label className="block cursor-pointer aspect-[3/4] bg-white/5 border border-dashed border-white/10 hover:border-[#ae4a2c] transition-all rounded overflow-hidden relative">
                {formData.backImage ? (
                  <img src={formData.backImage} className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-[8px] uppercase tracking-widest text-gray-600">Cargar</div>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'backImage')} />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-3">Descripción</label>
            <textarea 
              name="description" value={formData.description} onChange={handleChange} rows={4}
              className="w-full bg-transparent border border-white/10 p-4 text-sm font-light leading-relaxed focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-3">Materiales / Composición</label>
            <input 
              type="text" name="material" value={formData.material} onChange={handleChange}
              className="w-full bg-transparent border-b border-white/10 py-3 text-sm focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="pt-10 flex flex-col gap-4">
            <button 
              onClick={() => onSave(formData)}
              className="w-full pangea-gradient text-black py-5 text-[10px] uppercase tracking-[0.4em] font-bold hover:brightness-110 transition-all shadow-2xl"
            >
              Guardar Cambios
            </button>
            {!isNew && (
              <button 
                onClick={onDelete}
                className="w-full border border-red-900/30 text-red-800 py-4 text-[9px] uppercase tracking-[0.4em] hover:bg-red-950/20 transition-colors"
              >
                Eliminar de la Galería
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductEditor;
