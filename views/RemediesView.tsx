import React, { useState, useRef } from 'react';
import SectionHero from '../components/SectionHero';
import { getNaturalRemedy, getMealPlan } from '../services/geminiService';
import { UserProfile } from '../types';
import {
  Search, Loader2, ShieldAlert, Leaf, Utensils,
  Droplets, Coffee, Soup, Salad, HeartPulse,
  Sparkles, ArrowRight, Download, Share2
} from 'lucide-react';
import html2canvas from 'html2canvas';

interface Props {
  user: UserProfile;
}

interface RemedyData {
  malady_name: string;
  root_cause: string;
  cure_description: string;
  recipe_title: string;
  ingredients: string[];
  preparation_steps: string[];
  frequency: string;
  excluded_foods: string;
}

const RemediesView: React.FC<Props> = ({ user }) => {
  const [symptom, setSymptom] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [remedyData, setRemedyData] = useState<RemedyData | null>(null);
  const [mealPlan, setMealPlan] = useState<string | null>(null);
  const [loadingMeal, setLoadingMeal] = useState(false);
  const infographicRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptom.trim()) return;
    setLoading(true);
    setErrorMsg('');
    setRemedyData(null);
    setMealPlan(null);

    try {
      const data = await getNaturalRemedy(symptom);
      setRemedyData(data as any);
    } catch (err) {
      setErrorMsg('No se pudo generar el remedio. Intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGetMealPlan = async () => {
    if (!remedyData) return;
    setLoadingMeal(true);
    try {
      const plan = await getMealPlan(remedyData.malady_name);
      setMealPlan(plan);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingMeal(false);
    }
  };

  const handleDownloadInfographic = async () => {
    if (!infographicRef.current) return;
    try {
      const canvas = await html2canvas(infographicRef.current, {
        backgroundColor: '#f7f3ef',
        scale: 2,
        useCORS: true
      });
      const link = document.createElement('a');
      link.download = `Remedio_${remedyData?.recipe_title.replace(/\s+/g, '_') || 'Natural'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      console.error('Download failed', e);
    }
  };

  return (
    <div className="space-y-8 px-0 pb-20 animate-in fade-in duration-700">

      <SectionHero
        title="Botica Natural"
        subtitle="Recetas de la tierra"
        imageSrc="/assets/botica.png"
        icon={<Leaf size={24} className="text-terracotta" />}
      />

      <div className="px-6 space-y-8">
        <form onSubmit={handleSubmit} className="relative group">
          <input
            type="text"
            value={symptom}
            onChange={(e) => setSymptom(e.target.value)}
            placeholder="Escribe tu síntoma o malestar aquí..."
            className="w-full bg-white border border-stone-100 rounded-[2.5rem] px-8 py-6 pl-14 focus:ring-2 focus:ring-terracotta/20 outline-none transition-all shadow-sm group-hover:shadow-md text-lg"
          />
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-300" size={24} />
          <button
            disabled={loading}
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-terracotta text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-terracotta/90 transition-all active:scale-90 shadow-lg disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <ArrowRight size={20} />}
          </button>
        </form>

        {errorMsg && (
          <div className="bg-red-50 p-6 rounded-3xl text-center text-red-800 font-medium border border-red-100 animate-in fade-in">
            {errorMsg}
          </div>
        )}

        {remedyData && (
          <div className="space-y-8 animate-in slide-in-from-bottom-10 duration-700">

            {/* Action Bar */}
            <div className="flex gap-4">
              <button
                onClick={handleGetMealPlan}
                disabled={loadingMeal}
                className="flex-1 bg-white text-stone-600 border border-stone-200 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-stone-50 transition-all shadow-sm"
              >
                {loadingMeal ? <Loader2 className="animate-spin" size={16} /> : <Utensils size={16} />}
                Plan Alimenticio
              </button>
              <button
                onClick={handleDownloadInfographic}
                className="flex-1 bg-emerald-900 text-emerald-50 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-800 transition-all shadow-lg active:scale-95"
              >
                <Download size={16} />
                Descargar Infografía
              </button>
            </div>

            {/* Infographic Card (Target for Download) */}
            <div ref={infographicRef} className="bg-[#f7f3ef] p-4 sm:p-0 rounded-[3rem]">
              <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-stone-100 relative">
                {/* Decorative Header Image */}
                <div className="h-48 relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=1200" alt="Frascos de Especias" className="w-full h-full object-cover" />
                </div>

                <div className="p-8 sm:p-10 pb-0 space-y-4">
                  <span className="bg-terracotta/10 text-terracotta px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-terracotta/20 inline-block">
                    Remedio Ancestral
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-stone-900 serif leading-none">
                    {remedyData.recipe_title}
                  </h2>
                </div>

                <div className="p-8 sm:p-10 pt-6 space-y-8">
                  {/* Diagnosis Section */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-stone-50 p-6 rounded-[1.5rem] border border-stone-100">
                      <div className="flex items-center gap-2 mb-2 text-stone-400">
                        <ShieldAlert size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Causa Raíz</span>
                      </div>
                      <p className="text-stone-800 text-sm font-medium leading-relaxed">
                        {remedyData.root_cause}
                      </p>
                    </div>
                    <div className="bg-emerald-50/50 p-6 rounded-[1.5rem] border border-emerald-100/50">
                      <div className="flex items-center gap-2 mb-2 text-emerald-600/60">
                        <Sparkles size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">El Enfoque</span>
                      </div>
                      <p className="text-emerald-900 text-sm font-medium leading-relaxed italic">
                        "{remedyData.cure_description}"
                      </p>
                    </div>
                  </div>

                  {/* Ingredients */}
                  <div>
                    <h3 className="font-serif text-xl text-stone-900 mb-4 flex items-center gap-2">
                      <Leaf className="text-earth" size={20} />
                      Materia Médica
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {remedyData.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-center gap-3 text-stone-600 text-sm bg-stone-50 p-3 rounded-xl border border-stone-100/50">
                          <div className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Preparation */}
                  <div>
                    <h3 className="font-serif text-xl text-stone-900 mb-4 flex items-center gap-2">
                      <Share2 className="text-earth" size={18} />
                      Preparación
                    </h3>
                    <div className="space-y-4">
                      {remedyData.preparation_steps.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="font-black text-stone-200 text-2xl leading-none -mt-1">{i + 1}</span>
                          <p className="text-stone-700 text-sm leading-relaxed border-b border-stone-100 pb-2 w-full">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Info */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-dashed border-stone-200">
                    <div className="flex-1">
                      <span className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Dosis</span>
                      <p className="text-stone-800 text-sm font-bold">{remedyData.frequency}</p>
                    </div>
                    {remedyData.excluded_foods && (
                      <div className="flex-1">
                        <span className="block text-[10px] font-black text-red-300 uppercase tracking-widest mb-1">Evitar</span>
                        <p className="text-red-900 text-sm">{remedyData.excluded_foods}</p>
                      </div>
                    )}
                  </div>

                  <div className="text-center pt-4">
                    <p className="text-[10px] text-stone-300 font-mono tracking-widest uppercase">Curando Tu Ser • Medicina Ancestral</p>
                  </div>
                </div>
              </div>
            </div>

            {mealPlan && (
              <div id="meal-plan-bento" className="space-y-6 pt-8 border-t border-stone-100">
                <div className="flex items-center gap-4">
                  <div className="bg-sage/10 p-3 rounded-2xl text-sage shadow-sm"><HeartPulse size={24} /></div>
                  <h3 className="text-2xl font-black text-stone-900 tracking-tighter uppercase leading-none">Nutrición Curativa</h3>
                </div>

                <div className="grid grid-cols-1 gap-5">
                  {mealPlan.split('\n').filter(l => l.includes(':')).map((line, i) => {
                    const [type, content] = line.split(':');
                    const cleanType = type.replace(/[#*|-]/g, '').trim();
                    const cleanContent = content.replace(/[#*|-]/g, '').trim();
                    const icons: any = {
                      'DESAYUNO': <Coffee className="text-amber-600" />,
                      'COMIDA': <Soup className="text-sage" />,
                      'CENA': <Salad className="text-terracotta" />,
                      'BEBIDA': <Droplets className="text-blue-400" />
                    };
                    return (
                      <div key={i} className="bg-white p-7 rounded-[2.5rem] shadow-xl flex gap-6 items-center border border-stone-50">
                        <div className="bg-stone-50 p-5 rounded-2xl shadow-inner shrink-0">
                          {icons[cleanType.toUpperCase()] || <Utensils className="text-stone-400" />}
                        </div>
                        <div className="space-y-1">
                          <span className="block text-[10px] font-black text-stone-300 uppercase tracking-widest">{cleanType}</span>
                          <p className="text-stone-800 font-bold text-lg leading-snug">{cleanContent}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {loading && !remedyData && (
          <div className="flex flex-col items-center justify-center py-24 space-y-6">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-stone-100 border-t-terracotta rounded-full animate-spin"></div>
              <Leaf className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-terracotta/30" size={24} />
            </div>
            <p className="text-stone-500 font-bold serif italic text-xl">Consultando farmacopeas ancestrales...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RemediesView;
