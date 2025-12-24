import React, { useState } from 'react';
import SectionHero from '../components/SectionHero';
import {
  Stethoscope, ShieldAlert, X, ArrowRight, Activity,
  Flame, Wind, Droplets, Thermometer, Brain, HeartPulse,
  AlertCircle, Leaf, Sparkles, Loader2
} from 'lucide-react';

interface DiseaseRemedy {
  id: string;
  name: string;
  symptom: string;
  remedy: string;
  preparation: string;
  icon: React.ReactNode;
  color: string;
}

const COMMON_DISEASES: DiseaseRemedy[] = [
  {
    id: '1',
    name: 'Gastritis / Acidez',
    symptom: 'Ardor en el estómago, reflujo.',
    remedy: 'Jugo de Papa Cruda o Sábila.',
    preparation: 'Licuar media papa pelada con agua y tomar en ayunas por 9 días. O usar 2 cdas de cristal de sábila.',
    icon: <Flame size={24} />,
    color: 'text-orange-600 bg-orange-50'
  },
  {
    id: '2',
    name: 'Insomnio',
    symptom: 'Dificultad para conciliar el sueño.',
    remedy: 'Infusión de Valeriana y Melisa.',
    preparation: 'Hervir agua y dejar reposar 1 cdta de cada hierba por 10 min. Tomar 30 min antes de dormir.',
    icon: <Brain size={24} />,
    color: 'text-indigo-600 bg-indigo-50'
  },
  {
    id: '3',
    name: 'Estreñimiento',
    symptom: 'Evacuación difícil o poco frecuente.',
    remedy: 'Linaza en Remojo.',
    preparation: 'Dejar 1 cda de semillas de linaza en un vaso de agua toda la noche. Beber el gel y las semillas en la mañana.',
    icon: <Activity size={24} />,
    color: 'text-emerald-600 bg-emerald-50'
  },
  {
    id: '4',
    name: 'Gripe / Resfriado',
    symptom: 'Congestión, estornudos, malestar.',
    remedy: 'Té de Jengibre, Limón y Miel.',
    preparation: 'Hervir rodajas de jengibre, añadir jugo de 1 limón y miel pura al gusto. Tomar caliente.',
    icon: <Thermometer size={24} />,
    color: 'text-blue-600 bg-blue-50'
  },
  {
    id: '5',
    name: 'Ansiedad / Estrés',
    symptom: 'Palpitaciones, inquietud constante.',
    remedy: 'Ashwagandha y Pasiflora.',
    preparation: 'Suplementar con extracto de Ashwagandha o tomar té de pasiflora 2 veces al día.',
    icon: <HeartPulse size={24} />,
    color: 'text-rose-600 bg-rose-50'
  },
  {
    id: '6',
    name: 'Cistitis (Infección)',
    symptom: 'Ardor al orinar, urgencia.',
    remedy: 'Arándano Rojo y Cola de Caballo.',
    preparation: 'Beber jugo de arándano sin azúcar e infusión de cola de caballo para depurar las vías urinarias.',
    icon: <Droplets size={24} />,
    color: 'text-sky-600 bg-sky-50'
  },
  {
    id: '7',
    name: 'Migraña / Cefalea',
    symptom: 'Dolor pulsátil en la cabeza.',
    remedy: 'Magnesio y Matricaria.',
    preparation: 'Tomar 400mg de Citrato de Magnesio diario e infusión de Matricaria al inicio del dolor.',
    icon: <Activity size={24} />,
    color: 'text-purple-600 bg-purple-50'
  },
  {
    id: '8',
    name: 'Hipertensión (Auxiliar)',
    symptom: 'Presión arterial elevada.',
    remedy: 'Ajo y Flor de Jamaica.',
    preparation: 'Consumir 1 diente de ajo crudo machacado al día y beber agua de jamaica sin azúcar.',
    icon: <Wind size={24} />,
    color: 'text-red-600 bg-red-50'
  },
  {
    id: '9',
    name: 'Dolor Articular / Artritis',
    symptom: 'Inflamación y dolor en coyunturas.',
    remedy: 'Cúrcuma y Sauce Blanco.',
    preparation: 'Tomar cúrcuma con pimienta negra y té de corteza de sauce (aspirina natural).',
    icon: <Flame size={24} />,
    color: 'text-amber-600 bg-amber-50'
  },
  {
    id: '10',
    name: 'Acné / Dermatitis',
    symptom: 'Granos, eccema, piel irritada.',
    remedy: 'Agua de Avena y Caléndula.',
    preparation: 'Limpiar la zona con agua de avena fría y aplicar aceite o crema de caléndula.',
    icon: <Leaf size={24} />,
    color: 'text-teal-600 bg-teal-50'
  }
];

