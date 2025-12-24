
import { GoogleGenAI, Type, GenerateContentResponse, Modality } from "@google/genai";
import { SYSTEM_INSTRUCTION, IMAGE_PROMPT_PREFIX } from "../constants";

const getAI = () => new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

const CLEAN_SPANISH_INSTRUCTION = "IMPORTANTE: Redacta con gramática española impecable. Elimina cualquier carácter especial como asteriscos, almohadillas o símbolos de formato markdown en el cuerpo del texto. El resultado debe ser texto limpio, elegante y profesional.";

export const generateAppLogo = async () => {
  const ai = getAI();
  const prompt = "Elegant minimalist brand logo for 'Curando tu Ser', centered, high-resolution, professional pharmaceutical branding meets ancient herbalism, a stylized organic leaf and a human silhouette combined into a single symbol, soft studio lighting, white background, square composition, color palette: sage green and terracotta, premium look.";

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  return '';
};

export const generateSeedsGarlicBanner = async () => {
  const ai = getAI();
  const prompt = "High-resolution wide banner of a rustic wooden table with an artistic arrangement of various organic seeds (chia, flax, pumpkin) and fresh garlic bulbs, soft natural morning light, cinematic depth of field, warm earth tones, premium health and wellness aesthetic.";

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  return '';
};

export const generateMixedSpicesImage = async (spiceName: string = "mixed colorful spices") => {
  const ai = getAI();
  const prompt = `Macro photography of a professional artistic mix of colorful medicinal spices like turmeric powder, cinnamon sticks, black peppercorns, and star anise arranged beautifully, professional studio lighting, vibrant colors, clean white background.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  return '';
};

export const generateToxinsWarningImage = async () => {
  const ai = getAI();
  const prompt = "Dark artistic conceptual photography representing biological toxins: a shadowy skull shape emerging from dark industrial smoke and neon red warning signs, cinematic lighting, high resolution, professional digital art, dramatic and eye-catching.";

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  return '';
};

export const getNaturalRemedy = async (symptom: string, medications: string[] = []) => {
  const ai = getAI();
  const prompt = `Analiza el síntoma "${symptom}". Medicamentos actuales: ${medications.join(', ') || 'ninguno'}.
  
  Genera un objeto JSON válido (sin markdown, solo el objeto) con la siguiente estructura exacta:
  {
    "malady_name": "Nombre científico y común del padecimiento",
    "root_cause": "Explicación breve (max 30 palabras) de la causa raíz emocional o física.",
    "cure_description": "Filosofía breve de cómo se abordará la cura natural.",
    "recipe_title": "Nombre creativo y sanador para el remedio",
    "ingredients": ["ingrediente 1 con cantidad", "ingrediente 2 con cantidad"],
    "preparation_steps": ["Paso 1...", "Paso 2..."],
    "frequency": "Cómo y cuándo tomarlo",
    "excluded_foods": "Alimentos a evitar mientras se tiene el síntoma"
  }
  Responde SOLO con el JSON raw.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      temperature: 0.3,
    },
  });

  const text = response.text as string;
  try {
    const cleaned = text.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("Failed to parse JSON", text);
    throw new Error("Invalid JSON response from AI");
  }
};

export const getPersonalizedMealPlan = async (profile: { name: string, age: string, height: string, weight: string, allergies: string, goal: string, duration: string }) => {
  const ai = getAI();
  const prompt = `Diseña un Protocolo Nutricional ${profile.duration} para ${profile.name}. Edad: ${profile.age}, Peso: ${profile.weight}, Alergias: ${profile.allergies}, Objetivo: ${profile.goal}. Utiliza fuentes de nutrición clínica fidedignas. ${CLEAN_SPANISH_INSTRUCTION}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "Eres un Nutricionista Clínico experto. Redacta en español perfecto, sin símbolos extraños y con base científica sólida.",
      temperature: 0.5,
    },
  });

  return response.text;
};

export const getMealPlan = async (symptom: string) => {
  const ai = getAI();
  const prompt = `Diseña un Protocolo Nutricional de un día para el síntoma: "${symptom}". ${CLEAN_SPANISH_INSTRUCTION}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "Eres un Nutricionista Clínico experto.",
      temperature: 0.5,
    },
  });

  return response.text;
};

export const getSpiceInfo = async (spiceName: string) => {
  const ai = getAI();
  const prompt = `Proporciona información fitoquímica y medicinal sobre: "${spiceName}". ${CLEAN_SPANISH_INSTRUCTION}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.5,
    },
  });

  return response.text;
};

export const generateSpiceImage = async (spiceName: string) => {
  const ai = getAI();
  const prompt = `Macro photography of ${spiceName} seeds and leaves, professional lighting, realistic style.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: { parts: [{ text: prompt }] },
    config: { imageConfig: { aspectRatio: "16:9", imageSize: "1K" } }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  return '';
};

export const generateIngredientImage = async (ingredientsText: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: { parts: [{ text: IMAGE_PROMPT_PREFIX + ingredientsText }] },
    config: { imageConfig: { aspectRatio: "1:1", imageSize: "1K" } }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  return '';
};

export const identifyPlant = async (base64Image: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: "Identifica esta planta y describe sus beneficios en español impecable. Sin símbolos." }
      ]
    }
  });
  return response.text;
};

export const getToxinDamage = async (toxin: string) => {
  const ai = getAI();
  const prompt = `Explica científicamente el daño de ${toxin} en la longevidad. Sin caracteres de formato.`;
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: { systemInstruction: "Eres un experto en longevidad clínica.", temperature: 0.5 }
  });
  return response.text;
};

export const getLongevityAdvice = async (age: number) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Consejo de longevidad para una persona de ${age} años. Texto limpio en español.`,
    config: { systemInstruction: SYSTEM_INSTRUCTION }
  });
  return response.text;
};

export const getMedicalAdvice = async (query: string) => {
  const ai = getAI();
  const prompt = `Analiza la siguiente consulta médica: "${query}".
  
  Tu objetivo es actuar como un Asistente Médico Científico de alto nivel.
  1. Busca y valida información en las fuentes científicas más destacadas de Estados Unidos (e.g., Mayo Clinic, Johns Hopkins, CDC), China (e.g., TCM research, Chinese Medical Journal) y Europa (e.g., The Lancet, European Medicines Agency).
  2. Proporciona una respuesta basada ERICTAMENTE en evidencia científica de estas fuentes.
  3. Si hay diferencias entre enfoques (ej. occidental vs oriental), menciónalas brevemente.
  4. Redacta en español profesional, empático y claro.
  5. Cita las fuentes generales en las que te basas (ej. "Según estudios recientes de la Clínica Mayo...").
  6. IMPORTANTE: Incluye siempre un descargo de responsabilidad al final indicando que esto es información y no sustituye una consulta real.
  
  ${CLEAN_SPANISH_INSTRUCTION}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "Eres un Asistente Médico Senior con acceso a bases de datos científicas globales.",
      temperature: 0.2, // Low temperature for factual accuracy
    },
  });

  return response.text;
};
