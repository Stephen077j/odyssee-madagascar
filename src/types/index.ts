/** Modèles de données — miroir des futures réponses API. */

export interface Destination {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  /** coordonnées géographiques réelles (pour le globe 3D) */
  lat: number;
  lng: number;
  priceFromEur: number;
  durationDays: number;
  intro: string;
  highlights: string[];
  best: string;
  gradient: string;
  accent: string;
}

export interface Experience {
  id: string;
  title: string;
  category: string;
  description: string;
  gradient: string;
}
