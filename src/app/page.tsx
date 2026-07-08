"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { useDestinations, useExperiences } from "@/hooks/use-api";
import { DestinationCard } from "@/components/shared/destination-card";
import { Reveal, RevealLines } from "@/components/shared/reveal";

const Globe3D = dynamic(
  () => import("@/components/shared/globe-3d").then((m) => m.Globe3D),
  { ssr: false, loading: () => <div className="size-full" /> },
);

export default function HomePage() {
  const { data: destinations } = useDestinations();
  const { data: experiences } = useExperiences();

  const featured = (destinations ?? []).slice(0, 3);

  return (
    <>
      {/* HERO — globe 3D */}
      <section className="relative flex min-h-svh items-center overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(800px_600px_at_75%_45%,rgb(58_157_157/0.18)_0%,transparent_60%)]"
        />
        {/* Globe */}
        <div className="absolute inset-0 lg:left-[35%]">
          {destinations && destinations.length > 0 && <Globe3D destinations={destinations} />}
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs uppercase tracking-[0.35em] text-couchant"
          >
            Créateur de voyages de luxe · Madagascar
          </motion.p>
          <h1 className="mt-6 font-display text-[16vw] leading-[0.82] text-sable sm:text-[13vw] lg:text-[8.5vw]">
            <span className="block overflow-hidden">
              <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }} className="block">
                L&apos;île-continent,
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.55, duration: 1, ease: [0.22, 1, 0.36, 1] }} className="block italic text-couchant">
                rien que pour vous.
              </motion.span>
            </span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-8 max-w-sm">
            <p className="text-sm leading-relaxed text-sable/60">
              Survolez le globe pour révéler nos destinations. Puis laissez-nous composer
              votre odyssée privée, jour après jour, émerveillement après émerveillement.
            </p>
            <Link href="/destinations" className="group mt-7 inline-flex items-center gap-3 border border-or/40 px-7 py-3.5 text-xs uppercase tracking-[0.25em] text-or transition-colors hover:bg-or hover:text-nuit">
              Explorer les destinations
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* MANIFESTE */}
      <section className="mx-auto max-w-4xl px-6 py-28 text-center md:px-10 md:py-40">
        <RevealLines
          lines={["Ni circuit,", <>ni forfait. Une <span className="italic text-couchant">œuvre</span></>, "sur mesure."]}
          className="font-display text-4xl leading-tight text-sable md:text-6xl"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-xl text-sm leading-loose text-sable/55">
            Chaque voyage est dessiné à quatre mains avec vous : vos envies, votre rythme,
            vos silences. Villas privées, guides naturalistes, chefs, hélicoptères — nous
            orchestrons l&apos;invisible pour que tout paraisse évident.
          </p>
        </Reveal>
      </section>

      {/* DESTINATIONS PHARES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-couchant">Les incontournables</p>
            <h2 className="mt-3 font-display text-4xl text-sable md:text-6xl">Destinations phares</h2>
          </Reveal>
          <Link href="/destinations" className="line-underline pb-1 text-sm text-sable/60 hover:text-sable">
            Voir les six destinations →
          </Link>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </section>

      {/* EXPÉRIENCES */}
      <section className="border-y border-or/12 bg-nuit-profonde">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-couchant">Signatures</p>
            <h2 className="mt-3 font-display text-4xl text-sable md:text-6xl">Des expériences d&apos;exception</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {(experiences ?? []).map((exp, i) => (
              <Reveal key={exp.id} delay={i * 0.06}>
                <div className="group relative aspect-square overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" style={{ background: exp.gradient }} aria-hidden />
                  <div className="absolute inset-0 bg-gradient-to-t from-nuit/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-couchant">{exp.category}</p>
                    <h3 className="mt-1.5 font-display text-2xl text-sable">{exp.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-sable/60">{exp.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-or/12">
        <Link href="/sur-mesure" className="group block">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-24 md:px-10">
            <RevealLines
              lines={["Composons", <span key="l" className="italic text-couchant">votre odyssée.</span>]}
              className="font-display text-4xl leading-tight text-sable md:text-6xl"
            />
            <span className="flex size-20 items-center justify-center border border-or/40 text-or transition-all group-hover:rotate-45 group-hover:bg-or group-hover:text-nuit md:size-28">
              <ArrowUpRight className="size-8" />
            </span>
          </div>
        </Link>
      </section>
    </>
  );
}
