"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Check, Clock, MapPin, Plus } from "lucide-react";

import { useDestination, useDestinations } from "@/hooks/use-api";
import { useItinerary } from "@/store/itinerary-store";
import { Reveal } from "@/components/shared/reveal";
import { cn, formatEur } from "@/lib/utils";

export default function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { data: dest, isLoading } = useDestination(slug);
  const { data: all } = useDestinations();
  const itinerary = useItinerary();

  if (isLoading) {
    return <div className="mx-auto max-w-7xl px-6 pt-36"><div className="h-svh animate-pulse bg-sable/5" /></div>;
  }
  if (!dest) {
    return (
      <div className="mx-auto max-w-3xl px-6 pb-40 pt-48 text-center">
        <h1 className="font-display text-4xl text-sable">Destination introuvable</h1>
        <Link href="/destinations" className="mt-6 inline-block text-couchant hover:underline">← Retour aux destinations</Link>
      </div>
    );
  }

  const inItinerary = itinerary.has(dest.slug);
  const others = (all ?? []).filter((d) => d.slug !== dest.slug).slice(0, 3);

  return (
    <article>
      {/* Hero plein écran */}
      <section className="relative flex min-h-svh items-end overflow-hidden">
        <div className="absolute inset-0" style={{ background: dest.gradient }} aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-nuit via-nuit/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 md:px-10">
          <Link href="/destinations" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-sable/70 hover:text-couchant">
            <ArrowLeft className="size-3.5" /> Les destinations
          </Link>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-xs uppercase tracking-[0.3em] text-couchant">
            {dest.region}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-3 font-display text-7xl leading-[0.9] text-sable md:text-9xl">
            {dest.name}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-3 font-display text-2xl italic text-couchant md:text-3xl">
            {dest.tagline}
          </motion.p>
        </div>
      </section>

      {/* Corps */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:px-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <Reveal>
            <p className="font-display text-2xl leading-relaxed text-sable/85 md:text-3xl">{dest.intro}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-14 text-xs uppercase tracking-[0.3em] text-couchant">Temps forts</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {dest.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-sable/75">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-couchant/15 text-couchant">
                    <Check className="size-3.5" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Panneau */}
        <aside className="h-fit lg:sticky lg:top-28">
          <div className="border border-or/20 bg-nuit-profonde p-8">
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between border-b border-or/10 pb-3">
                <span className="flex items-center gap-2 text-sable/60"><Clock className="size-4 text-couchant" /> Durée</span>
                <strong className="text-sable">{dest.durationDays} jours</strong>
              </div>
              <div className="flex items-center justify-between border-b border-or/10 pb-3">
                <span className="flex items-center gap-2 text-sable/60"><Calendar className="size-4 text-couchant" /> Saison</span>
                <strong className="text-sable">{dest.best}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sable/60"><MapPin className="size-4 text-couchant" /> À partir de</span>
                <strong className="font-display text-xl text-or">{formatEur(dest.priceFromEur)}</strong>
              </div>
            </div>
            <button
              onClick={() => itinerary.toggle(dest.slug)}
              className={cn(
                "mt-7 flex w-full items-center justify-center gap-2 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors",
                inItinerary ? "bg-couchant text-nuit" : "border border-or/40 text-or hover:bg-or hover:text-nuit",
              )}
            >
              {inItinerary ? <><Check className="size-4" /> Ajouté au carnet</> : <><Plus className="size-4" /> Ajouter à mon carnet</>}
            </button>
            <Link href="/sur-mesure" className="mt-3 block text-center text-xs uppercase tracking-[0.2em] text-sable/50 hover:text-couchant">
              Composer mon voyage →
            </Link>
          </div>
        </aside>
      </div>

      {/* Autres destinations */}
      {others.length > 0 && (
        <section className="mx-auto max-w-7xl border-t border-or/12 px-6 py-20 md:px-10">
          <h2 className="font-display text-3xl text-sable md:text-4xl">Poursuivre le voyage</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((d) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} className="group relative block aspect-video overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" style={{ background: d.gradient }} aria-hidden />
                <div className="absolute inset-0 bg-gradient-to-t from-nuit/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-sable/60">{d.region}</p>
                  <p className="font-display text-2xl text-sable group-hover:text-couchant">{d.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
