
export interface SpiceInfo {
    id: string;
    name: string;
    emoji: string;
    description: string;
    color: string;
    imageSrc: string;
    details: {
        benefits: string;
        pairsWith: string;
        synergy: string;
    };
}

export const SPICES_DATA: SpiceInfo[] = [
    {
        id: '1',
        name: 'Canela',
        emoji: '🍂',
        description: 'Control de glucosa y antioxidante.',
        color: 'border-orange-300 bg-orange-200 text-orange-950',
        imageSrc: '/images/spices/cinnamon.png',
        details: {
            benefits: 'Mejora la sensibilidad a la insulina, reduce los niveles de azúcar en sangre y posee potentes propiedades antiinflamatorias y antioxidantes.',
            pairsWith: 'Café, Manzana, Cúrcuma',
            synergy: 'Con café, potencia la quema de grasa. Con cúrcuma, amplifica el efecto antiinflamatorio.'
        }
    },
    {
        id: '2',
        name: 'Cúrcuma',
        emoji: '🫚',
        description: 'Potente antiinflamatorio sistémico.',
        color: 'border-amber-300 bg-amber-200 text-amber-950',
        imageSrc: '/images/spices/turmeric.png',
        details: {
            benefits: 'Su compuesto activo, la curcumina, combate la inflamación crónica a nivel molecular, potente antioxidante y mejora la función cerebral.',
            pairsWith: 'Pimienta Negra, Aceite de Coco',
            synergy: 'La piperina (pimienta) aumenta la absorción de la curcumina un 2000%. La grasa (coco) facilita su transporte.'
        }
    },
    {
        id: '3',
        name: 'Clavo de Olor',
        emoji: '🌾',
        description: 'Antiséptico y analgésico dental.',
        color: 'border-stone-300 bg-stone-200 text-stone-950',
        imageSrc: '/images/spices/clove.png',
        details: {
            benefits: 'Contiene eugenol, un anestésico natural. Tiene la mayor concentración de antioxidantes de todas las especias. Antimicrobiano potente.',
            pairsWith: 'Nuez Moscada, Canela',
            synergy: 'Potencia el efecto antimicrobiano y digestivo en infusiones combinadas.'
        }
    },
    {
        id: '4',
        name: 'Pimienta Negra',
        emoji: '⚫',
        description: 'Potenciador de biodisponibilidad.',
        color: 'border-stone-400 bg-stone-300 text-stone-950',
        imageSrc: '/images/spices/black_pepper.png',
        details: {
            benefits: 'Mejora la digestión y la absorción de nutrientes. La piperina bloquea enzimas que degradan compuestos medicinales.',
            pairsWith: 'Cúrcuma, Resveratrol, Té Verde',
            synergy: 'La llave maestra que multiplica la potencia y absorción de casi cualquier otro suplemento botánico.'
        }
    },
    {
        id: '5',
        name: 'Cardamomo',
        emoji: '🍃',
        description: 'Digestivo y refrescante aliento.',
        color: 'border-emerald-300 bg-emerald-200 text-emerald-950',
        imageSrc: '/images/spices/cardamom.png',
        details: {
            benefits: 'Alivia problemas digestivos, combate el mal aliento, reduce la presión arterial y tiene propiedades diuréticas.',
            pairsWith: 'Jengibre, Café',
            synergy: 'Neutraliza la acidez del café y potencia el efecto termogénico junto con el jengibre.'
        }
    },
    {
        id: '6',
        name: 'Comino',
        emoji: '🍂',
        description: 'Mejora la digestión y absorción.',
        color: 'border-yellow-300 bg-yellow-200 text-yellow-950',
        imageSrc: '/images/spices/cumin.png',
        details: {
            benefits: 'Estimula la producción de enzimas pancreáticas, mejora el perfil lipídico y ayuda en la pérdida de peso.',
            pairsWith: 'Cilantro, Hinojo',
            synergy: 'La "trinidad digestiva" ayurvédica (CCF Tea) para desinflamar y limpiar el sistema linfático.'
        }
    },
    {
        id: '7',
        name: 'Azafrán',
        emoji: '🌸',
        description: 'El oro rojo para el estado de ánimo.',
        color: 'border-rose-300 bg-rose-200 text-rose-950',
        imageSrc: '/images/spices/saffron.png',
        details: {
            benefits: 'Antidepresivo natural, mejora la memoria, protege la retina y reduce el apetito emocional.',
            pairsWith: 'Leche (o vegetal), Cardamomo',
            synergy: 'La grasa ayuda a extraer sus compuestos volátiles calmantes para un sueño reparador.'
        }
    },
    {
        id: '8',
        name: 'Anís Estrellado',
        emoji: '⭐',
        description: 'Expectorante y antiviral natural.',
        color: 'border-amber-300 bg-amber-200 text-amber-950',
        imageSrc: '/images/spices/star_anise.png',
        details: {
            benefits: 'Fuente principal de ácido shikímico (antiviral). Excelente para la tos, gripe y salud digestiva.',
            pairsWith: 'Canela, Jengibre',
            synergy: 'Crea un potente jarabe antiviral natural para reforzar el sistema inmune respiratorio.'
        }
    },
    {
        id: '9',
        name: 'Jengibre',
        emoji: '🫚',
        description: 'Náuseas, mareo y termogénesis.',
        color: 'border-orange-300 bg-orange-200 text-orange-950',
        imageSrc: '/images/spices/ginger.png',
        details: {
            benefits: 'El gingerol reduce náuseas, dolor muscular y reduce el azúcar en sangre. Acelera el metabolismo.',
            pairsWith: 'Limón, Miel, Cúrcuma',
            synergy: 'Con limón y miel crea un antibiótico natural instantáneo para la garganta y digestión.'
        }
    },
    {
        id: '10',
        name: 'Nuez Moscada',
        emoji: '🥜',
        description: 'Sedante suave y salud cerebral.',
        color: 'border-stone-300 bg-stone-200 text-stone-950',
        imageSrc: '/images/spices/nutmeg.png',
        details: {
            benefits: 'Contiene miristicina, que protege el cerebro. En dosis pequeñas ayuda a conciliar el sueño y calmar la ansiedad.',
            pairsWith: 'Leche caliente, Canela',
            synergy: 'El vehículo graso transporta sus compuestos calmantes al cerebro para un efecto relajante nocturno.'
        }
    },
    {
        id: '11',
        name: 'Romero',
        emoji: '🌿',
        description: 'Memoria y circulación cerebral.',
        color: 'border-emerald-300 bg-emerald-200 text-emerald-950',
        imageSrc: '/images/spices/rosemary.png',
        details: {
            benefits: 'Aumenta el flujo sanguíneo al cerebro, mejora la concentración y memoria. Ácido carnósico neuroprotector.',
            pairsWith: 'Aceite de Oliva, Salvia',
            synergy: 'Previene la oxidación de las grasas saludables al cocinar y potencia la agudeza mental junto con la salvia.'
        }
    },
    {
        id: '12',
        name: 'Tomillo',
        emoji: '🌿',
        description: 'Antiséptico respiratorio potente.',
        color: 'border-indigo-300 bg-indigo-200 text-indigo-950',
        imageSrc: '/images/spices/thyme.png',
        details: {
            benefits: 'El timol es un potente antimicrobiano y fungicida. Excelente para infecciones respiratorias y tos.',
            pairsWith: 'Miel, Orégano',
            synergy: 'Sinergia antibacteriana potente para combatir infecciones de garganta y pecho.'
        }
    },
    {
        id: '13',
        name: 'Orégano',
        emoji: '🍃',
        description: 'Antibiótico natural del huerto.',
        color: 'border-emerald-400 bg-emerald-300 text-emerald-950',
        imageSrc: '/images/spices/oregano.png',
        details: {
            benefits: 'El carvacrol rompe las membranas celulares de las bacterias nocivas. Potente antioxidante y antiparasitario.',
            pairsWith: 'Aceite de Oliva, Ajo',
            synergy: 'Potencia el efecto cardiovascular del aceite y crea una barrera inmune total con el ajo.'
        }
    },
    {
        id: '14',
        name: 'Pimentón',
        emoji: '🌶️',
        description: 'Vaso-dilatador y vitamina A.',
        color: 'border-red-300 bg-red-200 text-red-950',
        imageSrc: '/images/spices/paprika.png',
        details: {
            benefits: 'Rico en vitamina A y E. La capsaicina suave mejora la circulación y reduce la presión arterial.',
            pairsWith: 'Romero, Ajo',
            synergy: 'Protege las carnes de formar compuestos nocivos al cocinarlas a alta temperatura.'
        }
    },
    {
        id: '15',
        name: 'Vainilla',
        emoji: '🍦',
        description: 'Relajante del sistema nervioso.',
        color: 'border-amber-200 bg-stone-200 text-stone-950',
        imageSrc: '/images/spices/vanilla.png',
        details: {
            benefits: 'La vanilina tiene efectos calmantes probados en el sistema nervioso. Potente antioxidante y reduce la inflamación.',
            pairsWith: 'Cacao, Canela',
            synergy: 'Suaviza el amargor del cacao puro sin azúcar, permitiendo disfrutar sus beneficios cardiovasculares.'
        }
    },
    {
        id: '16',
        name: 'Chile',
        emoji: '🌶️',
        description: 'Capsaicina para el metabolismo.',
        color: 'border-red-400 bg-red-300 text-red-950',
        imageSrc: '/images/spices/chili.png',
        details: {
            benefits: 'La capsaicina induce termogénesis (quema de grasa), libera endorfinas y reduce el dolor neuropático.',
            pairsWith: 'Cacao, Limón',
            synergy: 'Aumenta la absorción de vitamina C del limón y activa el metabolismo junto con el cacao.'
        }
    },
    {
        id: '17',
        name: 'Mostaza',
        emoji: '🟡',
        description: 'Desintoxicante y digestivo.',
        color: 'border-yellow-400 bg-yellow-300 text-yellow-950',
        imageSrc: '/images/spices/mustard.png',
        details: {
            benefits: 'Rica en selenio y magnesio. Estimula el metabolismo y ayuda a descongestionar el pecho.',
            pairsWith: 'Cúrcuma, Vinagre',
            synergy: 'El ácido del vinagre y la mostaza ayudan a estabilizar los picos de insulina en las comidas.'
        }
    },
    {
        id: '18',
        name: 'Fenogreco',
        emoji: '🧄',
        description: 'Equilibrio hormonal femenino.',
        color: 'border-amber-400 bg-amber-300 text-amber-950',
        imageSrc: '/images/spices/fenugreek.png',
        details: {
            benefits: 'Ayuda a regular el azúcar en sangre, aumenta la líbido y equilibra hormonas. Reduce cólicos menstruales.',
            pairsWith: 'Hinojo, Comino',
            synergy: 'Potente combinación para salud digestiva y hormonal femenina.'
        }
    },
    {
        id: '19',
        name: 'Hinojo',
        emoji: '🥬',
        description: 'Alivio de gases y cólicos.',
        color: 'border-green-300 bg-green-200 text-green-950',
        imageSrc: '/images/spices/fennel.png',
        details: {
            benefits: 'Relaja los músculos del intestino, alivia la hinchazón y gases. Diurético suave.',
            pairsWith: 'Menta, Comino',
            synergy: 'El remedio definitivo para la digestión pesada y el vientre inflamado.'
        }
    },
    {
        id: '20',
        name: 'Semillas Cilantro',
        emoji: '⚪',
        description: 'Eliminación de metales pesados.',
        color: 'border-stone-400 bg-stone-300 text-stone-950',
        imageSrc: '/images/spices/coriander.png',
        details: {
            benefits: 'Ayuda a quelar (eliminar) metales pesados como mercurio y plomo del cuerpo. Reduce el colesterol.',
            pairsWith: 'Comino, Cúrcuma',
            synergy: 'Equilibra el "fuego" digestivo sin irritar el estómago, ideal para detoxificación.'
        }
    },
    {
        id: '21',
        name: 'Eneldo',
        emoji: '🍃',
        description: 'Salud hepática y biliar.',
        color: 'border-emerald-400 bg-emerald-300 text-emerald-950',
        imageSrc: '/images/spices/dill.png',
        details: {
            benefits: 'Protege el revestimiento del estómago, mejora la función del hígado y vesícula. Antimicrobiano.',
            pairsWith: 'Limón, Yogur',
            synergy: 'Ayuda a digerir las grasas de los lácteos y potencia la absorción de minerales.'
        }
    },
    {
        id: '22',
        name: 'Laurel',
        emoji: '🍃',
        description: 'Digestión lenta y mucosidad.',
        color: 'border-emerald-200 bg-white text-emerald-900',
        imageSrc: '/images/spices/bay_leaf.png',
        details: {
            benefits: 'Ayuda a descomponer proteínas complejas (legumbres/carne), reduce gases y alivia la congestión.',
            pairsWith: 'Lentejas, Carnes',
            synergy: 'La enzima digestiva natural de la olla; hace cualquier guiso pesado más digerible.'
        }
    },
    {
        id: '23',
        name: 'Salvia',
        emoji: '🌿',
        description: 'Sabiduría y salud hormonal.',
        color: 'border-stone-300 bg-stone-100 text-stone-950',
        imageSrc: '/images/spices/sage.png',
        details: {
            benefits: 'Mejora la función cognitiva (memoria) y reduce los sofocos de la menopausia.',
            pairsWith: 'Romero, Calabaza',
            synergy: 'Dupla neuroprotectora potente para mantener la mente joven y ágil.'
        }
    },
    {
        id: '24',
        name: 'Sumac',
        emoji: '🔴',
        description: 'Antioxidante ácido y potente.',
        color: 'border-rose-400 bg-rose-300 text-rose-950',
        imageSrc: '/images/spices/sumac.png',
        details: {
            benefits: 'Uno de los valores ORAC (antioxidante) más altos. Reduce el azúcar en sangre y dolor muscular.',
            pairsWith: 'Cebolla, Tomate',
            synergy: 'Reemplaza la acidez del limón añadiendo antioxidantes masivos a ensaladas y mezze.'
        }
    }
];
