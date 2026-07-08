"use client";

import { useMutation, useQuery } from "@tanstack/react-query";

import { api } from "@/services/api";

export const useDestinations = () =>
  useQuery({ queryKey: ["destinations"], queryFn: api.getDestinations });
export const useDestination = (slug: string) =>
  useQuery({ queryKey: ["destinations", slug], queryFn: () => api.getDestination(slug) });
export const useExperiences = () =>
  useQuery({ queryKey: ["experiences"], queryFn: api.getExperiences });
export const useQuoteSend = () => useMutation({ mutationFn: api.sendQuote });
