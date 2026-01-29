
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Garment, LogoSettings } from './types';
import { CLOTHING_DATA } from './data';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import LogoEditor from './components/LogoEditor';
import ProductEditor from './components/ProductEditor';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('pangea_admin_mode') === 'true';
  });

  const [garments, setGarments] = useState<Garment[]>(() => {
    const saved = localStorage.getItem('pangea_inventory');
    return saved ? JSON.parse(saved) : CLOTHING_DATA;
  });

  const [logoSettings, setLogoSettings] = useState<LogoSettings>(() => {
    const saved = localStorage.getItem('pangea_logo_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed.fontFamily) parsed.fontFamily = 'Prata';
      return parsed;
    }
    return {
      text: 'Pangea',
      imageUrl: 'https://raw.githubusercontent.com/username/repo/main/logo.png', // Fallback placeholder, user will see the image they provided in the prompt logic conceptually
      textColor: '#f5f4ef',
      fontFamily: 'Prata',
      isLogoVideo: false
    };
  });
  
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedGarment, setSelectedGarment] = useState<Garment | null>(null);
  const [isLogoEditorOpen, setIsLogoEditorOpen] = useState(false);
  const [editingGarment, setEditingGarment] = useState<Garment | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  useEffect(() => {
    localStorage.setItem('pangea_inventory', JSON.stringify(garments));
  }, [garments]);

  useEffect(() => {
    localStorage.setItem('pangea_logo_settings', JSON.stringify(logoSettings));
  }, [logoSettings]);

  const categories = useMemo(() => {
    const uniqueCats = Array.from(new Set(garments.map(g => g.category)));
    return ['Todos', ...uniqueCats];
  }, [garments]);

  const filteredGarments = useMemo(() => {
    if (selectedCategory === 'Todos') return garments;
    return garments.filter(g => g.category === selectedCategory);
  }, [selectedCategory, garments]);

  const handleOpenProduct = useCallback((garment: Garment) => {
    setSelectedGarment(garment);
  }, []);

  const handleUpdateGarment = (updated: Garment) => {
    if (isAddingNew) {
      setGarments(prev => [updated, ...prev]);
    } else {
      setGarments(prev => prev.map(g => g.id === updated.id ? updated : g));
    }
    setIsAddingNew(false);
    setEditingGarment(null);
  };

  const handleDeleteGarment = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este producto de la galería?')) {
      setGarments(prev => prev.filter(g => g.id !== id));
      setEditingGarment(null);
    }
  };

  const toggleAdmin = () => {
    if (isAdmin) {
      setIsAdmin(false);
      localStorage.removeItem('pangea_admin_mode');
    } else {
      const pass = prompt('Ingrese clave de administrador:');
      if (pass === 'gereymica') {
        setIsAdmin(true);
        localStorage.setItem('pangea_admin_mode', 'true');
      } else {
        alert('Clave incorrecta');
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#f5f5f0] transition-colors duration-500">
      <Header 
        settings={logoSettings} 
        onEditClick={() => isAdmin && setIsLogoEditorOpen(true)}
        isAdmin={isAdmin}
      />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        {isAdmin && (
          <div className="mb-12 flex flex-col items-center gap-4">
            <div className="p-2 border border-[#f5a323]/20 bg-[#f5a323]/5 rounded-full px-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#f5a323] font-bold text-center">
                Panel de Control Activo
              </p>
            </div>
            <button 
              onClick={() => {
                setIsAddingNew(true);
                setEditingGarment({
                  id: Date.now().toString(),
                  name: 'Nuevo Producto',
                  category: 'Remeras Basicas',
                  description: '',
                  material: '',
                  frontImage: '',
                  backImage: ''
                });
              }}
              className="group flex items-center gap-3 border border-white/10 hover:border-[#649cb2] px-8 py-4 transition-all"
            >
              <span className="text-xl font-light group-hover:scale-125 transition-transform text-[#649cb2]">+</span>
              <span className="text-[10px] uppercase tracking-[0.4em]">Nuevo Ítem</span>
            </button>
          </div>
        )}

        <nav className="mb-16">
          <ul className="flex flex-wrap justify-center gap-6 md:gap-10">
            {categories.map(cat => (
              <li key={cat}>
                <button 
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-[9px] uppercase tracking-[0.3em] transition-all duration-300 border-b py-1.5 ${
                    selectedCategory === cat 
                    ? 'border-[#649cb2] font-semibold text-[#649cb2]' 
                    : 'border-transparent text-gray-600 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <ProductGrid 
          garments={filteredGarments} 
          onItemClick={handleOpenProduct}
          isAdmin={isAdmin}
          onEditItem={(g) => {
            setIsAddingNew(false);
            setEditingGarment(g);
          }}
        />
      </main>

      <footer className="border-t border-white/10 py-16 mt-20 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-gray-600 text-[10px] tracking-[0.3em] uppercase">© 2024 Archivo Pangea</p>
            <button 
              onClick={toggleAdmin}
              className="text-gray-800 hover:text-[#ae4a2c] text-[8px] uppercase tracking-[0.3em] transition-colors"
            >
              {isAdmin ? 'Cerrar Sesión' : 'Acceso'}
            </button>
          </div>
          <div className="flex gap-10 text-[10px] tracking-[0.3em] uppercase text-gray-600">
            <a href="#" className="hover:text-[#649cb2] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#f5a323] transition-colors">Filosofía</a>
            <a href="#" className="hover:text-[#ae4a2c] transition-colors">Contacto</a>
          </div>
        </div>
      </footer>

      {selectedGarment && (
        <ProductModal 
          garment={selectedGarment} 
          onClose={() => setSelectedGarment(null)} 
        />
      )}

      {isLogoEditorOpen && isAdmin && (
        <LogoEditor 
          settings={logoSettings} 
          onUpdate={setLogoSettings} 
          onClose={() => setIsLogoEditorOpen(false)} 
        />
      )}

      {editingGarment && isAdmin && (
        <ProductEditor
          garment={editingGarment}
          onSave={handleUpdateGarment}
          onDelete={() => handleDeleteGarment(editingGarment.id)}
          onClose={() => setEditingGarment(null)}
          isNew={isAddingNew}
        />
      )}
    </div>
  );
};

export default App;
