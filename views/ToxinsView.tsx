
import React, { useState } from 'react';
import SectionHero from '../components/SectionHero';
import { getToxinDamage } from '../services/geminiService';
import {
  Skull, AlertTriangle, Loader2, X, Zap,
  Wind, Beer, Pizza, CupSoda, Candy,
  Flame, Droplets, Smartphone, Moon,
  Activity, ShieldAlert, Biohazard,
  Factory, Beef, Milk, Pill, Trash2,
  CloudRain, Coffee, Radiation, Search,
  HeartCrack, BrainCircuit
} from 'lucide-react';

interface ToxinItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  category: string;
  color: string;
  damage?: string;
  loading?: boolean;
}

const TOXINS_DATABASE: ToxinItem[] = [
  { id: '1', name: 'Tabaco', icon: <Wind />, category: 'Inhalantes', color: 'text-stone-400' },
  { id: '2', name: 'Alcohol', icon: <Beer />, category: 'Sustancias', color: 'text-amber-500' },
  { id: '3', name: 'Comida Chatarra', icon: <Pizza />, category: 'Alimentos', color: 'text-orange-500' },
  { id: '4', name: 'Refrescos', icon: <CupSoda />, category: 'Bebidas', color: 'text-blue-400' },
  { id: '5', name: 'Azúcar Refinada', icon: <Candy />, category: 'Alimentos', color: 'text-rose-400' },
  { id: '6', name: 'Grasas Trans', icon: <Flame />, category: 'Alimentos', color: 'text-red-600' },
  { id: '7', name: 'Luz Azul Nocturna', icon: <Smartphone />, category: 'Digital', color: 'text-blue-600' },
  { id: '8', name: 'Falta de Sueño', icon: <Moon />, category: 'Hábito', color: 'text-indigo-400' },
  { id: '9', name: 'Estrés Crónico', icon: <Activity />, category: 'Psicosomático', color: 'text-emerald-500' },
  { id: '10', name: 'Sedentarismo', icon: <Trash2 />, category: 'Hábito', color: 'text-stone-500' },
  { id: '11', name: 'Glifosato', icon: <Biohazard />, category: 'Agroquímicos', color: 'text-lime-600' },
  { id: '12', name: 'Microplásticos', icon: <Milk />, category: 'Ambiental', color: 'text-sky-400' },
  { id: '13', name: 'Metales Pesados', icon: <Radiation />, category: 'Ambiental', color: 'text-purple-600' },
  { id: '14', name: 'Polución Aire', icon: <Factory />, category: 'Ambiental', color: 'text-slate-400' },
  { id: '15', name: 'Embutidos', icon: <Beef />, category: 'Alimentos', color: 'text-rose-700' },
  { id: '16', name: 'Antibióticos', icon: <Pill />, category: 'Fármacos', color: 'text-cyan-500' },
  { id: '17', name: 'Jarabe de Maíz', icon: <Droplets />, category: 'Alimentos', color: 'text-amber-600' },
  { id: '18', name: 'Exceso de Cafeína', icon: <Coffee />, category: 'Sustancias', color: 'text-stone-700' },
  { id: '19', name: 'Disruptores Endocrinos', icon: <ShieldAlert />, category: 'Químicos', color: 'text-pink-500' },
  { id: '20', name: 'Aceites de Semillas', icon: <CloudRain />, category: 'Alimentos', color: 'text-yellow-500' },
  { id: '21', name: 'Inflamación Sistémica', icon: <HeartCrack />, category: 'Biológico', color: 'text-red-500' },
  { id: '22', name: 'Dopamina Digital', icon: <BrainCircuit />, category: 'Digital', color: 'text-purple-400' },
  { id: '23', name: 'Edulcorantes', icon: <Search />, category: 'Alimentos', color: 'text-stone-300' },
  { id: '24', name: 'Falta de Sol', icon: <Radiation />, category: 'Hábito', color: 'text-amber-300' },
];

