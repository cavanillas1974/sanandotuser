import React, { useState, useRef } from 'react';
import SectionHero from '../components/SectionHero';
import { identifyPlant } from '../services/geminiService';
import { Camera, Upload, Loader2, Sparkles, X, Eye, Info, FlaskConical, ShieldCheck } from 'lucide-react';

const VisionView: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        processImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async (base64: string) => {
    setLoading(true);
    setResult(null);
    try {
      const data = base64.split(',')[1];
      const identification = await identifyPlant(data);
      setResult(identification);
    } catch (error) {
      setResult("El Guardián no pudo interpretar esta imagen. Asegúrate de que el espécimen esté bien iluminado.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <SectionHero
        title="Visión Natural"
        subtitle="Identificación Fitoquímica"
        imageSrc="/assets/ojo.png"
        icon={<Eye size={24} className="text-blue-900" />}
      />

      <div className="px-6 space-y-2 -mt-4">
        <p className="text-stone-500 font-medium italic">Captura la esencia de lo que te rodea. Identifica plantas, semillas y raíces con precisión molecular.</p>
      </div>

      {!image ? (
        <div className="space-y-8">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-96 border-4 border-dashed border-stone-200 rounded-[4rem] flex flex-col items-center justify-center gap-6 hover:border-blue-400 hover:bg-blue-50/50 transition-all text-stone-300 hover:text-blue-900 group shadow-inner"
          >
            <div className="w-24 h-24 rounded-full bg-stone-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-100 transition-all">
              <Camera size={48} />
            </div>
            <div className="text-center">
              <span className="font-black text-2xl uppercase tracking-tighter">Capturar / Subir</span>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] mt-2 opacity-50">Soporta JPG, PNG, WEBP</p>
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileUpload}
            />
          </button>

          <div className="bg-white p-8 rounded-[3rem] border border-stone-100 shadow-xl flex items-start gap-6">
            <div className="bg-blue-50 p-4 rounded-2xl text-blue-900 shadow-sm">
              <Info size={28} />
            </div>
            <div className="space-y-2">
              <h4 className="font-black text-stone-900 uppercase tracking-widest text-xs">Instrucción del Guardián</h4>
              <p className="text-stone-500 text-sm leading-relaxed">
                Para una identificación precisa de fitoquímicos, intenta tomar la foto con luz natural cenital. Enfoca las hojas, tallos o semillas directamente.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in zoom-in-95 duration-500">
          <div className="relative rounded-[4rem] overflow-hidden shadow-2xl ring-8 ring-white">
            <img src={image} alt="Plant" className="w-full h-[50vh] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <button
              onClick={reset}
              className="absolute top-8 right-8 bg-white/20 hover:bg-white/40 text-white p-4 rounded-full transition-all backdrop-blur-xl border border-white/20 active:scale-90"
            >
              <X size={32} />
            </button>
            <div className="absolute bottom-10 left-10">
              <span className="bg-blue-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                Procesando Imagen...
              </span>
            </div>
          </div>

          {loading && (
            <div className="bg-white p-16 rounded-[4rem] flex flex-col items-center justify-center gap-6 border border-stone-100 shadow-2xl">
              <div className="relative">
                <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-900 rounded-full animate-spin"></div>
                <FlaskConical className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-900/30" size={32} />
              </div>
              <div className="text-center">
                <p className="text-blue-950 font-black text-2xl tracking-tighter">Decodificando Taxonomía...</p>
                <p className="text-stone-400 font-bold italic mt-2">Buscando en la farmacopea global</p>
              </div>
            </div>
          )}

          {result && (
            <div className="bg-emerald-950 text-white p-12 rounded-[4rem] shadow-2xl space-y-8 relative overflow-hidden border border-white/5">
              <div className="absolute top-0 right-0 p-10 opacity-5">
                <ShieldCheck size={180} />
              </div>
              <div className="flex items-center gap-4 text-amber-400 font-black uppercase tracking-[0.3em] text-[10px] relative z-10">
                <Sparkles size={20} /> Informe Fitoquímico Verificado
              </div>
              <div className="prose prose-invert max-w-none relative z-10">
                {result.split('\n').map((line, i) => (
                  <p key={i} className="mb-6 text-emerald-50/80 leading-relaxed font-light text-xl italic">{line}</p>
                ))}
              </div>
              <div className="pt-8 border-t border-white/10 relative z-10">
                <button onClick={reset} className="w-full bg-white text-emerald-950 font-black py-6 rounded-[2rem] shadow-2xl active:scale-95 transition-all uppercase tracking-widest text-sm">
                  Escanear Nuevo Espécimen
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VisionView;
