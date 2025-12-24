
import React, { useState, useRef } from 'react';
import { identifyPlant } from '../services/geminiService';
import { Camera, Upload, Loader2, Sparkles, X } from 'lucide-react';

const PlantIdView: React.FC = () => {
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
      setResult("No pudimos identificar esta planta. Asegúrate de que sea una foto clara.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-stone-900">Identificador de Plantas</h2>
      <p className="text-stone-600">Captura la sabiduría de la naturaleza. Toma una foto y te diré qué es y cómo usarla sanamente.</p>

      {!image ? (
        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="h-64 border-4 border-dashed border-stone-200 rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-emerald-300 hover:bg-emerald-50 transition-all text-stone-400 hover:text-emerald-700"
          >
            <Camera size={48} />
            <span className="font-bold text-lg">Tomar Foto o Subir</span>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileUpload}
            />
          </button>
        </div>
      ) : (
        <div className="space-y-6 animate-in zoom-in-95 duration-300">
          <div className="relative rounded-3xl overflow-hidden shadow-xl ring-4 ring-white">
            <img src={image} alt="Plant" className="w-full h-80 object-cover" />
            <button 
              onClick={reset}
              className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {loading && (
            <div className="bg-white p-10 rounded-3xl flex flex-col items-center justify-center gap-4 border border-stone-100 shadow-sm">
              <Loader2 className="animate-spin text-emerald-600" size={40} />
              <p className="text-stone-500 font-medium italic">Analizando fitoquímicos...</p>
            </div>
          )}

          {result && (
            <div className="bg-emerald-900 text-emerald-50 p-8 rounded-3xl shadow-lg space-y-4">
              <div className="flex items-center gap-2 text-amber-300 font-bold uppercase tracking-widest text-xs">
                <Sparkles size={16} /> Identificación Exitosa
              </div>
              <div className="prose prose-invert max-w-none">
                {result.split('\n').map((line, i) => (
                  <p key={i} className="mb-2 text-emerald-100 leading-relaxed">{line}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PlantIdView;
