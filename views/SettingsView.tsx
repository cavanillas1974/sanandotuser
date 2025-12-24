
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { 
  User, ShieldCheck, Pill, LogOut, ChevronRight, 
  X, Check, Plus, Trash2, Save, UserCircle 
} from 'lucide-react';

interface Props {
  user: UserProfile;
  setUser: (u: UserProfile) => void;
}

type EditPanel = 'none' | 'info' | 'meds' | 'premium';

const SettingsView: React.FC<Props> = ({ user, setUser }) => {
  const [activePanel, setActivePanel] = useState<EditPanel>('none');
  
  // States para edición temporal
  const [tempName, setTempName] = useState(user.name);
  const [tempAge, setTempAge] = useState(user.age);
  const [newMed, setNewMed] = useState('');

  const handleSaveInfo = () => {
    setUser({ ...user, name: tempName, age: tempAge });
    setActivePanel('none');
  };

  const addMedication = () => {
    if (newMed.trim()) {
      setUser({ ...user, medications: [...user.medications, newMed.trim()] });
      setNewMed('');
    }
  };

  const removeMedication = (index: number) => {
    const updated = [...user.medications];
    updated.splice(index, 1);
    setUser({ ...user, medications: updated });
  };

  const togglePremium = () => {
    setUser({ ...user, isPremium: !user.isPremium });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 px-6">
      <header className="pt-4">
        <h2 className="text-4xl font-black text-stone-900 tracking-tighter uppercase serif">Configuración</h2>
        <p className="text-stone-500 font-medium italic mt-1">Gestiona tu identidad y seguridad biológica.</p>
      </header>

      {/* Perfil Header */}
      <section className="bg-white rounded-[3rem] shadow-2xl border border-stone-100 overflow-hidden relative group">
        <div className="p-8 flex items-center gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-stone-900 to-stone-800 rounded-full flex items-center justify-center text-white shadow-xl border-4 border-white">
            {user.isPremium ? (
               <ShieldCheck size={40} className="text-amber-400" />
            ) : (
               <UserCircle size={48} className="text-stone-400" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-2xl text-stone-900 serif leading-none">{user.name}</h3>
              {user.isPremium && <span className="text-[8px] font-black bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full uppercase tracking-widest">Pro</span>}
            </div>
            <p className="text-stone-500 text-sm font-bold uppercase tracking-widest mt-1">{user.age} años • Guardián Vital</p>
          </div>
        </div>

        <div className="divide-y divide-stone-50 border-t border-stone-50">
          <SettingsItem 
            icon={<User size={20}/>} 
            title="Información Personal" 
            subtitle="Nombre, edad y biotipo" 
            onClick={() => setActivePanel('info')}
          />
          <SettingsItem 
            icon={<ShieldCheck size={20} className={user.isPremium ? "text-amber-500" : "text-stone-400"}/>} 
            title="Suscripción Premium" 
            subtitle={user.isPremium ? "Membresía Guardián Pro Activa" : "Desbloquear sabiduría avanzada"} 
            onClick={() => setActivePanel('premium')}
            highlight={!user.isPremium}
          />
          <SettingsItem 
            icon={<Pill size={20} className="text-terracotta"/>} 
            title="Medicamentos Actuales" 
            subtitle={`${user.medications.length} sustancias en registro`} 
            onClick={() => setActivePanel('meds')}
          />
        </div>
      </section>

      {/* Panel Informativo */}
      <div className="bg-stone-900 p-10 rounded-[3.5rem] text-stone-50 space-y-4 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Pill size={120} />
        </div>
        <h4 className="font-black text-xl uppercase tracking-tighter">¿Por qué registrar tus medicinas?</h4>
        <p className="text-stone-400 text-sm leading-relaxed font-medium">
          El ajo, el jengibre y la cúrcuma en dosis terapéuticas tienen potentes efectos anticoagulantes. Si tomas fármacos como Warfarina o Aspirina, el Guardián ajustará tus dosis para evitar hemorragias. Tu seguridad es nuestro fundamento científico.
        </p>
      </div>

      <button 
        onClick={() => window.location.reload()}
        className="flex items-center justify-center gap-3 text-stone-400 hover:text-rose-600 font-black uppercase tracking-[0.3em] text-[10px] w-full py-8 transition-colors"
      >
        <LogOut size={16} /> Cerrar Sesión del Santuario
      </button>

      {/* MODALES DE EDICIÓN */}
      
      {/* Edición Info */}
      {activePanel === 'info' && (
        <div className="fixed inset-0 z-[100] bg-stone-900/60 backdrop-blur-xl flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[3.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 border-b-8 border-terracotta">
            <div className="p-10 space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-stone-900 uppercase tracking-tighter serif">Editar Perfil</h3>
                <button onClick={() => setActivePanel('none')} className="p-2 hover:bg-stone-50 rounded-full"><X size={24}/></button>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest px-2">Nombre</label>
                  <input 
                    type="text" 
                    value={tempName} 
                    onChange={e => setTempName(e.target.value)}
                    className="w-full bg-stone-50 border-none rounded-2xl p-5 text-lg font-bold text-stone-900 focus:ring-2 focus:ring-terracotta/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest px-2">Edad</label>
                  <input 
                    type="number" 
                    value={tempAge} 
                    onChange={e => setTempAge(parseInt(e.target.value) || 0)}
                    className="w-full bg-stone-50 border-none rounded-2xl p-5 text-lg font-bold text-stone-900 focus:ring-2 focus:ring-terracotta/20"
                  />
                </div>
              </div>
              <button 
                onClick={handleSaveInfo}
                className="w-full bg-terracotta text-white font-black py-6 rounded-2xl shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all uppercase tracking-widest text-xs"
              >
                <Save size={18} /> Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edición Medicamentos */}
      {activePanel === 'meds' && (
        <div className="fixed inset-0 z-[100] bg-stone-900/60 backdrop-blur-xl flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[3.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 flex flex-col max-h-[85vh] border-b-8 border-terracotta">
            <div className="p-10 pb-0 flex justify-between items-center shrink-0">
              <h3 className="text-2xl font-black text-stone-900 uppercase tracking-tighter serif">Tu Botiquín</h3>
              <button onClick={() => setActivePanel('none')} className="p-2 hover:bg-stone-50 rounded-full"><X size={24}/></button>
            </div>
            
            <div className="p-10 flex-1 overflow-y-auto space-y-6">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={newMed}
                  onChange={e => setNewMed(e.target.value)}
                  placeholder="Ej: Aspirina, Metformina..."
                  className="flex-1 bg-stone-50 border-none rounded-2xl p-5 font-bold focus:ring-2 focus:ring-terracotta/20"
                  onKeyPress={(e) => e.key === 'Enter' && addMedication()}
                />
                <button 
                  onClick={addMedication}
                  className="bg-stone-900 text-white p-5 rounded-2xl hover:bg-stone-800 transition-all shadow-lg active:scale-90"
                >
                  <Plus size={24} />
                </button>
              </div>

              <div className="space-y-3">
                {user.medications.length === 0 ? (
                  <p className="text-center text-stone-400 italic py-10">No has registrado medicamentos.</p>
                ) : (
                  user.medications.map((m, i) => (
                    <div key={i} className="flex items-center justify-between bg-stone-50 p-5 rounded-2xl border border-stone-100 group">
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-2 bg-terracotta rounded-full"></div>
                        <span className="font-bold text-stone-800">{m}</span>
                      </div>
                      <button onClick={() => removeMedication(i)} className="text-stone-300 hover:text-rose-600 transition-colors p-1">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="p-10 pt-4 bg-stone-50 shrink-0">
               <button 
                onClick={() => setActivePanel('none')}
                className="w-full bg-stone-900 text-white font-black py-6 rounded-2xl shadow-xl active:scale-95 transition-all uppercase tracking-widest text-xs"
              >
                Hecho
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edición Premium */}
      {activePanel === 'premium' && (
        <div className="fixed inset-0 z-[100] bg-stone-900/60 backdrop-blur-xl flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[3.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 border-b-8 border-amber-500">
            <div className="p-10 space-y-8 text-center">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shadow-inner">
                  <ShieldCheck size={48} />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-stone-900 uppercase tracking-tighter serif">Nivel de Acceso</h3>
                <p className="text-stone-500 font-medium leading-relaxed italic">
                  {user.isPremium 
                    ? "Eres un Guardián Pro. Tienes acceso ilimitado al Oráculo de Voz y Visiones Fitoquímicas." 
                    : "El conocimiento profundo requiere compromiso. Mejora tu estatus para desbloquear todos los protocolos."}
                </p>
              </div>
              
              <button 
                onClick={togglePremium}
                className={`w-full font-black py-7 rounded-2xl shadow-2xl transition-all active:scale-95 uppercase tracking-widest text-xs ${user.isPremium ? 'bg-stone-100 text-stone-600' : 'bg-amber-500 text-white shadow-amber-500/20'}`}
              >
                {user.isPremium ? "Degradar a Miembro Básico" : "Activar Guardián Pro (Gratis Demo)"}
              </button>
              
              <button onClick={() => setActivePanel('none')} className="text-stone-300 text-[10px] font-black uppercase tracking-widest hover:text-stone-600 transition-colors">Volver</button>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center text-[9px] text-stone-400 uppercase tracking-[0.4em] pb-12">
        Sincronizado con Farmacopeas Globales • v1.2.0
      </footer>
    </div>
  );
};

const SettingsItem: React.FC<{ icon: React.ReactNode; title: string; subtitle: string; onClick: () => void; highlight?: boolean }> = ({ icon, title, subtitle, onClick, highlight }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between p-8 hover:bg-stone-50 transition-all text-left group"
  >
    <div className="flex items-center gap-6">
      <div className={`transition-transform group-hover:scale-110 duration-300 ${highlight ? 'text-amber-500' : 'text-stone-400'}`}>
        {icon}
      </div>
      <div>
        <h4 className={`font-black text-sm uppercase tracking-widest ${highlight ? 'text-amber-600' : 'text-stone-900'}`}>{title}</h4>
        <p className="text-xs text-stone-400 mt-1 font-medium italic">{subtitle}</p>
      </div>
    </div>
    <ChevronRight size={20} className="text-stone-200 group-hover:translate-x-1 group-hover:text-terracotta transition-all" />
  </button>
);

export default SettingsView;
