"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Plus, X } from "lucide-react";

import { useDestinations, useQuoteSend } from "@/hooks/use-api";
import { useItinerary } from "@/store/itinerary-store";
import { RevealLines } from "@/components/shared/reveal";
import { formatEur } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Votre nom est requis"),
  email: z.string().email("E-mail invalide"),
  travelers: z.number().min(1, "Au moins 1 voyageur").max(20),
  month: z.string().min(1, "Choisissez une période"),
  message: z.string().min(20, "Décrivez vos envies (20 caractères min.)"),
});
type FormValues = z.infer<typeof schema>;

const inputClass =
  "w-full border border-or/25 bg-transparent px-5 py-3.5 text-sm text-sable placeholder:text-sable/30 focus:border-couchant focus:outline-none";

export default function SurMesurePage() {
  const { data: destinations } = useDestinations();
  const itinerary = useItinerary();
  const quote = useQuoteSend();

  const selected = (destinations ?? []).filter((d) => itinerary.has(d.slug));
  const available = (destinations ?? []).filter((d) => !itinerary.has(d.slug));
  const estimate = selected.reduce((sum, d) => sum + d.priceFromEur, 0);

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-10">
      <p className="text-xs uppercase tracking-[0.3em] text-couchant">Voyage sur mesure</p>
      <RevealLines
        as="h1"
        lines={["Votre carnet", <span key="l" className="italic text-couchant">de voyage.</span>]}
        className="mt-4 font-display text-6xl leading-[0.95] text-sable md:text-8xl"
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr]">
        {/* Carnet — destinations retenues */}
        <div>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-sable">Destinations retenues</h2>
            {selected.length > 0 && (
              <button onClick={itinerary.clear} className="text-xs uppercase tracking-[0.15em] text-sable/50 hover:text-couchant">
                Tout retirer
              </button>
            )}
          </div>

          {selected.length === 0 ? (
            <div className="mt-6 border border-dashed border-or/30 p-10 text-center">
              <p className="text-sm text-sable/55">
                Votre carnet est vide. Ajoutez des destinations depuis leur page pour composer
                votre itinéraire.
              </p>
              <Link href="/destinations" className="mt-5 inline-block border border-or/40 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-or hover:bg-or hover:text-nuit">
                Explorer les destinations
              </Link>
            </div>
          ) : (
            <>
              <ul className="mt-6 space-y-3">
                {selected.map((d) => (
                  <li key={d.slug} className="flex items-center gap-4 border border-or/15 p-4">
                    <div className="size-14 shrink-0" style={{ background: d.gradient }} aria-hidden />
                    <div className="flex-1">
                      <p className="font-display text-xl text-sable">{d.name}</p>
                      <p className="text-xs uppercase tracking-[0.12em] text-sable/50">{d.durationDays} jours · dès {formatEur(d.priceFromEur)}</p>
                    </div>
                    <button onClick={() => itinerary.toggle(d.slug)} aria-label={`Retirer ${d.name}`} className="p-2 text-sable/50 hover:text-couchant">
                      <X className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-or/15 pt-4">
                <span className="text-sm text-sable/60">Estimation indicative</span>
                <span className="font-display text-2xl text-or">dès {formatEur(estimate)}</span>
              </div>
            </>
          )}

          {/* Ajouter d'autres */}
          {available.length > 0 && (
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.25em] text-sable/40">Ajouter au carnet</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {available.map((d) => (
                  <button
                    key={d.slug}
                    onClick={() => itinerary.toggle(d.slug)}
                    className="flex items-center gap-1.5 border border-or/25 px-4 py-2 text-xs text-sable/70 transition-colors hover:border-couchant hover:text-couchant"
                  >
                    <Plus className="size-3" /> {d.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Formulaire devis */}
        <div>
          {quote.isSuccess ? (
            <div className="flex h-full flex-col items-center justify-center border border-couchant/40 p-12 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-couchant text-nuit">
                <Check className="size-7" />
              </span>
              <h2 className="mt-5 font-display text-3xl text-sable">Demande reçue</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-sable/60">
                Référence <span className="font-mono text-couchant">{quote.data?.reference}</span>.
                Votre conseiller-voyage vous contacte sous 48 h pour dessiner votre odyssée.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit((v) => quote.mutate({ ...v, destinations: selected.map((d) => d.slug) }))} noValidate className="border border-or/20 bg-nuit-profonde p-8 md:p-10">
              <h2 className="font-display text-2xl text-sable">Demander un devis</h2>
              <div className="mt-6 space-y-4">
                <div>
                  <input placeholder="Nom complet" aria-label="Nom" className={inputClass} {...register("name")} />
                  {errors.name && <p className="mt-1 text-xs text-couchant" role="alert">{errors.name.message}</p>}
                </div>
                <div>
                  <input type="email" placeholder="E-mail" aria-label="E-mail" className={inputClass} {...register("email")} />
                  {errors.email && <p className="mt-1 text-xs text-couchant" role="alert">{errors.email.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input type="number" placeholder="Voyageurs" aria-label="Voyageurs" min={1} className={inputClass} {...register("travelers", { valueAsNumber: true })} />
                    {errors.travelers && <p className="mt-1 text-xs text-couchant" role="alert">{errors.travelers.message}</p>}
                  </div>
                  <div>
                    <select defaultValue="" aria-label="Période" className={`${inputClass} bg-nuit-profonde`} {...register("month")}>
                      <option value="" disabled>Période...</option>
                      <option>Avril — Juin</option>
                      <option>Juillet — Septembre</option>
                      <option>Octobre — Décembre</option>
                      <option>Janvier — Mars</option>
                    </select>
                    {errors.month && <p className="mt-1 text-xs text-couchant" role="alert">{errors.month.message}</p>}
                  </div>
                </div>
                <div>
                  <textarea rows={4} placeholder="Vos envies, votre rythme, vos rêves..." aria-label="Message" className={`${inputClass} resize-none`} {...register("message")} />
                  {errors.message && <p className="mt-1 text-xs text-couchant" role="alert">{errors.message.message}</p>}
                </div>
              </div>
              <button type="submit" disabled={quote.isPending} className="mt-7 w-full bg-couchant py-4 text-xs uppercase tracking-[0.25em] text-nuit transition-opacity hover:opacity-90 disabled:opacity-50">
                {quote.isPending ? "Envoi..." : `Envoyer ma demande${selected.length ? ` (${selected.length} destination${selected.length > 1 ? "s" : ""})` : ""}`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
