import type { Experience, ExperienceSaisie, TypeExperience } from "./types";

/*
 * Mon parcours : chaque expérience est une étape de la frise (/parcours)
 * et un nœud du graphe. La clé est l'identifiant utilisé dans projets.ts.
 * Les projets liés ne s'écrivent pas ici : ils viennent du champ `experience` des projets.
 * Dates à confirmer.
 */
const saisie = {
  iut: {
    type: "formation",
    label: "IUT",
    titre: "BUT informatique",
    lieu: "IUT Robert Schuman",
    debut: "2024-09",
    enCours: true,
  },
  helfrich: {
    type: "alternance",
    label: "Helfrich",
    titre: "Alternance chez Helfrich",
    lieu: "Helfrich",
    debut: "2026-10",
    enCours: true,
  },
  icube: {
    type: "stage",
    label: "ICube",
    titre: "Stage à ICube",
    lieu: "ICube",
    debut: "2026",
  },
} satisfies Record<string, ExperienceSaisie>;

export type ExperienceId = keyof typeof saisie;

/** Dans l'ordre de ce fichier. */
export const experiences: Experience[] = Object.entries(saisie).map(([id, e]) => ({ id: id as ExperienceId, ...e }));

export function getExperience(id: ExperienceId): Experience {
  return { id, ...saisie[id] };
}

/** Contexte affiché sur un projet selon le type de son expérience (« IUT · nov. 2026 »). */
export const contexteParType: Record<TypeExperience, string> = {
  formation: "IUT",
  alternance: "alternance",
  stage: "stage",
  perso: "perso",
};
