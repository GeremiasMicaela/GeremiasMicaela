
import React from 'react';
import { LogoSettings } from '../types';

interface HeaderProps {
  settings: LogoSettings;
  onEditClick: () => void;
  isAdmin: boolean;
}

const Header: React.FC<HeaderProps> = ({ settings, onEditClick, isAdmin }) => {
  const getFontClass = () => {
    switch(settings.fontFamily) {
      case 'Cinzel': return 'font-brand-cinzel';
      case 'Prata': return 'font-brand-prata';
      default: return 'font-brand-almendra';
    }
  };

  return (
    <header className="py-14 px-6 border-b border-white/10 flex flex-col items-center sticky top-0 bg-black/95 backdrop-blur-lg z-40 transition-all duration-500">
      <div 
        className={`flex flex-col items-center text-center gap-2 group ${isAdmin ? 'cursor-pointer' : 'cursor-default'}`} 
        onClick={() => isAdmin && onEditClick()}
      >
        {settings.imageUrl ? (
          settings.isLogoVideo ? (
            <video
              src={settings.imageUrl}
              autoPlay
              loop
              muted
              playsInline
              className={`h-24 w-auto object-contain transition-transform duration-700 mb-2 pointer-events-none ${isAdmin ? 'group-hover:scale-105' : ''}`}
            />
          ) : (
            <img 
              src={settings.imageUrl} 
              alt="Logotipo Pangea" 
              className={`h-24 w-auto object-contain transition-transform duration-700 mb-2 ${isAdmin ? 'group-hover:scale-105' : ''}`}
            />
          )
        ) : null}
        <h1 
          className={`text-5xl md:text-7xl tracking-tight leading-none ${getFontClass()}`}
          style={{ color: settings.textColor }}
        >
          {settings.text}
        </h1>
      </div>

      {isAdmin && (
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <button 
            onClick={onEditClick}
            className="text-[9px] uppercase tracking-[0.4em] text-yellow-600 hover:text-yellow-400 transition-colors flex items-center gap-3 border border-yellow-900/30 px-4 py-2 rounded-full"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            Editar Identidad
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