const ConsultDoctorView: React.FC = () => {
  const [selectedDisease, setSelectedDisease] = useState<DiseaseRemedy | null>(null);
  const [chatQuery, setChatQuery] = useState('');
  const [chatResponse, setChatResponse] = useState('');
  const [isLoadingChat, setIsLoadingChat] = useState(false);

  const handleAskDoctor = async () => {
    if (!chatQuery.trim()) return;
    setIsLoadingChat(true);
    try {
      // Dynamic import to avoid circular dependency issues if any, though here it's fine.
      const { getMedicalAdvice } = await import('../services/geminiService');
      const response = await getMedicalAdvice(chatQuery);
      setChatResponse(response as string);
      setChatQuery('');
    } catch (error) {
      console.error("Error asking doctor:", error);
      setChatResponse("Lo siento, hubo un error al consultar las bases de datos científicas. Por favor intenta de nuevo.");
    } finally {
      setIsLoadingChat(false);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-10 animate-in fade-in duration-700 px-4 sm:px-6 pb-20">
      <SectionHero
        title="Consultando al Doctor"
        subtitle="Protocolos de Apoyo Natural"
        imageSrc="/assets/doctor.png"
        icon={<Stethoscope size={24} className="text-blue-500" />}
      />

      {/* LEYENDA LEGAL ADAPTADA */}
      <section className="bg-red-50 border border-red-100 p-6 sm:p-8 rounded-[2rem] sm:rounded-[3rem] space-y-3 sm:space-y-4">
        <div className="flex items-center gap-2 sm:gap-3 text-red-600">
          <ShieldAlert size={20} className="sm:w-7 sm:h-7 shrink-0" />
          <h4 className="font-black uppercase tracking-widest text-[9px] sm:text-xs">AVISO DE RESPONSABILIDAD</h4>
        </div>
        <p className="text-red-950 text-[10px] sm:text-xs font-bold leading-relaxed italic">
          La información aquí proporcionada es de carácter puramente educativo y ancestral. NO sustituye el diagnóstico de un médico profesional. El uso es RESPONSABILIDAD EXCLUSIVA DEL USUARIO.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:gap-5">
        {COMMON_DISEASES.map((disease) => (
          <button
            key={disease.id}
            onClick={() => setSelectedDisease(disease)}
            className="bg-white rounded-[1.5rem] sm:rounded-[2.5rem] p-4 sm:p-6 shadow-lg border border-stone-100 flex items-center gap-4 sm:gap-6 group hover:shadow-xl transition-all text-left active:scale-95"
          >
            <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 ${disease.color} shadow-inner`}>
              {React.cloneElement(disease.icon as React.ReactElement, { size: 20, className: "sm:w-6 sm:h-6" })}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg sm:text-xl font-black text-stone-950 serif leading-tight mb-0.5 truncate">{disease.name}</h3>
              <p className="text-stone-400 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest truncate">{disease.symptom}</p>
            </div>
            <ArrowRight size={18} className="text-stone-200 group-hover:text-blue-500 transition-colors shrink-0" />
          </button>
        ))}
      </div>

      {/* Modal Detalle Adaptado */}
      {selectedDisease && (
        <div className="fixed inset-0 z-[100] bg-stone-950/80 backdrop-blur-xl flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-[#f7f3ef] w-full max-w-md rounded-[2.5rem] sm:rounded-[4rem] shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-12 duration-500 border-b-8 border-blue-600 max-h-[90vh]">
            <div className="p-6 sm:p-10 space-y-6 sm:space-y-8 overflow-y-auto no-scrollbar">
              <div className="flex justify-between items-start">
                <div className={`p-4 sm:p-6 rounded-[1.2rem] sm:rounded-[2rem] bg-white shadow-xl ${selectedDisease.color}`}>
                  {React.cloneElement(selectedDisease.icon as React.ReactElement, { size: 28, className: "sm:w-8 sm:h-8" })}
                </div>
                <button
                  onClick={() => setSelectedDisease(null)}
                  className="p-2 sm:p-3 bg-white text-stone-300 hover:text-stone-950 rounded-full transition-all border border-stone-100 shadow-sm"
                >
                  <X size={20} className="sm:w-6 sm:h-6" />
                </button>
              </div>

              <div className="space-y-1 sm:space-y-2">
                <span className="text-[9px] sm:text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] sm:tracking-[0.3em]">Protocolo Ancestral</span>
                <h3 className="text-2xl sm:text-4xl font-black text-stone-950 serif tracking-tighter uppercase leading-tight">{selectedDisease.name}</h3>
                <div className="flex items-center gap-2 text-stone-400">
                  <AlertCircle size={12} className="sm:w-3.5 sm:h-3.5" />
                  <p className="text-[10px] sm:text-xs font-bold uppercase tracking-tight">{selectedDisease.symptom}</p>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <div className="bg-white p-6 sm:p-8 rounded-[2rem] sm:rounded-[3rem] shadow-sm border border-stone-100 space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Sparkles className="text-amber-500 sm:w-5 sm:h-5" size={16} />
                    <h4 className="text-[9px] sm:text-[10px] font-black text-stone-400 uppercase tracking-widest">Remedio Sugerido</h4>
                  </div>
                  <p className="text-stone-900 text-lg sm:text-xl font-black serif italic leading-tight">"{selectedDisease.remedy}"</p>

                  <div className="pt-3 sm:pt-4 border-t border-stone-50">
                    <h4 className="text-[9px] sm:text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 sm:mb-3">Preparación</h4>
                    <p className="text-stone-700 text-xs sm:text-sm font-medium leading-relaxed">{selectedDisease.preparation}</p>
                  </div>
                </div>

                <div className="bg-red-950 text-white p-5 sm:p-6 rounded-[1.5rem] sm:rounded-[2.5rem] flex items-start gap-3 sm:gap-4 border border-red-900 shadow-xl">
                  {/* Fixed duplicate className attribute below by merging them */}
                  <ShieldAlert className="text-red-500 shrink-0 mt-0.5 sm:mt-1 sm:w-6 sm:h-6" size={18} />
                  <p className="text-[8px] sm:text-[10px] font-bold leading-relaxed m-0 uppercase tracking-tight">
                    NO ES DIAGNÓSTICO MÉDICO. SI PERSISTE EL DOLOR, CONSULTE A UN PROFESIONAL INMEDIATAMENTE.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedDisease(null)}
                className="w-full bg-stone-950 text-white font-black py-5 sm:py-7 rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl active:scale-95 transition-all uppercase tracking-widest text-[10px] sm:text-xs"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Medical Scientific Chat */}
      <section className="bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-xl border border-stone-100 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 bg-blue-50 rounded-full">
            <Brain className="text-blue-600" size={24} />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-stone-900 serif leading-none">Consultorio Científico</h3>
            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mt-1">Respaldo Internacional (USA, China, Europa)</p>
          </div>
        </div>

        <div className="bg-stone-50 rounded-2xl p-4 sm:p-6 min-h-[100px] border border-stone-100 text-stone-700 leading-relaxed text-sm sm:text-base whitespace-pre-line">
          {chatResponse ? (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              <span className="font-bold text-blue-900 block mb-2">Respuesta del Especialista:</span>
              {chatResponse}
            </div>
          ) : (
            <p className="text-stone-400 italic text-center py-4">
              "Pregunta cualquier duda médica. Validaré la información con las fuentes científicas más prestigiosas del mundo para darte tranquilidad."
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 relative">
          <input
            type="text"
            value={chatQuery}
            onChange={(e) => setChatQuery(e.target.value)}
            placeholder="Escribe tu duda médica aquí..."
            className="flex-1 bg-stone-100 border-none rounded-full py-4 px-6 text-stone-800 placeholder:text-stone-400 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            onKeyDown={(e) => e.key === 'Enter' && handleAskDoctor()}
            disabled={isLoadingChat}
          />
          <button
            onClick={handleAskDoctor}
            disabled={isLoadingChat || !chatQuery.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full transition-all disabled:opacity-50 disabled:scale-95 shadow-lg active:scale-90"
          >
            {isLoadingChat ? <Loader2 className="animate-spin" size={24} /> : <ArrowRight size={24} />}
          </button>
        </div>
      </section>
    </div>
  );
};

export default ConsultDoctorView;