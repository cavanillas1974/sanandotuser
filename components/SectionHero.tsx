import React, { ReactNode } from 'react';

interface SectionHeroProps {
    title: string;
    subtitle: string;
    imageSrc: string;
    icon?: ReactNode;
    titleClassName?: string;
}

const SectionHero: React.FC<SectionHeroProps> = ({ title, subtitle, imageSrc, icon, titleClassName }) => {
    return (
        <div className="space-y-6">
            {/* Clean Image - No Text Overlay */}
            <div className="relative h-[30vh] w-full rounded-[2.5rem] overflow-hidden shadow-xl border border-stone-200">
                <img
                    src={imageSrc}
                    alt={title}
                    className="w-full h-full object-cover"
                />
                {/* Subtle gradient just to add depth, but not obstructing */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            {/* Title Below */}
            <div className="px-4 animate-in slide-in-from-bottom-5 duration-700 delay-100">
                <div className="flex items-center gap-3 mb-2">
                    {icon && (
                        <div className="p-2.5 bg-white rounded-xl shadow-sm border border-stone-100 text-stone-600">
                            {icon}
                        </div>
                    )}
                    <p className="text-stone-500 font-bold uppercase tracking-widest text-xs">{subtitle}</p>
                </div>
                <h2 className={`text-4xl sm:text-5xl font-black serif tracking-tighter leading-none ${titleClassName || 'text-stone-900'}`}>
                    {title}
                </h2>
            </div>
        </div>
    );
};

export default SectionHero;
