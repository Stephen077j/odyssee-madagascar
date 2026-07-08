"use client";

import { useExperiences } from "@/hooks/use-api";
import { Reveal, RevealLines } from "@/components/shared/reveal";

export default function ExperiencesPage() {
  const { data, isLoading } = useExperiences();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-10">
      <p className="text-xs uppercase tracking-[0.3em] text-couchant">Les expériences</p>
      <RevealLines
        as="h1"
        lines={["Des instants", <span key="l" className="italic text-couchant">que l&apos;on n&apos;oublie pas.</span>]}
        className="mt-4 font-display text-6xl leading-[0.95] text-sable md:text-8xl"
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <div key={i} className="aspect-video animate-pulse bg-sable/5" />)
          : (data ?? []).map((exp, i) => (
              <Reveal key={exp.id} delay={(i % 2) * 0.08}>
                <div className="group relative aspect-video overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" style={{ background: exp.gradient }} aria-hidden />
                  <div className="absolute inset-0 bg-gradient-to-t from-nuit/85 via-nuit/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-couchant">{exp.category}</p>
                    <h2 className="mt-2 font-display text-3xl text-sable md:text-4xl">{exp.title}</h2>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-sable/70">{exp.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
      </div>
    </div>
  );
}
