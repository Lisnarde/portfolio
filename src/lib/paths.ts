/** Nom du dépôt GitHub : le site est servi sur <pseudo>.github.io/portfolio. */
export const BASE_PATH = "/portfolio";

/** Préfixe un chemin vers public/ écrit à la main (ex. <img src>). */
export function withBasePath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
