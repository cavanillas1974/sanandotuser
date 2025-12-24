
import React, { useState, useEffect } from 'react';
import {
  Home as HomeIcon, Search as SearchIcon, User as UserIcon,
  Utensils, Bell, X, Sparkles, BookOpen, Quote, ArrowRight, Zap,
  Settings as SettingsIcon
} from 'lucide-react';
import HomeView from './views/HomeView';
import RemediesView from './views/RemediesView';
import VisionView from './views/VisionView';
import LiveSageView from './views/LiveSageView';
import LongevityView from './views/LongevityView';
import ToxinsView from './views/ToxinsView';
import SpicesView from './views/SpicesView';
import SettingsView from './views/SettingsView';
import NutritionView from './views/NutritionView';
import SupplementsView from './views/SupplementsView';
import ConsultDoctorView from './views/ConsultDoctorView';
import FarmaciaView from './views/FarmaciaView';
import { AppRoute, UserProfile } from './types';

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
  interface Window {
    aistudio?: AIStudio;
  }
}

interface NotificationTip {
  id: string;
  title: string;
  preview: string;
  detail: string;
  category: string;
}

const ANCESTRAL_TIPS: NotificationTip[] = [
  {
    id: '1',
    category: 'Bio-Activación',
    title: 'El Secreto del Ajo Machacado',
    preview: 'Nunca cocines el ajo inmediatamente después de cortarlo.',
    detail: 'Para liberar la alicina (el compuesto azufrado medicinal), debes triturar el ajo y dejarlo reposar 10 minutos antes de aplicarle calor. Esto permite que la enzima alinasa actúe. La ciencia moderna confirma que este reposo preserva sus propiedades antibióticas y protectoras del corazón.'
  },
  {
    id: '2',
    category: 'Alquimia de Especias',
    title: 'La Pareja Sagrada: Cúrcuma y Pimienta',
    preview: 'La cúrcuma sola casi no se absorbe en tu sangre.',
    detail: 'La piperina de la pimienta negra aumenta la absorción de la curcumina en un 2000%. Siempre mézclalas con una grasa saludable (aceite de oliva o coco) para activar el transporte liposomal natural. Es el protocolo de oro para desinflamar el cerebro y las articulaciones.'
  },
  {
    id: '3',
    category: 'Rituales Vitales',
    title: 'Agua Solarizada en Vidrio Azul',
    preview: 'Estructura tu agua con la frecuencia del sol.',
    detail: 'Exponer agua filtrada al sol en una botella de vidrio azul durante 1 a 4 horas ayuda a "estructurar" el líquido. Tradicionalmente se usa para calmar el sistema nervioso. Químicamente, la luz solar ayuda a reducir la carga bacteriana sutil y mejora la hidratación celular.'
  }
];

