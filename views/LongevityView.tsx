
import React, { useState, useEffect } from 'react';
import SectionHero from '../components/SectionHero';
import { getLongevityAdvice } from '../services/geminiService';
import { UserProfile } from '../types';
import {
  Sun, Leaf, Activity, Loader2, Info,
  Sparkles, Zap, Brain, Shield, Quote, X, FlaskConical, Heart,
  Timer, ArrowRight, Droplets, Microscope, Battery, ShieldCheck, Flame
} from 'lucide-react';

interface Props {
  user: UserProfile;
}

interface NutrientInfo {
  id: string;
  name: string;
  icon: React.ReactNode;
  summary: string;
  benefit: string;
  color: string;
  science: string;
  bgClass: string;
  textClass: string;
}

const NUTRIENT_DETAILS: Record<string, NutrientInfo> = {
  d3: {
    id: 'd3',
    name: 'Vitamina D3',
    icon: <Sun size={20} />,
    summary: 'Interruptor genético inflamatorio.',
    benefit: 'Inhibe la respuesta inflamatoria sistémica y protege los leucocitos del acortamiento telomérico.',
    color: 'amber',
    science: 'Actúa sobre los receptores nucleares de las células inmunes.',
    bgClass: 'bg-amber-100',
    textClass: 'text-amber-600'
  },
  b12: {
    id: 'b12',
    name: 'Vitamina B12',
    icon: <Brain size={20} />,
    summary: 'Guardián de la metilación.',
    benefit: 'Crucial para mantener la integridad genómica y reparar el ADN.',
    color: 'blue',
    science: 'Participa en el ciclo del carbono que repara el ADN.',
    bgClass: 'bg-blue-100',
    textClass: 'text-blue-600'
  },
  mag: {
    id: 'mag',
    name: 'Magnesio',
    icon: <Activity size={20} />,
    summary: 'Reparador de síntesis de ARN.',
    benefit: 'Estabiliza la estructura del ADN y previene aberraciones cromosómicas.',
    color: 'purple',
    science: 'Cofactor esencial en la replicación y reparación del ADN.',
    bgClass: 'bg-purple-100',
    textClass: 'text-purple-600'
  },
  k2: {
    id: 'k2',
    name: 'Vitamina K2',
    icon: <Heart size={20} />,
    summary: 'Protección cardiovascular.',
    benefit: 'Mantiene el calcio fuera de las arterias y protege el corazón.',
    color: 'rose',
    science: 'Activación de proteínas GLA que previenen calcificación.',
    bgClass: 'bg-rose-100',
    textClass: 'text-rose-600'
  },
  asta: {
    id: 'asta',
    name: 'Astaxantina',
    icon: <Zap size={20} />,
    summary: 'Carotenoide maestro.',
    benefit: 'Protege la membrana celular entera de la oxidación.',
    color: 'orange',
    science: 'Atraviesa la barrera hematoencefálica con alta potencia.',
    bgClass: 'bg-orange-100',
    textClass: 'text-orange-600'
  },
  poli: {
    id: 'poli',
    name: 'Polifenoles',
    icon: <Leaf size={20} />,
    summary: 'Activadores de SIRT1.',
    benefit: 'Activan mecanismos de reparación profunda imitando la restricción calórica.',
    color: 'emerald',
    science: 'Extienden la vida útil de las células a nivel núcleo.',
    bgClass: 'bg-emerald-100',
    textClass: 'text-emerald-600'
  },
  zinc: {
    id: 'zinc',
    name: 'Zinc',
    icon: <Shield size={20} />,
    summary: 'Escudo inmune celular.',
    benefit: 'Esencial para la función de más de 300 enzimas reparadoras.',
    color: 'indigo',
    science: 'Componente estructural de proteínas de unión al ADN.',
    bgClass: 'bg-indigo-100',
    textClass: 'text-indigo-600'
  },
  coq10: {
    id: 'coq10',
    name: 'Coenzima Q10',
    icon: <Activity size={20} />,
    summary: 'Chispa mitocondrial.',
    benefit: 'Crucial para el transporte de electrones y salud cardíaca.',
    color: 'rose',
    science: 'Actúa como portador de electrones en la respiración celular.',
    bgClass: 'bg-rose-100',
    textClass: 'text-rose-600'
  },
  omega: {
    id: 'omega',
    name: 'Omega-3',
    icon: <Droplets size={20} />,
    summary: 'Fluidez de membrana.',
    benefit: 'Reduce la inflamación crónica y protege el cerebro.',
    color: 'sky',
    science: 'Mantiene la elasticidad de las membranas celulares.',
    bgClass: 'bg-sky-100',
    textClass: 'text-sky-600'
  },
  nad: {
    id: 'nad',
    name: 'NAD+',
    icon: <Battery size={20} />,
    summary: 'Energía de reparación.',
    benefit: 'Esencial para las sirtuinas y la reparación del ADN.',
    color: 'cyan',
    science: 'Co-sustrato esencial para enzimas reparadoras PARP.',
    bgClass: 'bg-cyan-100',
    textClass: 'text-cyan-600'
  },
  quer: {
    id: 'quer',
    name: 'Quercetina',
    icon: <Microscope size={20} />,
    summary: 'Senolítico natural.',
    benefit: 'Ayuda a eliminar células senescentes que causan inflamación.',
    color: 'lime',
    science: 'Inhibe vías de supervivencia de células dañadas.',
    bgClass: 'bg-lime-100',
    textClass: 'text-lime-700'
  },
  curc: {
    id: 'curc',
    name: 'Curcumina',
    icon: <Flame size={20} />,
    summary: 'Modulador maestro.',
    benefit: 'Bloquea el interruptor principal de la inflamación NF-kB.',
    color: 'yellow',
    science: 'Interfiere con múltiples vías pro-inflamatorias.',
    bgClass: 'bg-yellow-100',
    textClass: 'text-yellow-700'
  }
};

