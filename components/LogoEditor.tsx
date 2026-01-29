
import React from 'react';
import { LogoSettings } from '../types';

interface LogoEditorProps {
  settings: LogoSettings;
  onUpdate: (settings: LogoSettings) => void;
  onClose: () => void;
}

const LogoEditor: React.FC<LogoEditorProps> = ({ settings, onUpdate, onClose }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onUpdate({ ...settings, [name]: value });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isVideo = file.type.startsWith('video/');
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ 
          ...settings, 
          imageUrl: reader.result as string,
          isLogoVideo: isVideo
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-8">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md" 
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-md bg-[#111] border border-white/10 shadow-2xl rounded-t-3xl md:rounded-lg p-10 animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-xl font-serif text-white">Identidad de Marca</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <div className="space-y-8">
          <div>
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-3 font-semibold">Nombre de la Marca</label>
            <input 
              type="text" 
              name="text"
              value={settings.text}
              onChange={handleChange}
              className="w-full border-b border-white/10 bg-transparent py-3 text-2xl focus:outline-none focus:border-white transition-colors text-white"
              style={{ fontFamily: settings.fontFamily }}
            />
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-3 font-semibold">Tipografía (Estilo Sceageus)</label>
            <select 
              name="fontFamily"
              value={settings.fontFamily}
              onChange={handleChange}
              className="w-full bg-black border border-white/10 py-4 px-4 text-xs uppercase tracking-[0.2em] focus:outline-none focus:border-white transition-colors appearance-none text-white"
            >
              <option value="Prata">Sceageus (Serif Elegante)</option>
              <option value="Cinzel">Cinzel (Arquitectónico)</option>
              <option value="Almendra Display">Almendra (Gótico Moderno)</option>
            </select>
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-3 font-semibold">Icono (Imagen, GIF o Video)</label>
            <div className="flex items-center gap-6">
              {settings.imageUrl && (
                <div className="w-20 h-20 bg-black rounded p-3 flex items-center justify-center border border-white/10 shadow-inner overflow-hidden">
                  {settings.isLogoVideo ? (
                    <video src={settings.imageUrl} autoPlay loop muted className="max-w-full max-h-full object-contain" />
                  ) : (
                    <img src={settings.imageUrl} alt="Vista previa" className="max-w-full max-h-full object-contain" />
                  )}
                </div>
              )}
              <label className="flex-1 cursor-pointer">
                <div className="border border-dashed border-white/20 hover:border-white/50 py-5 px-4 text-center rounded-sm transition-all bg-white/5">
                  <span className="text-[9px] uppercase tracking-[0.3em] text-gray-400">Cargar Archivo</span>
                </div>
                <input 
                  type="file" 
                  accept="image/*,video/*" 
                  className="hidden" 
                  onChange={handleFileUpload}
                />
              </label>
            </div>
            {settings.imageUrl && (
              <button 
                onClick={() => onUpdate({ ...settings, imageUrl: null, isLogoVideo: false })}
                className="mt-3 text-[9px] text-red-800 hover:text-red-500 uppercase tracking-[0.3em] transition-colors"
              >
                Eliminar Archivo
              </button>
            )}
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-3 font-semibold">Color de Acento</label>
            <div className="flex items-center gap-6">
              <div className="relative w-12 h-12 rounded-full border border-white/10 overflow-hidden">
                <input 
                  type="color" 
                  name="textColor"
                  value={settings.textColor}
                  onChange={handleChange}
                  className="absolute inset-0 w-[150%] h-[150%] -translate-x-1/4 -translate-y-1/4 cursor-pointer"
                />
              </div>
              <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">{settings.textColor}</span>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full bg-white text-black py-5 rounded-sm text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-gray-200 transition-colors mt-6 shadow-xl"
          >
            Aplicar Cambios
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoEditor;
