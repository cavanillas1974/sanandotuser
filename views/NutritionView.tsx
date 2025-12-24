
import React, { useState } from 'react';
import SectionHero from '../components/SectionHero';
import {
  Utensils, Zap, ShieldCheck, Flame, Droplets, Sparkles,
  BookOpen, Apple, Wheat, Beef, Loader2, ArrowRight,
  User, Calendar, Ruler, Weight, Ban, HeartPulse, Salad, Coffee, Soup,
  Printer, ClipboardList, Target, Clock, RefreshCw
} from 'lucide-react';
import { getPersonalizedMealPlan } from '../services/geminiService';

const NutritionView: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    height: '',
    weight: '',
    allergies: '',
    goal: '',
    duration: 'diario'
  });
  const [loading, setLoading] = useState(false);
  const [mealPlan, setMealPlan] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const plan = await getPersonalizedMealPlan(formData);
      setMealPlan(plan);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Función para limpiar texto de caracteres extraños de la IA
  const cleanText = (text: string) => {
    return text
      .replace(/[#*`]/g, '')
      .replace(/---/g, '')
      .trim();
  };

  if (mealPlan) {
    return (
      <div className="min-h-screen animate-in fade-in duration-700 pb-20">
        {/* Hero de impacto para el plan */}
        <div className="relative h-[35vh] w-full overflow-hidden print:hidden">
          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=1200"
            className="w-full h-full object-cover shadow-inner"
            alt="Nutrition Impact"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
          <div className="absolute bottom-10 left-8">
            <div className="bg-carrot text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-3 w-fit">Protocolo Maestro</div>
            <h2 className="text-4xl font-black text-stone-900 tracking-tighter uppercase leading-none">Tu Plan Bio-Vital</h2>
            <p className="text-stone-600 font-bold mt-2 italic">Calibrado para {formData.name}</p>
          </div>
        </div>

        <div className="px-6 space-y-10 -mt-8 relative z-10 print:mt-0 print:px-0">
          <div className="flex justify-between items-center print:hidden">
            <button
              onClick={() => setMealPlan(null)}
              className="bg-stone-100 text-stone-500 hover:bg-stone-200 px-6 py-3 rounded-2xl text-xs font-bold uppercase flex items-center gap-2 transition-all"
            >
              <RefreshCw size={14} /> Nuevo Plan
            </button>
            <button
              onClick={handlePrint}
              className="bg-carrot text-white px-6 py-3 rounded-2xl text-xs font-bold uppercase flex items-center gap-2 shadow-lg shadow-carrot/20 hover:scale-105 transition-all"
            >
              <Printer size={14} /> Imprimir Plan
            </button>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-[3.5rem] shadow-2xl border border-stone-100 print:shadow-none print:border-none print:p-0">
            <div className="prose prose-stone max-w-none">
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-stone-100">
                <div className="bg-carrot/10 p-4 rounded-3xl text-carrot">
                  <ClipboardList size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-stone-950 uppercase tracking-tighter m-0">Guía de Nutrición de Precisión</h3>
                  <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest m-0">Sincronización Fitoquímica Basada en Evidencia</p>
                </div>
              </div>

              <div className="space-y-8 text-stone-800 leading-relaxed">
                {mealPlan.split('\n').filter(line => line.trim() !== '').map((line, i) => {
                  const cleaned = cleanText(line);
                  if (line.startsWith('#')) return <h1 key={i} className="text-3xl font-black text-stone-900 border-none m-0 pt-4 print:text-2xl">{cleaned}</h1>;
                  if (line.includes('DESAYUNO') || line.includes('COMIDA') || line.includes('CENA')) return <h3 key={i} className="text-xl font-black text-carrot mt-8 mb-2 uppercase tracking-tighter">{cleaned}</h3>;
                  if (line.includes('EXPLICACIÓN') || line.includes('OBJETIVO')) return <div key={i} className="bg-stone-50 p-4 rounded-2xl border-l-4 border-stone-200 font-medium text-stone-600 mb-2">{cleaned}</div>;
                  if (line.includes('Sello del Guardián')) return <div key={i} className="mt-12 p-8 bg-sage/5 border border-sage/10 rounded-3xl italic text-sage text-lg text-center font-medium">{cleaned}</div>;
                  return <p key={i} className="text-base text-stone-700">{cleaned}</p>;
                })}
              </div>
            </div>
          </div>

          <div className="bg-stone-950 p-10 rounded-[3.5rem] text-white print:bg-white print:text-black print:border print:border-stone-200">
            <div className="flex gap-6 items-start">
              <div className="bg-white/10 p-4 rounded-2xl text-carrot">
                <Sparkles size={28} />
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-black uppercase tracking-tighter">Sabiduría del Guardián</h4>
                <p className="text-stone-400 text-sm leading-relaxed print:text-stone-700">
                  Este protocolo ha sido diseñado integrando tu biotipo de {formData.weight} kg con tu objetivo de salud. La gramática de la sanación reside en la constancia. Sigue estas pautas para optimizar tu metabolismo celular hoy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20 px-6">

      <SectionHero
        title="Crea tu plan"
        subtitle="Protocolo Maestro Nutricional"
        imageSrc="/assets/nutricional.png"
        icon={<Salad size={24} className="text-carrot" />}
      />

      <section className="bg-white p-10 rounded-[3.5rem] shadow-2xl border border-stone-100">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <div className="relative">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block px-2">Nombre Completo</label>
              <div className="relative">
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-stone-50 border-none rounded-2xl px-12 py-5 focus:ring-2 focus:ring-carrot/20 transition-all text-lg font-medium"
                  placeholder="Tu nombre"
                />
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={20} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block px-2">Edad</label>
                <div className="relative">
                  <input
                    required
                    type="number"
                    value={formData.age}
                    onChange={e => setFormData({ ...formData, age: e.target.value })}
                    className="w-full bg-stone-50 border-none rounded-2xl px-12 py-5 focus:ring-2 focus:ring-carrot/20 transition-all text-lg font-medium"
                    placeholder="Años"
                  />
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={20} />
                </div>
              </div>
              <div className="relative">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block px-2">Altura (cm)</label>
                <div className="relative">
                  <input
                    required
                    type="number"
                    value={formData.height}
                    onChange={e => setFormData({ ...formData, height: e.target.value })}
                    className="w-full bg-stone-50 border-none rounded-2xl px-12 py-5 focus:ring-2 focus:ring-carrot/20 transition-all text-lg font-medium"
                    placeholder="170"
                  />
                  <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={20} />
                </div>
              </div>
            </div>

            <div className="relative">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block px-2">Peso (kg)</label>
              <div className="relative">
                <input
                  required
                  type="number"
                  value={formData.weight}
                  onChange={e => setFormData({ ...formData, weight: e.target.value })}
                  className="w-full bg-stone-50 border-none rounded-2xl px-12 py-5 focus:ring-2 focus:ring-carrot/20 transition-all text-lg font-medium"
                  placeholder="70"
                />
                <Weight className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={20} />
              </div>
            </div>

            <div className="relative">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block px-2">Duración del Plan</label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, duration: 'diario' })}
                  className={`py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-all ${formData.duration === 'diario' ? 'bg-carrot text-white shadow-lg' : 'bg-stone-50 text-stone-400'}`}
                >
                  <Clock size={16} /> Diario
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, duration: 'semanal' })}
                  className={`py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-all ${formData.duration === 'semanal' ? 'bg-carrot text-white shadow-lg' : 'bg-stone-50 text-stone-400'}`}
                >
                  <Calendar size={16} /> Semanal
                </button>
              </div>
            </div>

            <div className="relative">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block px-2">Objetivo de Salud o Malestar</label>
              <div className="relative">
                <textarea
                  required
                  value={formData.goal}
                  onChange={e => setFormData({ ...formData, goal: e.target.value })}
                  className="w-full bg-stone-50 border-none rounded-2xl px-12 py-5 focus:ring-2 focus:ring-carrot/20 transition-all text-lg font-medium min-h-[120px]"
                  placeholder="Ej: Tengo fatiga crónica y quiero recuperar energía, o busco controlar mi glucosa..."
                />
                <Target className="absolute left-4 top-6 text-stone-300" size={20} />
              </div>
            </div>

            <div className="relative">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block px-2">Alergias o Restricciones</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.allergies}
                  onChange={e => setFormData({ ...formData, allergies: e.target.value })}
                  className="w-full bg-stone-50 border-none rounded-2xl px-12 py-5 focus:ring-2 focus:ring-carrot/20 transition-all text-lg font-medium"
                  placeholder="Ej: Nueces, Lactosa, Mariscos..."
                />
                <Ban className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={20} />
              </div>
            </div>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-carrot text-white font-black py-6 rounded-[2rem] shadow-2xl hover:bg-carrot/90 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={24} />
                Calculando Plan Maestro...
              </>
            ) : (
              <>
                Generar Mi Plan Maestro
                <ArrowRight size={24} />
              </>
            )}
          </button>
        </form>
      </section>

      <div className="bg-carrot/10 p-8 rounded-[3rem] flex gap-5 items-start border border-carrot/20">
        <HeartPulse className="text-carrot shrink-0 mt-1" size={24} />
        <div className="space-y-1">
          <h4 className="font-black text-carrot uppercase tracking-widest text-[10px]">Nutrición de Precisión</h4>
          <p className="text-stone-600 text-sm font-medium leading-relaxed">
            Utilizamos las bases de datos de nutrición clínica más fidedignas para encontrar la sinergia perfecta que tu cuerpo necesita hoy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NutritionView;

