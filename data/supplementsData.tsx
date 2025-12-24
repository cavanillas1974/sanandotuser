import React from 'react';
import {
    Activity, Brain, Zap, Sparkles, Droplets, ShieldCheck, Flame, Heart, ShieldAlert
} from 'lucide-react';

export interface Supplement {
    id: string;
    name: string;
    category: string;
    description: string;
    specs: string[];
    science: string;
    imageUrl: string;
    icon: React.ReactNode;
    colorClass: string;
}

export const SUPPLEMENTS_DATA: Supplement[] = [
    {
        id: '1',
        name: 'Citrato de Magnesio',
        category: 'Bio-disponibilidad',
        description: 'El mineral maestro para la relajación muscular y el sistema nervioso.',
        specs: ['100% Alta Absorción', 'Vegano', 'Sin Rellenos'],
        science: 'Cofactor en más de 300 reacciones enzimáticas esenciales.',
        imageUrl: '/images/supplements/magnesium_citrate.png',
        icon: <Activity size={ 24} />,
    colorClass: 'text-blue-600'
  },
{
    id: '2',
        name: 'Omega-3 de Algas',
            category: 'Neuro-protección',
                description: 'DHA y EPA de origen vegetal para la salud cerebral y ocular.',
                    specs: ['Origen Sostenible', 'Sin Mercurio', 'Puro'],
                        science: 'Crucial para la fluidez de las membranas neuronales.',
                            imageUrl: '/images/supplements/algae_omega3.png',
                                icon: <Brain size={ 24 } />,
    colorClass: 'text-sky-600'
},
{
    id: '3',
        name: 'Ashwagandha KSM-66',
            category: 'Adaptógeno',
                description: 'Raíz sagrada para modular el cortisol y el estrés crónico.',
                    specs: ['Extracto Estandarizado', 'Orgánico', 'Certificado'],
                        science: 'Modula el eje HPA para una respuesta equilibrada al estrés.',
                            imageUrl: '/images/supplements/ashwagandha_roots.png',
                                icon: <Zap size={ 24 } />,
    colorClass: 'text-amber-600'
},
{
    id: '4',
        name: 'Melena de León',
            category: 'Nootrópico',
                description: 'Hongo medicinal que estimula el Factor de Crecimiento Nervioso.',
                    specs: ['Cuerpo Fructífero', 'No GMO', 'Sin Gluten'],
                        science: 'Contiene erinacinas que atraviesan la barrera hematoencefálica.',
                            imageUrl: '/images/supplements/lions_mane_mushroom.png',
                                icon: <Sparkles size={ 24 } />,
    colorClass: 'text-stone-600'
},
{
    id: '5',
        name: 'Espirulina Azul',
            category: 'Superfood',
                description: 'La cianobacteria más densa en nutrientes de la tierra.',
                    specs: ['Ficocianina Pura', 'Raw', 'Ancestral'],
                        science: 'Potente antioxidante que protege las células de la oxidación.',
                            imageUrl: '/images/supplements/blue_spirulina.png',
                                icon: <Droplets size={ 24 } />,
    colorClass: 'text-indigo-600'
},
{
    id: '6',
        name: 'Vitamina D3 + K2',
            category: 'Inmunidad',
                description: 'Sinergia perfecta para el sistema inmune y salud ósea.',
                    specs: ['Origen Líquen', 'Base Aceite Coco', 'Lipo-disponible'],
                        science: 'La K2 dirige el calcio a los huesos y lejos de las arterias.',
                            imageUrl: '/images/supplements/vitamin_d3_k2.png',
                                icon: <ShieldCheck size={ 24 } />,
    colorClass: 'text-amber-500'
},
{
    id: '7',
        name: 'Cúrcuma Liposomal',
            category: 'Anti-inflamatorio',
                description: 'Curcumina encapsulada en fosfolípidos para absorción máxima.',
                    specs: ['95% Curcuminoides', 'Sin Pimienta Requerida', 'Fuerte'],
                        science: 'Reduce los marcadores inflamatorios como la Proteína C Reactiva.',
                            imageUrl: '/images/supplements/liposomal_curcuma.png',
                                icon: <Flame size={ 24 } />,
    colorClass: 'text-carrot'
},
{
    id: '8',
        name: 'Colágeno Marino',
            category: 'Estructura',
                description: 'Péptidos de bajo peso molecular para piel, uñas y articulaciones.',
                    specs: ['Tipo I y III', 'Wild Caught', 'Hidrolizado'],
                        science: 'Estimula la producción endógena de colágeno.',
                            imageUrl: '/images/supplements/marine_collagen.png',
                                icon: <Heart size={ 24 } />,
    colorClass: 'text-rose-500'
},
{
    id: '9',
        name: 'Probióticos 50B',
            category: 'Microbiota',
                description: 'Cepas específicas para el eje intestino-cerebro.',
                    specs: ['Cápsula Ácido-resistente', 'Sin Lácteos', 'Activo'],
                        science: 'Mejora la barrera intestinal y la síntesis de serotonina.',
                            imageUrl: '/images/supplements/probiotics_capsule.png',
                                icon: <ShieldAlert size={ 24 } />,
    colorClass: 'text-emerald-600'
},
{
    id: '10',
        name: 'Resveratrol',
            category: 'Longevidad',
                description: 'Polifenol que activa los genes de supervivencia celular.',
                    specs: ['Trans-resveratrol', 'Puro al 99%', 'Premium'],
                        science: 'Activador directo de las sirtuinas (genes de longevidad).',
                            imageUrl: '/images/supplements/trans_resveratrol.png',
                                icon: <Activity size={ 24 } />,
    colorClass: 'text-purple-600'
}
];