const ToxinsView: React.FC = () => {
  const [toxins, setToxins] = useState<ToxinItem[]>(TOXINS_DATABASE);
  const [selectedToxin, setSelectedToxin] = useState<ToxinItem | null>(null);

  const handleRevealDamage = async (toxin: ToxinItem) => {
    if (toxin.damage) {
      setSelectedToxin(toxin);
      return;
    }

    const index = toxins.findIndex(t => t.id === toxin.id);
    const updated = [...toxins];
    updated[index].loading = true;
    setToxins(updated);

    try {
      const damage = await getToxinDamage(toxin.name);
      updated[index].damage = damage;
      updated[index].loading = false;
      setToxins(updated);
      setSelectedToxin(updated[index]);
    } catch (e) {
      updated[index].loading = false;
      setToxins(updated);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">

      <SectionHero
        title="Matriz de Toxicidad"
        subtitle="Sentencia Biológica"
        imageSrc="https://images.unsplash.com/photo-1611270629569-8b357cb88da9?auto=format&fit=crop&q=80&w=1200"
        icon={<Skull size={24} className="text-red-600" />}
      />

      <section className="bg-rose-950 text-rose-100 p-6 rounded-[2.5rem] flex items-start gap-4 shadow-2xl border border-rose-900">
        <AlertTriangle className="text-rose-400 shrink-0" size={24} />
        <p className="text-sm font-medium leading-relaxed">
          Cada ítem representa un "retiro" de tu capital biológico. El conocimiento es tu único antídoto contra el acortamiento de telómeros.
        </p>
      </section>

      {/* Grid de 24 Iconos */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 px-2">
        {toxins.map((toxin) => (
          <button
            key={toxin.id}
            onClick={() => handleRevealDamage(toxin)}
            disabled={toxin.loading}
            className={`group relative aspect-square bg-white rounded-[2rem] border-2 border-stone-50 shadow-sm flex flex-col items-center justify-center gap-2 hover:border-red-500 hover:shadow-xl transition-all active:scale-90 ${toxin.loading ? 'opacity-50' : ''}`}
          >
            <div className={`p-2 transition-transform group-hover:scale-110 ${toxin.color}`}>
              {toxin.loading ? <Loader2 className="animate-spin" size={28} /> : React.cloneElement(toxin.icon as React.ReactElement, { size: 32 })}
            </div>
            <span className="text-[9px] font-black text-stone-900 uppercase tracking-tighter px-1 text-center leading-tight">
              {toxin.name}
            </span>
            {toxin.damage && (
              <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-sm shadow-red-500/50"></div>
            )}
          </button>
        ))}
      </div>

      {/* Modal de Daño Optimizado */}
      {selectedToxin && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-sm rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-12 duration-500 border-b-8 border-red-600">
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div className={`p-5 rounded-2xl bg-stone-50 ${selectedToxin.color} shadow-inner`}>
                  {React.cloneElement(selectedToxin.icon as React.ReactElement, { size: 40 })}
                </div>
                <button onClick={() => setSelectedToxin(null)} className="p-3 bg-stone-50 text-stone-300 hover:text-stone-950 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em]">{selectedToxin.category}</span>
                <h3 className="text-3xl font-black text-stone-950 tracking-tighter uppercase leading-none">{selectedToxin.name}</h3>
              </div>

              <div className="bg-stone-50 p-6 rounded-[2rem] border-l-4 border-red-600 relative">
                <p className="text-stone-800 text-base font-bold leading-relaxed italic">
                  "{selectedToxin.damage}"
                </p>
              </div>

              <div className="flex items-center gap-3 p-4 bg-red-50 rounded-2xl">
                <Biohazard className="text-red-600 shrink-0" size={20} />
                <p className="text-[10px] text-red-900 font-black uppercase tracking-tight">
                  Impacto irreversible en mitocondrias y replicación del ADN.
                </p>
              </div>

              <button
                onClick={() => setSelectedToxin(null)}
                className="w-full bg-stone-950 text-white font-black py-5 rounded-2xl shadow-xl active:scale-95 transition-all uppercase tracking-widest text-sm"
              >
                Prometo proteger mi ser
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center py-10 opacity-30">
        <p className="text-[9px] font-black text-stone-900 uppercase tracking-[0.5em]">
          Patología de la Modernidad • 2025
        </p>
      </footer>
    </div>
  );
};

export default ToxinsView;