const Logo = () => (
  <div className="flex items-center gap-2 sm:gap-6 group cursor-pointer select-none">
    {/* Logotipo Imagen - Modificado para banner horizontal */}
    <div className="relative h-14 sm:h-20 flex items-center justify-center transition-all duration-1000 shrink-0">
      <img
        src="images/header_banner.png"
        alt="Sanando Tu Ser"
        className="h-full w-auto object-contain filter drop-shadow-xl"
      />
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  const [user, setUser] = useState<UserProfile>({
    name: 'Buscador',
    age: 30,
    medications: [],
    isPremium: true
  });

  const [apiKeySelected, setApiKeySelected] = useState<boolean | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedTip, setSelectedTip] = useState<NotificationTip | null>(null);
  const [hasNewNotifications, setHasNewNotifications] = useState(true);

  useEffect(() => {
    const checkApiKey = async () => {
      // Prioritize environment variable if set
      if (import.meta.env.VITE_GEMINI_API_KEY) {
        setApiKeySelected(true);
        return;
      }

      if (window.aistudio) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setApiKeySelected(selected);
      } else {
        setApiKeySelected(true);
      }
    };
    checkApiKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setApiKeySelected(true);
    }
  };

  const renderView = () => {
    switch (currentRoute) {
      case AppRoute.HOME: return <HomeView user={user} setRoute={setCurrentRoute} />;
      case AppRoute.REMEDIES: return <RemediesView user={user} />;
      case AppRoute.VISION: return <VisionView />;
      case AppRoute.LIVE_SAGE: return <LiveSageView />;
      case AppRoute.LONGEVITY: return <LongevityView user={user} />;
      case AppRoute.TOXINS: return <ToxinsView />;
      case AppRoute.SPICES: return <SpicesView />;
      case AppRoute.NUTRITION: return <NutritionView />;
      case AppRoute.SUPPLEMENTS: return <SupplementsView />;
      case AppRoute.CONSULT_DOCTOR: return <ConsultDoctorView />;
      case AppRoute.FARMACIA: return <FarmaciaView setRoute={setCurrentRoute} />;
      case AppRoute.SETTINGS: return <SettingsView user={user} setUser={setUser} />;
      default: return <HomeView user={user} setRoute={setCurrentRoute} />;
    }
  };

  if (apiKeySelected === false) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#f7f3ef] p-6 sm:p-8 text-center">
        <div className="bg-white p-8 sm:p-16 rounded-[3rem] sm:rounded-[4rem] shadow-2xl border border-stone-100 max-w-2xl w-full space-y-8 sm:space-y-12 animate-in zoom-in-95 duration-700">
          <div className="scale-100 origin-center justify-center flex">
            <Logo />
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-4xl font-black text-stone-900 serif tracking-tight">Portal al Santuario</h2>
            <p className="text-stone-500 text-base sm:text-lg leading-relaxed max-w-sm mx-auto">
              Activa la llave del conocimiento para iniciar tu proceso de sanación natural.
            </p>
          </div>
          <button
            onClick={handleSelectKey}
            className="w-full bg-[#1a1a1a] text-white font-black py-6 sm:py-8 rounded-[2rem] sm:rounded-[2.5rem] hover:bg-stone-800 transition-all shadow-xl active:scale-95 uppercase tracking-[0.2em] sm:tracking-[0.3em] text-sm sm:text-base"
          >
            Activar Sabiduría
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#f7f3ef] overflow-x-hidden bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('assets/fondo.png')" }}>
      <header className="px-4 sm:px-10 py-4 sm:py-6 flex items-center justify-between sticky top-0 bg-[#f7f3ef]/95 backdrop-blur-xl z-[70] border-b border-stone-200/40">
        <div className="origin-left transition-transform duration-500 hover:scale-[1.02]">
          <Logo />
        </div>
        <div className="flex items-center gap-2 sm:gap-4">

          {currentRoute !== AppRoute.HOME && (
            <button
              onClick={() => setCurrentRoute(AppRoute.HOME)}
              className="p-3 sm:p-5 text-white bg-[#a65d4a] rounded-full shadow-lg border border-white/20 hover:bg-[#8e4d3b] hover:shadow-xl transition-all active:scale-90 flex items-center justify-center animate-in fade-in zoom-in spin-in-180 duration-300"
              title="Cerrar sección"
            >
              <X size={20} className="sm:w-7 sm:h-7" />
            </button>
          )}

          <button
            onClick={() => { setShowNotifications(true); setHasNewNotifications(false); }}
            className="relative p-3 sm:p-5 text-[#a65d4a] bg-white rounded-full shadow-lg border border-white/50 hover:shadow-xl transition-all active:scale-90"
          >
            <Bell size={20} className="sm:w-7 sm:h-7" />
            {hasNewNotifications && (
              <span className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 bg-red-500 rounded-full border-2 border-[#f7f3ef] animate-bounce"></span>
            )}
          </button>
          <button
            onClick={() => setCurrentRoute(AppRoute.SETTINGS)}
            className="p-3 sm:p-5 bg-stone-900 text-white rounded-full shadow-lg hover:bg-stone-800 transition-all active:scale-90"
          >
            <SettingsIcon size={20} className="sm:w-7 sm:h-7" />
          </button>
        </div>
      </header>

      <main className="flex-1 pb-32 overflow-y-auto max-w-2xl mx-auto w-full">
        {renderView()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/98 backdrop-blur-2xl border-t border-stone-100 px-6 sm:px-10 py-4 sm:py-6 z-[80] flex items-center justify-between max-w-2xl mx-auto shadow-[0_-10px_40px_rgba(0,0,0,0.03)] rounded-t-[2.5rem] sm:rounded-t-[3rem]">
        <NavButton active={currentRoute === AppRoute.HOME} onClick={() => setCurrentRoute(AppRoute.HOME)} icon={<HomeIcon size={22} />} label="Inicio" />
        <NavButton active={currentRoute === AppRoute.REMEDIES} onClick={() => setCurrentRoute(AppRoute.REMEDIES)} icon={<Utensils size={22} />} label="Botica" />
        <NavButton active={currentRoute === AppRoute.CONSULT_DOCTOR} onClick={() => setCurrentRoute(AppRoute.CONSULT_DOCTOR)} icon={<Stethoscope size={22} />} label="Doctor" />
        <NavButton active={currentRoute === AppRoute.SETTINGS} onClick={() => setCurrentRoute(AppRoute.SETTINGS)} icon={<UserIcon size={22} />} label="Perfil" />
      </nav>

      {showNotifications && (
        <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-md flex items-end sm:items-center justify-center p-4">
          <div className="bg-[#f7f3ef] w-full max-w-xl rounded-[2.5rem] sm:rounded-[3.5rem] shadow-2xl h-[70vh] sm:h-[75vh] flex flex-col animate-in slide-in-from-bottom-12 duration-500 overflow-hidden">
            <header className="px-6 sm:px-10 py-6 sm:py-8 flex justify-between items-center bg-white border-b border-stone-100">
              <h3 className="text-xl sm:text-2xl font-black text-stone-900 uppercase tracking-tighter">Sabiduría del Turno</h3>
              <button onClick={() => setShowNotifications(false)} className="p-2 sm:p-3 bg-stone-50 rounded-full text-stone-400 hover:text-stone-900 transition-all">
                <X size={20} className="sm:w-6 sm:h-6" />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4 no-scrollbar">
              {ANCESTRAL_TIPS.map((tip) => (
                <button
                  key={tip.id}
                  onClick={() => setSelectedTip(tip)}
                  className="w-full bg-white p-5 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] text-left hover:shadow-xl transition-all border border-stone-50 group active:scale-98"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[8px] sm:text-[10px] font-black text-[#a65d4a] uppercase tracking-widest">{tip.category}</span>
                    <Sparkles size={14} className="text-stone-200 group-hover:text-amber-400 transition-colors sm:w-4 sm:h-4" />
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-stone-900 serif mb-1">{tip.title}</h4>
                  <p className="text-xs sm:text-sm text-stone-500 line-clamp-2">{tip.preview}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTip && (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] sm:rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500 border-b-8 border-[#a65d4a]">
            <div className="p-8 sm:p-10 space-y-6">
              <div className="flex justify-between items-start">
                <div className="bg-[#a65d4a]/10 p-4 sm:p-5 rounded-[1.5rem] sm:rounded-3xl text-[#a65d4a]">
                  <BookOpen size={28} className="sm:w-8 sm:h-8" />
                </div>
                <button onClick={() => setSelectedTip(null)} className="p-2 text-stone-300 hover:text-stone-950 transition-all">
                  <X size={24} className="sm:w-7 sm:h-7" />
                </button>
              </div>
              <div className="space-y-2">
                <span className="text-[9px] sm:text-[10px] font-black text-[#a65d4a] uppercase tracking-[0.3em] sm:tracking-[0.4em]">{selectedTip.category}</span>
                <h3 className="text-2xl sm:text-3xl font-black text-stone-950 serif leading-none">{selectedTip.title}</h3>
              </div>
              <div className="bg-stone-50 p-5 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] border border-stone-100">
                <p className="text-stone-800 text-base sm:text-lg italic leading-relaxed">"{selectedTip.detail}"</p>
              </div>
              <button
                onClick={() => setSelectedTip(null)}
                className="w-full bg-stone-950 text-white font-black py-5 rounded-xl sm:rounded-2xl shadow-xl uppercase tracking-widest text-[10px] sm:text-xs"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1.5 transition-all p-2 rounded-xl ${active ? 'text-[#3d342b]' : 'text-stone-400 hover:text-stone-600'}`}>
    <div className={`transition-transform duration-500 ${active ? 'scale-110 sm:scale-125 translate-y-[-2px] sm:translate-y-[-4px] text-[#a65d4a]' : 'hover:scale-110'}`}>
      {icon}
    </div>
    <span className="text-[8px] sm:text-[10px] font-black tracking-[0.1em] sm:tracking-widest uppercase">{label}</span>
  </button>
);

const Stethoscope = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4.8 2.3A.3.3 0 1 0 5 2a.3.3 0 0 0-.2.3Z" /><path d="M10 2v2" /><path d="M14 2v2" /><path d="M3 10a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2" /><path d="M7 12v6a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-6" /><circle cx="12" cy="18" r="2" />
  </svg>
);

export default App;
