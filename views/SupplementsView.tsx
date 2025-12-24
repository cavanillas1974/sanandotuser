
import React, { useState } from 'react';
import SectionHero from '../components/SectionHero';
import {
  Pill, ShieldCheck, Sparkles, Zap, FlaskConical, X,
  ArrowRight, Heart, Brain, Activity, ShieldAlert, Droplets, Flame
} from 'lucide-react';

import { SUPPLEMENTS_DATA, Supplement } from '../data/supplementsData';

const SupplementsView: React.FC = () => {
  const [selectedSup, setSelectedSup] = useState<Supplement | null>(null);

  return (
    <div className="space-y-10 animate-in fade-in duration-700 px-6 pb-20">

      <SectionHero
        title="Suplementos Maestros"
        subtitle="Sincronización Fitoquímica"
        imageSrc="/assets/suplementos.png"
        icon={<Pill size={24} className="text-terracotta" />}
      />

      <div className="grid grid-cols-1 gap-6">
        {SUPPLEMENTS_DATA.map((sup) => (
          <button
            key={sup.id}
            onClick={() => setSelectedSup(sup)}
            className="bg-white rounded-[3rem] p-4 shadow-xl border border-stone-100 flex items-center gap-6 group hover:shadow-2xl transition-all text-left active:scale-95"
          >
            <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden shrink-0">
              <img src={sup.imageUrl} alt={sup.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="flex-1 pr-4">
              <span className="text-[9px] font-black text-terracotta uppercase tracking-widest mb-1 block">{sup.category}</span>
              <h3 className="text-xl font-black text-stone-950 serif leading-tight mb-2">{sup.name}</h3>
              <div className="flex flex-wrap gap-2">
                {sup.specs.slice(0, 2).map((s, i) => (
                  <span key={i} className="text-[8px] font-black bg-stone-50 text-stone-400 px-2 py-0.5 rounded-full uppercase">{s}</span>
                ))}
              </div>
            </div>
            <div className="bg-stone-50 p-4 rounded-full text-stone-200 group-hover:text-terracotta transition-colors">
              <ArrowRight size={20} />
            </div>
          </button>
        ))}
      </div>

      {/* Modal de Detalle */}
      {selectedSup && (
        <div className="fixed inset-0 z-[100] bg-stone-950/80 backdrop-blur-xl flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-[#f7f3ef] w-full max-w-md rounded-[4rem] shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-12 duration-500 border-b-8 border-terracotta">
            <div className="relative h-[30vh] shrink-0">
              <img src={selectedSup.imageUrl} alt={selectedSup.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#f7f3ef] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedSup(null)}
                className="absolute top-8 right-8 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all backdrop-blur-xl border border-white/20"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-10 space-y-8 overflow-y-auto no-scrollbar">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl bg-white shadow-sm ${selectedSup.colorClass}`}>
                    {selectedSup.icon}
                  </div>
                  <span className="text-[10px] font-black text-terracotta uppercase tracking-[0.3em]">{selectedSup.category}</span>
                </div>
                <h3 className="text-4xl font-black text-stone-950 serif tracking-tighter">{selectedSup.name}</h3>
                <p className="text-stone-600 text-lg font-medium leading-relaxed italic">{selectedSup.description}</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-stone-100">
                  <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-4">Especificaciones 100% Natural</h4>
                  <div className="space-y-3">
                    {selectedSup.specs.map((s, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <ShieldCheck className="text-sage" size={18} />
                        <span className="text-stone-800 font-bold text-sm uppercase tracking-tight">{s}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-stone-950 text-white p-6 rounded-[2.5rem] flex items-start gap-4">
                  <FlaskConical className="text-terracotta shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-[9px] font-black text-stone-500 uppercase tracking-widest mb-1">Evidencia Clínica</h4>
                    <p className="text-stone-300 text-xs italic font-medium leading-relaxed">{selectedSup.science}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedSup(null)}
                className="w-full bg-terracotta text-white font-black py-6 rounded-[2rem] shadow-2xl active:scale-95 transition-all uppercase tracking-widest text-sm"
              >
                Cerrar Protocolo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupplementsView;

