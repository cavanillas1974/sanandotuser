
import React, { useState } from 'react';
import SectionHero from '../components/SectionHero';
import { SPICES_DATA, SpiceInfo } from '../data/spicesData';
import {
  Search, Loader2, X, Sparkles, FlaskConical,
  ShieldAlert, BookOpen, UtensilsCrossed, Info, Book, ArrowRight, Zap, CheckCircle2
} from 'lucide-react';

const SpicesView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedSpice, setSelectedSpice] = useState<SpiceInfo | null>(null);

  const filteredSpices = SPICES_DATA.filter(spice =>
    spice.name.toLowerCase().includes(search.toLowerCase()) ||
    spice.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleSpiceClick = (spice: SpiceInfo) => {
    setSelectedSpice(spice);
  };

  return (
    <div className="min-h-screen relative overflow-hidden pb-24 animate-in fade-in duration-1000">

      {/* Mystical Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-orange-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-amber-900/10 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      <div className="relative z-10 space-y-12 px-6 pt-8">

        <SectionHero
          title="Alquimia de Especias"
          subtitle="Tu Farmacia Ancestral"
          imageSrc="/assets/especias.png"
          icon={<Sparkles size={24} className="text-amber-500" />}
          titleClassName="text-orange-600"
        />

        {/* Dark Mystical Search Bar */}
        <div className="relative max-w-xl mx-auto group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-700 to-orange-900 rounded-full blur opacity-30 group-hover:opacity-70 transition duration-1000"></div>
          <div className="relative flex items-center bg-[#1c1917] border border-stone-800 rounded-full px-6 py-5 shadow-2xl">
            <Search className="text-amber-700/70 mr-4" size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar agente bioactivo..."
              className="flex-1 bg-transparent border-none outline-none text-stone-200 placeholder:text-stone-600 font-serif italic text-lg tracking-wide"
            />
          </div>
        </div>

        {/* Premium Dark Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSpices.map((spice) => (
            <button
              key={spice.id}
              onClick={() => handleSpiceClick(spice)}
              className="group relative bg-[#1c1917] rounded-xl p-8 text-left transition-all hover:-translate-y-2 hover:shadow-[0_20px_50px_-12px_rgba(234,88,12,0.15)] border border-stone-800 flex flex-col items-center gap-6 overflow-hidden"
            >
              {/* Internal Glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-orange-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative w-full aspect-square max-w-[160px] rounded-full flex items-center justify-center bg-gradient-to-b from-stone-800 to-stone-950 border border-stone-700/50 shadow-2xl group-hover:scale-110 transition-transform duration-700">
                <div className="absolute inset-0 rounded-full bg-orange-500/5 blur-md" />
                <span className="text-7xl select-none relative z-10 drop-shadow-2xl">{spice.emoji}</span>
              </div>

              <div className="text-center space-y-4 relative z-10 px-2 w-full">
                <h4 className="font-serif text-3xl text-transparent bg-clip-text bg-gradient-to-r from-stone-100 via-stone-200 to-stone-400 leading-tight group-hover:from-amber-200 group-hover:to-orange-400 transition-all duration-500">
                  {spice.name}
                </h4>
                <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-amber-900/50 to-transparent mx-auto group-hover:via-amber-500/50 transition-all" />
                <p className="text-[10px] font-bold text-stone-500 uppercase tracking-[0.3em] leading-relaxed group-hover:text-stone-400 transition-colors">
                  {spice.description}
                </p>
              </div>

              <div className="mt-auto pt-2 opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-4 group-hover:translate-y-0">
                <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest border-b border-amber-500/30 pb-1">Descubrir Secretos</span>
              </div>
            </button>
          ))}
        </div>

        {/* Modal - Dark Grimorio */}
        {selectedSpice && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-700">
            <div className="bg-[#12100e] w-full max-w-4xl sm:rounded-2xl shadow-2xl shadow-black overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-500 relative border border-white/5">

              {/* Close Button */}
              <button
                onClick={() => setSelectedSpice(null)}
                className="absolute top-8 right-8 z-50 p-2 bg-black/20 hover:bg-amber-900/20 text-stone-400 hover:text-amber-200 rounded-full transition-all border border-white/5"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col md:flex-row h-full">
                {/* Image Side */}
                <div className="w-full md:w-5/12 relative h-72 md:h-auto shrink-0 bg-stone-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12100e] via-transparent to-transparent z-10 md:bg-gradient-to-r" />
                  <img
                    src={selectedSpice.imageSrc}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/spices_home_card.png';
                    }}
                    alt={selectedSpice.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay Color for Mood */}
                  <div className="absolute inset-0 bg-amber-900/20 mix-blend-color" />

                  <div className="absolute bottom-10 left-10 z-20 md:hidden">
                    <h3 className="text-5xl font-serif text-white">{selectedSpice.name}</h3>
                  </div>
                </div>

                {/* Content Side */}
                <div className="flex-1 overflow-y-auto relative custom-scrollbar">
                  <div className="p-10 md:p-14 space-y-10">

                    <div className="space-y-4 hidden md:block">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="h-px w-8 bg-amber-700/50"></span>
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-600">Materia Médica</span>
                      </div>
                      <h3 className="text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-br from-amber-100 to-amber-600/80 leading-none">
                        {selectedSpice.name}
                      </h3>
                    </div>

                    <div className="space-y-10">
                      <div className="prose prose-invert">
                        <h4 className="font-serif text-2xl text-stone-200 italic mb-4 flex items-center gap-3">
                          <Sparkles className="text-amber-500" size={20} />
                          <span className="bg-clip-text text-transparent bg-gradient-to-r from-stone-200 to-stone-500">Propiedades Ocultas</span>
                        </h4>
                        <p className="text-stone-400 font-light text-lg leading-loose border-l border-amber-900/30 pl-6">
                          {selectedSpice.details.benefits}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-6">
                        <div className="bg-stone-900/50 p-6 rounded-xl border border-white/5 hover:border-amber-900/30 transition-colors">
                          <div className="flex items-center gap-3 mb-3">
                            <UtensilsCrossed size={16} className="text-stone-500" />
                            <h4 className="font-black text-stone-600 uppercase tracking-widest text-[10px]">Maridaje</h4>
                          </div>
                          <p className="text-stone-300 font-serif text-lg tracking-wide">
                            {selectedSpice.details.pairsWith}
                          </p>
                        </div>

                        <div className="bg-gradient-to-br from-amber-950/20 to-stone-900/50 p-6 rounded-xl border border-amber-900/10">
                          <div className="flex items-center gap-3 mb-3">
                            <FlaskConical size={16} className="text-amber-700" />
                            <h4 className="font-black text-amber-800 uppercase tracking-widest text-[10px]">Sinergia Alquímica</h4>
                          </div>
                          <p className="text-amber-100/60 font-medium italic">
                            "{selectedSpice.details.synergy}"
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedSpice(null)}
                      className="w-full mt-12 bg-stone-100 text-[#0c0a09] font-black py-5 hover:bg-white transition-all uppercase tracking-[0.3em] text-[10px] rounded-sm"
                    >
                      Cerrar Tomo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpicesView;
