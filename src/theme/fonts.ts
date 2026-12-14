import { Kalam, Ubuntu, Ubuntu_Mono } from "next/font/google";

// Pour changer de police : remplacer l'import ci-dessus, le reste suit.

/** Texte courant et titres. */
export const fontSans = Ubuntu({
  variable: "--font-sans-family",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

/** Barres de titre, navigation, tags, dates, terminal, étiquettes du graphe. */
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
