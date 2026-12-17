import { Kalam, Poppins, Ubuntu_Mono } from "next/font/google";

// Pour changer de police : remplacer l'import ci-dessus, le reste suit.

/**
 * Texte courant et titres. Graisses : 300 (légendes centrées), 400 (texte),
 * 500 (boutons, libellés de section), 600 (titres). Pas de 700.
 */
export const fontSans = Poppins({
  variable: "--font-sans-family",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

/** Interface : barres de titre, navigation, tags, dates, clés des listes, étiquettes du graphe. */
export const fontMono = Ubuntu_Mono({
  variable: "--font-mono-family",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

/** Uniquement les petites annotations manuscrites des croquis. */
export const fontHand = Kalam({
  variable: "--font-hand-family",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

export const fontVariables = `${fontSans.variable} ${fontMono.variable} ${fontHand.variable}`;
