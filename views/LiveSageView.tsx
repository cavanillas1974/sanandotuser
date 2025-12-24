import React, { useState, useEffect, useRef } from 'react';
import SectionHero from '../components/SectionHero';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { Mic, MicOff, Loader2, Sparkles, MessageCircleHeart, Quote, Volume2, X } from 'lucide-react';
import { SYSTEM_INSTRUCTION } from '../constants';

const LiveSageView: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'active'>('idle');
  const [transcription, setTranscription] = useState<string[]>([]);

  const audioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
    return bytes;
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number) => {
    const dataInt16 = new Int16Array(data.buffer);
    const buffer = ctx.createBuffer(1, dataInt16.length, sampleRate);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < dataInt16.length; i++) channelData[i] = dataInt16[i] / 32768.0;
    return buffer;
  };

  const toggleSession = async () => {
    if (isActive) {
      sessionRef.current?.close();
      streamRef.current?.getTracks().forEach(t => t.stop());
      setIsActive(false);
      setStatus('idle');
      return;
    }

    setStatus('connecting');
    try {
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
              let binary = '';
              const bytes = new Uint8Array(int16.buffer);
              for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
              sessionPromise.then(s => s.sendRealtimeInput({
                media: { data: btoa(binary), mimeType: 'audio/pcm;rate=16000' }
              }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
            setStatus('active');
            setIsActive(true);
          },
          onmessage: async (msg: LiveServerMessage) => {
            const audioBase64 = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioBase64) {
              const buf = await decodeAudioData(decode(audioBase64), outputCtx, 24000);
              const source = outputCtx.createBufferSource();
              source.buffer = buf;
              source.connect(outputCtx.destination);
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buf.duration;
              sourcesRef.current.add(source);
            }
            if (msg.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
            if (msg.serverContent?.outputTranscription) {
              setTranscription(prev => [...prev.slice(-6), `Guardián: ${msg.serverContent!.outputTranscription!.text}`]);
            }
            if (msg.serverContent?.inputTranscription) {
              setTranscription(prev => [...prev.slice(-6), `Tú: ${msg.serverContent!.inputTranscription!.text}`]);
            }
          },
          onerror: () => setStatus('idle'),
          onclose: () => setStatus('idle'),
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
          systemInstruction: SYSTEM_INSTRUCTION + " Responde de forma cálida, mística pero científica, y muy concisa por voz. Eres la voz de la naturaleza.",
          outputAudioTranscription: {},
          inputAudioTranscription: {},
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setStatus('idle');
    }
  };

  return (
    <div className="space-y-12 h-full flex flex-col items-center animate-in fade-in duration-1000">
      <div className="w-full">
        <SectionHero
          title="El Oráculo de Voz"
          subtitle="Frecuencia de Sanación"
          imageSrc="/assets/voz.png"
          icon={<Mic size={24} className="text-rose-600" />}
        />
        <p className="text-stone-500 font-medium italic text-lg text-center mt-6 px-6">Habla con el Guardián. Su voz es la frecuencia de la sanación.</p>
      </div>

      <div className="relative w-full aspect-square max-w-sm flex items-center justify-center">
        {/* Animated Premium Aura */}
        <div className={`absolute inset-0 rounded-full bg-emerald-100/30 transition-all duration-1000 ${isActive ? 'animate-pulse scale-125' : 'scale-0'}`} />
        <div className={`absolute inset-4 rounded-full border-8 border-emerald-950/5 transition-all duration-1000 ${isActive ? 'scale-110' : 'scale-100'}`} />
        <div className={`absolute inset-10 rounded-full border-4 border-amber-400/20 transition-all duration-700 ${isActive ? 'animate-ping' : 'opacity-0'}`} />

        <button
          onClick={toggleSession}
          disabled={status === 'connecting'}
          className={`relative z-10 w-64 h-64 rounded-full flex flex-col items-center justify-center gap-4 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 transition-all active:scale-90 ${isActive ? 'bg-rose-600 border-rose-500 text-white animate-pulse' : 'bg-emerald-950 border-emerald-900 text-white hover:bg-emerald-900'}`}
        >
          {status === 'connecting' ? (
            <Loader2 className="animate-spin" size={64} />
          ) : isActive ? (
            <MicOff size={64} />
          ) : (
            <Mic size={64} />
          )}
          <span className="font-black text-xs tracking-[0.4em] uppercase">
            {isActive ? 'Concluir' : 'Invocar'}
          </span>
        </button>
      </div>

      {/* Cinematic Transcription Display */}
      <div className="w-full bg-stone-900 p-10 rounded-[4rem] shadow-2xl border border-white/5 space-y-6 relative overflow-hidden min-h-[300px] flex flex-col">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Quote size={120} className="text-white rotate-180" />
        </div>

        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-2 text-amber-400">
            <Volume2 size={20} />
            <span className="text-[10px] font-black uppercase tracking-widest">Canal de Audio Bio-Verificado</span>
          </div>
          {isActive && (
            <div className="flex items-center gap-2 text-emerald-400 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-[10px] font-black uppercase tracking-widest">En Vivo</span>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto pr-4 no-scrollbar">
          {transcription.length === 0 && !isActive && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <p className="text-stone-500 italic text-xl font-light">"El silencio es el primer paso de la sabiduría medicinal."</p>
              <p className="text-stone-600 text-xs font-black uppercase tracking-widest">Pulsa para iniciar el diálogo</p>
            </div>
          )}
          {transcription.map((t, i) => (
            <div key={i} className={`p-4 rounded-2xl animate-in slide-in-from-left-4 duration-500 ${t.startsWith('Guardián') ? 'bg-emerald-900/50 text-emerald-100 border-l-4 border-emerald-400' : 'bg-white/5 text-stone-400 italic'}`}>
              <p className="text-lg font-medium leading-relaxed">{t}</p>
            </div>
          ))}
          {isActive && transcription.length === 0 && (
            <div className="flex items-center gap-3 text-emerald-400 font-black animate-pulse text-lg justify-center h-full">
              <Sparkles size={24} /> Escuchando la frecuencia vital...
            </div>
          )}
        </div>
      </div>

      <div className="bg-amber-100 p-8 rounded-[3rem] flex items-start gap-6 w-full border border-amber-200/50 shadow-xl">
        <div className="bg-white p-4 rounded-2xl text-amber-700 shadow-sm shrink-0">
          <MessageCircleHeart size={28} />
        </div>
        <div className="space-y-1">
          <h4 className="text-amber-950 font-black uppercase tracking-widest text-[10px]">Experiencia Inmersiva Premium</h4>
          <p className="text-amber-900 text-sm font-medium leading-relaxed">Se recomienda el uso de transductores (audífonos) para capturar las armonías sutiles de la voz del Guardián y maximizar la neuro-sanación.</p>
        </div>
      </div>
    </div>
  );
};

export default LiveSageView;
