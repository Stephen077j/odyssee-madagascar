import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-or/15 bg-nuit-profonde">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="flex flex-wrap items-start justify-between gap-12">
          <div className="max-w-sm">
            <p className="font-display text-3xl text-sable">
              Odyssée <span className="text-couchant">Madagascar</span>
            </p>
            <p className="mt-5 text-sm leading-relaxed text-sable/50">
              Créateur de voyages de luxe sur mesure. Nous composons des odyssées privées
              à travers la Grande Île, jusqu&apos;au moindre coucher de soleil.
            </p>
          </div>
          <nav aria-label="Explorer">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-or">Explorer</h3>
            <ul className="mt-5 space-y-3 text-sm text-sable/60">
              <li><Link href="/destinations" className="line-underline pb-0.5 hover:text-sable">Destinations</Link></li>
              <li><Link href="/experiences" className="line-underline pb-0.5 hover:text-sable">Expériences</Link></li>
              <li><Link href="/sur-mesure" className="line-underline pb-0.5 hover:text-sable">Voyage sur mesure</Link></li>
            </ul>
          </nav>
          <div className="text-xs uppercase leading-loose tracking-[0.15em] text-sable/40">
            <p>conciergerie@odyssee.mg</p>
            <p>+261 34 00 000 00</p>
            <p className="mt-3 text-couchant">Antananarivo — Madagascar</p>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-or/10 pt-6 text-[10px] uppercase tracking-[0.25em] text-sable/30">
          <p>© 2026 Odyssée Madagascar</p>
          <p>Frontend de démonstration — architecture backend-ready</p>
        </div>
      </div>
    </footer>
  );
}
