
import React from 'react';
import { AppRoute, UserProfile } from '../types';
import {
  Zap, Skull, ArrowRight, CheckCircle2, Shield, Camera, Pill, Stethoscope,
  Utensils, Settings, Eye, ScanEye, Archive, Soup, Sparkles
} from 'lucide-react';

interface Props {
  user: UserProfile;
  setRoute: (r: AppRoute) => void;
}

const MODULES = [
  {
    id: AppRoute.NUTRITION,
    title: 'PLAN NUTRICIONAL',
    subtitle: 'Alimentación Consciente y Ancestral',
    image: '/assets/nutricional.png'
  },
  {
    id: AppRoute.LIVE_SAGE,
    title: 'VOZ ORÁCULO',
    subtitle: 'Consejos Personalizados y Sabiduría Ancestral',
    image: '/assets/voz.png'
  },
  {
    id: AppRoute.CONSULT_DOCTOR,
    title: 'DOCTOR',
    subtitle: 'Conecta con un médico y sabiduría natural',
    image: '/assets/doctor.png'
  },
  {
    id: AppRoute.VISION,
    title: 'OJO FITOQUÍMICO',
    subtitle: 'Analiza compuestos de plantas y propiedades',
    image: '/assets/ojo.png'
  },
  {
    id: AppRoute.SUPPLEMENTS,
    title: 'SUPLEMENTOS',
    subtitle: 'Nutrición Natural y Apoyo Ancestral',
    image: '/assets/suplementos.png'
  },
  {
    id: AppRoute.REMEDIES,
    title: 'BOTICA ANCESTRAL',
    subtitle: 'Remedios, Hierbas y Sabiduría Milenaria',
    image: '/assets/botica.png'
  },
  {
    id: AppRoute.FARMACIA,
    title: 'FARMACIA',
    subtitle: 'Remedios Naturales y Sabiduría Ancestral',
    image: '/assets/farmacia_banner.png',
    customClass: 'object-cover object-center' // Centered crop for banner 
  },
  {
    id: AppRoute.SPICES,
    title: 'ALQUIMIA DE ESPECIAS',
    subtitle: 'Sabores, Aromas y Magia Culinaria',
    image: '/assets/especias.png'
  }
];

const HomeView: React.FC<Props> = ({ setRoute }) => {
  return (
    <div className="min-h-screen pb-32 animate-in fade-in duration-700 px-4 pt-8 bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('/assets/fondo.png')" }}>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black text-[#3d342b] serif tracking-tight">Inicio</h1>
      </div>

      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-black text-[#3d342b] serif mb-6 text-center">Módulos</h2>

        <div className="grid grid-cols-2 gap-4">
          {MODULES.map((module) => (
            <button
              key={module.id}
              onClick={() => setRoute(module.id)}
              className="flex flex-col gap-3 group text-center w-full"
            >
              <div className="w-full aspect-square rounded-[2rem] overflow-hidden shadow-xl border-2 border-[#5c4d3c]/20 relative bg-[#e8e1d5]">
                <img
                  src={module.image}
                  alt={module.title}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${module.customClass || ''}`}
                />

                {/* Overlay ligero al hacer hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              <div className="flex flex-col items-center gap-1">
                <span className="text-[#3d342b] font-black text-sm tracking-widest uppercase font-serif">
                  {module.title}
                </span>
                <span className="text-[#706457] text-[10px] sm:text-xs leading-tight max-w-[90%] font-medium">
                  {module.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeView;
