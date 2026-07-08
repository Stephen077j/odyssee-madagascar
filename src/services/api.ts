/**
 * Couche d'accès aux données — mode "mock" (JSON local) ⇄ "live" (Axios).
 * Bascule : NEXT_PUBLIC_API_MODE=live + NEXT_PUBLIC_API_URL=...
 */
import axios from "axios";

import destinations from "@/data/destinations.json";
import experiences from "@/data/experiences.json";
import { ENDPOINTS } from "./endpoints";
import type { Destination, Experience } from "@/types";

const MODE = process.env.NEXT_PUBLIC_API_MODE ?? "mock";

export const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "/api",
  timeout: 15_000,
});

const simulate = <T>(payload: T, ms = 380): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(structuredClone(payload)), ms));

export interface QuotePayload {
  name: string;
  email: string;
  destinations: string[];
  travelers: number;
  month: string;
  message: string;
}

export const api = {
  async getDestinations(): Promise<Destination[]> {
    if (MODE === "mock") return simulate(destinations as Destination[]);
    return (await http.get<Destination[]>(ENDPOINTS.destinations)).data;
  },
  async getDestination(slug: string): Promise<Destination | undefined> {
    if (MODE === "mock") return simulate((destinations as Destination[]).find((d) => d.slug === slug));
    return (await http.get<Destination>(ENDPOINTS.destination(slug))).data;
  },
  async getExperiences(): Promise<Experience[]> {
    if (MODE === "mock") return simulate(experiences as Experience[]);
    return (await http.get<Experience[]>(ENDPOINTS.experiences)).data;
  },
  async sendQuote(payload: QuotePayload): Promise<{ success: boolean; reference: string }> {
    if (MODE === "mock") {
      return simulate({ success: true, reference: `ODY-${Math.floor(1000 + Math.random() * 9000)}` }, 800);
    }
    return (await http.post<{ success: boolean; reference: string }>(ENDPOINTS.quote, payload)).data;
  },
};
