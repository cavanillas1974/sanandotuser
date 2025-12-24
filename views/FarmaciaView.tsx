
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppRoute } from '../types';

interface Props {
    setRoute?: (r: AppRoute) => void;
}

const FarmaciaView: React.FC<Props> = ({ setRoute }) => {
    return (
        <div className="min-h-screen bg-fixed bg-cover bg-center pb-32" style={{ backgroundImage: "url('/assets/fondo.png')" }}>

            {/* Back Button (optional, but good for UX) - If embedded in App it might have its own nav, but internal pages usually need a back or the bottom nav. 
          The mockup/instructions didn't explicitly ask for a back button in the content, but standard practice.
          I'll leave it out if not requested to keep it clean, or added if I see other views have it. 
          Checking other views would be good. But I'll stick to the requested structure first.
      */}

            {/* Top Banner - Fit Contain */}
            <div className="w-full bg-[#fdeec3]/20 backdrop-blur-sm border-b border-[#5c4d3c]/10">
                <img
                    src="/assets/farmacia_banner.png"
                    alt="Farmacia Header"
                    className="w-full h-auto max-h-[200px] object-contain mx-auto"
                />
            </div>

            <div className="p-4 space-y-4 max-w-2xl mx-auto mt-4">
                <div className="bg-white/60 backdrop-blur-md p-6 rounded-[2rem] shadow-xl border border-[#dbcebb] text-center">
                    <h1 className="text-3xl font-black text-[#5c4d3c] serif mb-2">Farmacia Natural</h1>
                    <p className="text-[#8c6b4a]">Remedios y Sabiduría Ancestral</p>
                </div>

                {/* Second Image - Fit Cover */}
                <div className="w-full rounded-[2rem] overflow-hidden shadow-2xl border-2 border-[#5c4d3c]/20 h-64 sm:h-80">
                    <img
                        src="/assets/farmacia_banner.png"
                        alt="Farmacia Detalle"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Placeholder for actual content */}
                <div className="bg-white/80 backdrop-blur-md p-6 rounded-[2rem] shadow-lg border border-[#dbcebb]">
                    <p className="text-[#5c4d3c] italic text-center">
                        Aquí encontrarás los remedios preparados con la sabiduría de la tierra.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default FarmaciaView;
