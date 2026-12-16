import { contexteParType, getExperience } from "@/data/parcours";
import type { DateCourte, Experience, Periode, Projet } from "@/data/types";

/** « collaborer » → « Collaborer ». */
export function majuscule(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

/** « 2026-11 » → « nov. 2026 », « 2026 » → « 2026 ». */
export function formatDate(date: DateCourte): string {
  const [annee, mois] = date.split("-");
  return mois ? `${MOIS[Number(mois) - 1]} ${annee}` : annee;
}

/** « nov. 2026 », « depuis oct. 2026 », « en cours », « sept. 2024 – juin 2027 », « [date] ». */
export function formatPeriode({ debut, fin, enCours }: Periode): string {
  if (!debut) return enCours ? "en cours" : "[date]";
  if (enCours) return `depuis ${formatDate(debut)}`;
  if (fin && fin !== debut) return `${formatDate(debut)} – ${formatDate(fin)}`;
  return formatDate(debut);
}

/** L'expérience dans laquelle le projet a été réalisé, s'il y en a une. */
export function experienceDuProjet(projet: Projet): Experience | undefined {
  return projet.experience ? getExperience(projet.experience) : undefined;
}

/** « IUT », « alternance », « stage » ou « perso » (sans expérience). */
export function contexteProjet(projet: Projet): string {
  return contexteParType[experienceDuProjet(projet)?.type ?? "perso"];
}

/** Méta courte d'un projet, en mono : « IUT · nov. 2026 ». */
export function metaProjet(projet: Projet): string {
  return `${contexteProjet(projet)} · ${formatPeriode(projet)}`;
}

/** Type et équipe : « projet de groupe (4 personnes) ». */
export function typeProjet(projet: Projet): string {
  return projet.equipe ? `${projet.type} (${projet.equipe})` : projet.type;
}

/** Méta d'une expérience : « alternance · depuis oct. 2026 ». */
export function metaExperience(experience: Experience): string {
  return `${experience.type} · ${formatPeriode(experience)}`;
}
