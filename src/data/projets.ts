import { A_COMPLETER, type Projet, type ProjetSaisi } from "./types";

/*
 * Source unique des projets. Graphe, liste, galerie et pages projet lisent ce fichier.
 *
 * - La clé est le slug (/projets/<slug>/). L'ordre de ce fichier est l'ordre d'affichage.
 * - Le contexte (« IUT », « alternance »…) vient de l'expérience : pas besoin de l'écrire.
 * - Les dates s'écrivent « AAAA-MM » ou « AAAA » ; le texte affiché est calculé.
 * - `nomCourt` (graphe, barres de titre) : seulement si `nom` est trop long.
 * - Un champ facultatif absent (résumé, description, retour…) s'affiche « [À compléter] ».
 *
 * Les dates, stacks et associations projet ↔ compétence viennent des maquettes : À CONFIRMER.
 */
const saisie: Record<string, ProjetSaisi> = {
  nidhoggr: {
    nom: "Níðhöggr",
    sigle: "NI",
    type: "projet de groupe",
    experience: "iut",
    imposeParIUT: true,
    competences: {
      realiser: A_COMPLETER,
      optimiser: A_COMPLETER,
      collaborer: A_COMPLETER,
    },
  },

  "t3": {
    nom: "Projet T3 : Click'O'Cratie",
    nomCourt: "T3",
    sigle: "T3",
    miniature: { src: "/images/projets/t3.png" },
    type: "projet de groupe",
    experience: "iut",
    imposeParIUT: true,
    stack: ["godot", "gdscript"],
    competences: {
      optimiser: A_COMPLETER,
      gerer: A_COMPLETER,
      conduire: A_COMPLETER,
      collaborer: A_COMPLETER,
    },
  },

  "t4": {
    nom: "Projet T4 : Cramé mais diplomé",
    nomCourt: "T4",
    sigle: "T4",
    miniature: { src: "/images/projets/t4.png" },
    type: "projet de groupe",
    experience: "iut",  
    imposeParIUT: true,
    stack: ["react"],
    competences: {
      gerer: A_COMPLETER,
      conduire: A_COMPLETER,
      collaborer: A_COMPLETER,
    },
  },

  tristik: {
    nom: "TrisTik",
    sigle: "TT",
    miniature: { src: "/images/projets/tristik-miniature.webp", cadrage: "entier" }, // logo plus large que haut
    type: "projet de groupe",
    experience: "iut",
    debut: "2026-11",
    resume: "Un Tétris sur une grille infinie, façon Dorfromantik. Jeu web codé en équipe de quatre.",
    description:
      "Un Tétris sur une grille infinie, façon Dorfromantik. On pose des pièces, on fait pousser des biomes, et des routes relient automatiquement les villes.",
    equipe: "4 personnes",
    cours: "cours de qualité de dév.",
    role: A_COMPLETER,
    stack: ["react", "typescript", "canvas-2d", "tailwind"],
    // liens: { depot: { url: "[À compléter]", label: "dépôt GitLab" } },
    construit: [
      "La grille infinie, avec zoom à la molette",
      "Le placement des pièces en deux clics, avec rotation",
      "L'export et l'import d'une partie en JSON",
      "Le tracé des routes en voies parallèles",
    ],
    retour: {
      marche: "Le Canvas 2D natif : fluide même en dézoomant sur une grande carte.",
      coince: "Les routes : plus court chemin, cases interdites, et des tracés qui ne se superposent jamais.",
    },
    competences: {
      realiser: "Concevoir un algorithme de routes et un rendu performant sur une grille sans limite.",
      collaborer:
        "Premier projet où j'ai dû découper le code pour que quatre personnes avancent en parallèle sans se marcher dessus.",
    },
  },

  "advango-compta": {
    nom: "AdvanGO Compta",
    sigle: "AG",
    type: "projet d'entreprise",
    experience: "helfrich",
    debut: "2026-10",
    enCours: true,
    resume: "Le module comptable d'un logiciel pour CSE. Une équipe de trois développeurs, en Scrum.",
    description: "Sur AdvanGO Compta, le module comptable d'un logiciel pour CSE. Une équipe de trois développeurs, en Scrum.",
    equipe: "3 développeurs",
    role: A_COMPLETER,
    stack: ["ruby-on-rails", "angular", "postgresql", "scrum"],
    competences: {
      optimiser: A_COMPLETER,
      collaborer: A_COMPLETER,
    },
  },

  "rodo-app": {
    nom: "RODO-app",
    sigle: "RO",
    type: "projet de stage",
    experience: "icube",
    debut: "2026",
    stack: ["react", "express", "sparql"],
    competences: {
      realiser: A_COMPLETER,
      optimiser: A_COMPLETER,
      administrer: A_COMPLETER,
    },
  },

  "portfolio": {
    nom: "Mon portfolio",
    sigle: "PF",
    type: "projet perso",
    experience: "iut",
    debut: "2026",
    stack: ["react"],
    competences: {
      realiser: A_COMPLETER,
      optimiser: A_COMPLETER,
      administrer: A_COMPLETER,
    },
    enCours: true,
  }
};

/** Remplit les champs facultatifs absents. */
function completer(slug: string, p: ProjetSaisi): Projet {
  return {
    ...p,
    slug,
    nomCourt: p.nomCourt ?? p.nom,
    resume: p.resume ?? A_COMPLETER,
    description: p.description ?? A_COMPLETER,
    stack: p.stack ?? [],
    liens: p.liens ?? {},
    construit: p.construit ?? [],
    retour: {
      marche: p.retour?.marche ?? A_COMPLETER,
      coince: p.retour?.coince ?? A_COMPLETER,
      garde: p.retour?.garde ?? A_COMPLETER,
    },
  };
}

export const projets: Projet[] = Object.entries(saisie).map(([slug, p]) => completer(slug, p));

export function getProjet(slug: string): Projet | undefined {
  return projets.find((p) => p.slug === slug);
}
