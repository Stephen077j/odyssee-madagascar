# 🌍 Odyssée Madagascar — Voyages de luxe sur mesure

**Site en ligne : https://stephen077j.github.io/odyssee-madagascar/**

Site vitrine premium pour un créateur de voyages de luxe. **Globe 3D interactif** pour
explorer les destinations, scroll cinématique, carnet de voyage et demande de devis —
niveau Awwwards.

> **Design** : luxe voyage — nuit océan `#0B1E2D`, sable `#EFE4D0`, lagon `#3A9D9D`,
> couchant `#E08A3C`, or `#D9A441`.
> **Stack** : Next.js 15 · React 19 · TypeScript strict · Tailwind CSS v4 · React Three Fiber ·
> GSAP · Lenis · Framer Motion · Zustand · TanStack Query · React Hook Form + Zod.

---

## ✨ Aperçu

**Fiche destination — hero cinématique plein écran (Allée des Baobabs) :**

![Destination Allée des Baobabs](docs/screenshots/destination.png)

**Accueil — le hero. Le globe 3D interactif (React Three Fiber) s'affiche en temps réel
dans le navigateur (survolez pour révéler les destinations aux vraies coordonnées GPS) :**

![Accueil Odyssée Madagascar](docs/screenshots/home.png)

---

## 🎬 Signatures premium

- 🌍 **Globe 3D interactif** (React Three Fiber) — sphère océan + maillage géodésique,
  6 marqueurs dorés placés aux **coordonnées GPS réelles** des destinations, rotation
  automatique qui s'arrête au survol, étiquette flottante
- 🎞️ **Fiches destination cinématiques** plein écran, dégradés de terroir, titres géants
- 🧳 **Carnet de voyage** (Zustand persisté) — ajoutez des destinations, estimation en direct
- ✉️ **Demande de devis** sur mesure (React Hook Form + Zod) avec référence générée
- 📜 Scroll fluide (Lenis) + titres révélés ligne par ligne (GSAP ScrollTrigger)

## 📄 Pages

`/` Accueil (globe 3D) · `/destinations` les six destinations · `/destinations/[slug]`
fiche cinématique · `/experiences` les expériences signatures · `/sur-mesure` carnet de
voyage + devis.

## 🗺️ Destinations (données réelles)

Nosy Be · Tsingy de Bemaraha · Allée des Baobabs · Andasibe · Île Sainte-Marie · Massif de
l'Isalo — chacune avec coordonnées GPS, temps forts, meilleure saison et tarif indicatif.

## 🏗️ Architecture backend-ready

```
Composants → hooks (TanStack Query) → services/api.ts → mock JSON ⇄ Axios (REST)
                                                         ↕
                                     NEXT_PUBLIC_API_MODE = "mock" | "live"
```

Bascule vers une vraie API sans toucher aux composants. Endpoints dans
`src/services/endpoints.ts` (`GET /destinations`, `POST /quote-requests`).

## 🧑‍💻 Démarrage

```bash
npm install && npm run dev   # http://localhost:3000
npm run build
```

---

**Joel Stephen** — Développeur Front-End & Créatif
📧 bertin.andry@gmail.com · 🐙 [github.com/Stephen077j](https://github.com/Stephen077j)
