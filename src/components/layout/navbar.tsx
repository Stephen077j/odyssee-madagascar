"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Menu, X } from "lucide-react";

import { useItinerary } from "@/store/itinerary-store";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Destinations", href: "/destinations" },
  { label: "Expériences", href: "/experiences" },
  { label: "Sur mesure", href: "/sur-mesure" },
];

export function Navbar() {
  const pathname = usePathname();
  const count = useItinerary((s) => s.slugs.length);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-80 transition-all duration-500",
          scrolled ? "border-b border-or/15 bg-nuit/80 backdrop-blur-md" : "border-b border-transparent",
        )}
      >
        <nav aria-label="Navigation principale" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
          <Link href="/" className="font-display text-2xl tracking-wide text-sable">
            Odyssée <span className="text-couchant">Madagascar</span>
          </Link>

          <ul className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    "line-underline pb-1 text-xs uppercase tracking-[0.22em] transition-colors",
                    pathname.startsWith(l.href) ? "text-couchant" : "text-sable/60 hover:text-sable",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <Link
              href="/sur-mesure"
              className="hidden items-center gap-2 border border-or/40 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-or transition-colors hover:bg-or hover:text-nuit md:flex"
            >
              <Compass className="size-3.5" />
              Mon carnet{count > 0 ? ` · ${count}` : ""}
            </Link>
            <button onClick={() => setOpen(true)} aria-label="Ouvrir le menu" className="p-2 text-sable lg:hidden">
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-90 flex flex-col bg-nuit-profonde"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex h-20 items-center justify-between px-6">
              <span className="font-display text-2xl text-sable">Odyssée <span className="text-couchant">Madagascar</span></span>
              <button onClick={() => setOpen(false)} aria-label="Fermer" className="p-2 text-sable"><X className="size-6" /></button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-3 px-8">
              {[...LINKS, { label: "Mon carnet", href: "/sur-mesure" }].map((l, i) => (
                <motion.li key={l.href} initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.07 }}>
                  <Link href={l.href} className="font-display text-5xl text-sable hover:text-couchant">{l.label}</Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
