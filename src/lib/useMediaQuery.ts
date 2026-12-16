"use client";

import { useSyncExternalStore } from "react";

/**
 * Suit une media query. Renvoie `null` au rendu serveur (largeur inconnue) :
 * l'appelant s'appuie alors sur des classes CSS responsives.
 */
export function useMediaQuery(getQuery: () => string): boolean | null {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(getQuery());
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(getQuery()).matches,
    () => null,
  );
}
