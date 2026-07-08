import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";

import "./globals.css";
import { AppProviders } from "@/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Odyssée Madagascar — Voyages de luxe sur mesure",
    template: "%s — Odyssée Madagascar",
  },
  description:
    "Odyssée Madagascar — créateur de voyages de luxe sur mesure. Nosy Be, Tsingy, baobabs, baleines : la Grande Île comme vous ne l'avez jamais rêvée.",
  keywords: ["voyage de luxe", "Madagascar", "sur mesure", "Nosy Be", "Tsingy", "safari", "premium"],
  openGraph: {
    title: "Odyssée Madagascar",
    description: "Voyages de luxe sur mesure à Madagascar.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = { themeColor: "#0B1E2D" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${cormorant.variable} ${jost.variable} antialiased`}>
        <AppProviders>
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-couchant focus:px-5 focus:py-2 focus:text-sm focus:text-nuit"
          >
            Aller au contenu
          </a>
          <Navbar />
          <main id="contenu">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
