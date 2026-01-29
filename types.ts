
export interface Garment {
  id: string;
  name: string;
  description: string;
  category: 'Remeras Personalizadas' | 'Remeras Basicas' | 'Productos' | 'Tazas' | 'Buzos';
  frontImage: string;
  backImage: string;
  material: string;
}

export interface LogoSettings {
  text: string;
  imageUrl: string | null;
  textColor: string;
  fontFamily: 'Almendra Display' | 'Cinzel' | 'Prata';
  isLogoVideo?: boolean;
}
