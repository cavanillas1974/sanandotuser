
export interface Recipe {
  id: string;
  diagnosis: string;
  ingredients: string[];
  preparation: string[];
  science: string;
  warning: string;
  imageUrl?: string;
}

export interface UserProfile {
  name: string;
  age: number;
  medications: string[];
  isPremium: boolean;
}

export enum AppRoute {
  HOME = 'home',
  REMEDIES = 'remedies',
  VISION = 'vision',
  LIVE_SAGE = 'live-sage',
  LONGEVITY = 'longevity',
  TOXINS = 'toxins',
  SPICES = 'spices',
  SETTINGS = 'settings',
  NUTRITION = 'nutrition',
  SUPPLEMENTS = 'supplements',
  CONSULT_DOCTOR = 'consult-doctor',
  FARMACIA = 'farmacia'
}
