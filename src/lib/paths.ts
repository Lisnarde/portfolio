/**
 * Nom du dépôt GitHub : en prod, le site est servi sur <pseudo>.github.io/portfolio.
 * En dev (`npm run dev`), pas de préfixe : le site reste sur localhost:3000/.
 */
export const BASE_PATH = process.env.NODE_ENV === "production" ? "/portfolio" : "";

/** Préfixe un chemin vers public/ écrit à la main (ex. <img src>). */
export function withBasePath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
