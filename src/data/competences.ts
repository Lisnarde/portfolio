import type { Competence, CompetenceSaisie } from "./types";

/*
 * Les six compétences du référentiel BUT Informatique, dans l'ordre du référentiel.
 * La clé est l'identifiant utilisé partout ailleurs (projets.ts…).
 */
const saisie = {
  realiser: { label: "réaliser", intitule: "Réaliser un développement d'application." },
  optimiser: { label: "optimiser", intitule: "Optimiser des applications informatiques." },
  administrer: { label: "administrer", intitule: "Administrer des systèmes informatiques communicants complexes." },
  gerer: { label: "gérer", intitule: "Gérer des données de l'information." },
  conduire: { label: "conduire", intitule: "Conduire un projet." },
  collaborer: { label: "collaborer", intitule: "Travailler dans une équipe informatique." },
} satisfies Record<string, CompetenceSaisie>;

export type CompetenceId = keyof typeof saisie;

export const competences: Competence[] = Object.entries(saisie).map(([id, c]) => ({ id: id as CompetenceId, ...c }));

export function getCompetence(id: CompetenceId): Competence {
  return { id, ...saisie[id] };
}
