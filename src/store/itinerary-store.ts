"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ItineraryState {
  slugs: string[];
  toggle: (slug: string) => void;
  has: (slug: string) => boolean;
  clear: () => void;
}

/** Le « carnet de voyage » — destinations retenues pour le devis, persistées. */
export const useItinerary = create<ItineraryState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) =>
        set((s) => ({
          slugs: s.slugs.includes(slug) ? s.slugs.filter((x) => x !== slug) : [...s.slugs, slug],
        })),
      has: (slug) => get().slugs.includes(slug),
      clear: () => set({ slugs: [] }),
    }),
    { name: "odyssee-itinerary" },
  ),
);
