"use client";

import { useDestinations } from "@/hooks/use-api";
import { DestinationCard } from "@/components/shared/destination-card";
import { RevealLines } from "@/components/shared/reveal";

export default function DestinationsPage() {
  const { data, isLoading } = useDestinations();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-10">
      <p className="text-xs uppercase tracking-[0.3em] text-couchant">Les destinations</p>
      <RevealLines
        as="h1"
        lines={["Six visages", <span key="l" className="italic text-couchant">de la Grande Île.</span>]}
        className="mt-4 font-display text-6xl leading-[0.95] text-sable md:text-8xl"
      />
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-sable/55">
        Du nord parfumé au sud minéral, chaque destination est une porte vers un Madagascar
        différent. Composez la vôtre.
      </p>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-4/5 animate-pulse bg-sable/5" />
            ))
          : (data ?? []).map((d) => <DestinationCard key={d.slug} destination={d} />)}
      </div>
    </div>
  );
}