const LongevityView: React.FC<Props> = ({ user }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedNutrient, setSelectedNutrient] = useState<NutrientInfo | null>(null);

  useEffect(() => {
    const fetchAdvice = async () => {
      try {
        const data = await getLongevityAdvice(user.age);
        setAdvice(data);
      } catch (err) {
        setAdvice("Tu cuerpo es un templo. Protégelo con Vitamina D, fermentos y ayuno.");
      } finally {
        setLoading(false);
      }
    };
    fetchAdvice();
  }, [user.age]);

  return (
    <div className="space-y-0 pb-12 animate-in fade-in duration-700">



      <SectionHero
        title="Ciencia de Longevidad"
        subtitle="Protocolo Celular"
        imageSrc="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=1200"
        icon={<Activity size={24} className="text-emerald-700" />}
      />

      <div className="px-6 -mt-2 mb-10">
        <div className="bg-white p-4 rounded-[2rem] flex items-center gap-4 border border-stone-100 shadow-sm w-fit">
          <div className="bg-emerald-50 p-2 rounded-full text-emerald-600">
            <Shield size={20} />
          </div>
          <div>
            <span className="block text-[8px] font-black uppercase tracking-widest text-stone-400">Índice Vital</span>
            <span className="font-black text-2xl tracking-tighter text-stone-800">92.4</span>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-12 -mt-8 relative z-10">
        {/* Section: Nutrientes de Longevidad - ULTRA MINIMALISTA */}
        <section className="bg-white p-10 rounded-[3.5rem] shadow-2xl border border-stone-100 space-y-10">
          <div className="flex items-center gap-4">
            <div className="bg-carrot/10 p-3 rounded-2xl text-carrot">
              <Sparkles size={24} />
            </div>
            <h3 className="font-black text-2xl text-stone-900 tracking-tighter uppercase">
              Nutrientes de Longevidad
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-12">
            {Object.values(NUTRIENT_DETAILS).map((n) => (
              <button
                key={n.id}
                onClick={() => setSelectedNutrient(n)}
                className="group flex flex-col items-center text-center gap-4 transition-all active:scale-95"
              >
                <div className={`${n.textClass} transition-transform group-hover:scale-125 duration-300`}>
                  {n.icon}
                </div>
                <h4 className="text-[11px] font-black text-stone-900 uppercase tracking-widest leading-none">
                  {n.name}
                </h4>
              </button>
            ))}
          </div>
        </section>

        {/* AI Advice */}
        <div className="bg-gradient-to-br from-stone-900 to-stone-950 text-stone-50 p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden border border-white/10">
          <div className="absolute top-0 right-0 p-10 opacity-[0.05]">
            <Activity size={250} />
          </div>
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-carrot p-3 rounded-2xl shadow-xl shadow-carrot/20"><Quote className="text-white rotate-180" size={28} /></div>
            <h3 className="text-2xl font-black tracking-tighter uppercase">Consejo del Guardián</h3>
          </div>

          {loading ? (
            <div className="flex flex-col items-center gap-4 py-12">
              <Loader2 className="animate-spin text-carrot" size={48} />
              <p className="italic text-stone-400 font-bold uppercase tracking-widest text-[10px]">Analizando Fitoquímicos...</p>
            </div>
          ) : (
            <div className="space-y-6 relative z-10">
              {advice?.split('\n').map((line, i) => (
                <p key={i} className="text-stone-300 leading-relaxed font-medium text-lg italic">{line.replace(/[#*`]/g, '')}</p>
              ))}
              <div className="pt-4 flex items-center gap-3 text-carrot font-black text-xs uppercase tracking-[0.2em]">
                <ArrowRight size={16} /> Aplicar ahora
              </div>
            </div>
          )}
        </div>

        {/* Pilares Maestros (Revertido a estilo anterior) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-emerald-900 text-white p-10 rounded-[3rem] shadow-xl space-y-6 border border-emerald-800 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
              <Timer size={120} />
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-emerald-800 p-3 rounded-2xl"><Timer className="text-emerald-400" size={28} /></div>
              <h4 className="font-black text-xl uppercase tracking-tighter">Ayuno Hormético</h4>
            </div>
            <p className="text-emerald-100/90 text-sm leading-relaxed font-medium">
              Eliminar azúcares activa la autofagia. El Guardián sugiere eliminar granos para activar los genes SIRT1 de longevidad y limpiar desechos metabólicos.
            </p>
          </div>

          <div className="bg-carrot p-10 rounded-[3rem] text-white space-y-6 shadow-xl shadow-carrot/20 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:scale-110 transition-transform">
              <Zap size={120} />
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-2xl"><Zap className="text-white" size={28} /></div>
              <h4 className="font-black text-xl uppercase tracking-tighter">Vigor Telomérico</h4>
            </div>
            <p className="text-white/90 text-sm leading-relaxed font-medium">
              El ejercicio de alta intensidad es el enfoque natural más eficaz para detener el acortamiento cromosómico. Activa la telomerasa hoy.
            </p>
          </div>
        </div>

        <footer className="bg-white p-8 rounded-[2.5rem] flex gap-6 items-start border border-stone-100 shadow-sm">
          <div className="bg-emerald-700 p-3 rounded-2xl text-white"><Info size={24} /></div>
          <p className="text-stone-500 text-[10px] leading-relaxed font-bold uppercase tracking-[0.1em]">
            Referencia: Farmacopea Europea & Elizabeth Blackburn. Los datos son informativos basados en fitoquímica fidedigna.
          </p>
        </footer>
      </div>

      {/* Nutrient Detail Modal Overlay */}
      {selectedNutrient && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-[#f7f3ef] w-full max-w-md rounded-[3.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 duration-500 border-b-8 border-carrot">
            <div className="p-10 space-y-8">
              <div className="flex justify-between items-start">
                <div className={`p-6 rounded-[2rem] bg-white shadow-xl ${selectedNutrient.textClass}`}>
                  {selectedNutrient.icon}
                </div>
                <button onClick={() => setSelectedNutrient(null)} className="p-3 bg-white text-stone-300 hover:text-stone-950 rounded-full transition-all border border-stone-100 shadow-sm">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-black text-carrot uppercase tracking-[0.3em]">Protocolo Vital</span>
                <h3 className="text-3xl font-black text-stone-950 tracking-tighter uppercase">{selectedNutrient.name}</h3>
                <p className={`text-lg font-bold italic ${selectedNutrient.textClass}`}>{selectedNutrient.summary}</p>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-stone-100">
                  <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block">Efecto Biológico</h4>
                  <p className="text-stone-800 text-base font-bold leading-relaxed">{selectedNutrient.benefit}</p>
                </div>
                <div className="flex items-start gap-4 p-6 bg-emerald-900/5 rounded-[2rem] border border-emerald-900/10">
                  <FlaskConical className="text-emerald-800 shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-[10px] font-black text-emerald-800/40 uppercase tracking-widest mb-1">Evidencia Científica</h4>
                    <p className="text-emerald-900 text-xs italic font-medium leading-relaxed">{selectedNutrient.science}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedNutrient(null)}
                className="w-full py-6 rounded-[2rem] bg-stone-950 text-white font-black text-sm tracking-[0.2em] uppercase active:scale-95 transition-all shadow-xl"
              >
                Integrar Conocimiento
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LongevityView;

