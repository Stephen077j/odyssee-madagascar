/** Cartographie des endpoints — un seul endroit à maintenir côté backend. */
export const ENDPOINTS = {
  destinations: "/destinations",
  destination: (slug: string) => `/destinations/${slug}`,
  experiences: "/experiences",
  quote: "/quote-requests",
} as const;
