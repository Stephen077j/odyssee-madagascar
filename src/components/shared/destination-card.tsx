"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { formatEur } from "@/lib/utils";
import type { Destination } from "@/types";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
    >
      <Link href={`/destinations/${destination.slug}`} className="group block">
        <div className="relative aspect-4/5 overflow-hidden">
          <div
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            style={{ background: destination.gradient }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nuit/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sable/70">{destination.region}</p>
            <h3 className="mt-1 font-display text-3xl text-sable">{destination.name}</h3>
            <p className="mt-0.5 text-sm italic text-couchant">{destination.tagline}</p>
          </div>
          <span className="absolute right-5 top-5 flex size-11 items-center justify-center border border-sable/30 text-sable opacity-0 transition-all duration-300 group-hover:border-couchant group-hover:bg-couchant group-hover:text-nuit group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-sable/50">
          <span>{destination.durationDays} jours</span>
          <span className="text-or">dès {formatEur(destination.priceFromEur)}</span>
        </div>
      </Link>
    </motion.article>
  );
}
