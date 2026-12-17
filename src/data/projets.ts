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
    nom: "Níðhöggr (T5) : Project SUS",
    nomCourt: "Níðhöggr",
    sigle: "NI",
    type: "projet de groupe",
    equipe: "6 personnes",
    experience: "iut",
    debut: "2026-11",
    fin: "2027-01",
    resume: "Super Ultimate Software : un projet comportant une API, une application web et une mobile. Il sert à créer, planifier, gérer et suivre des tournois d'Ultimate",
    description:
      "",
    imposeParIUT: true,
    stack: ["react", "react-native", "typescript", "tailwind", "c#", "asp.net", "docker"],
    competences: {
      realiser: A_COMPLETER,
      collaborer: A_COMPLETER,
      gerer: A_COMPLETER,
    },
  },

  "t3": {
    nom: "Projet T3 : Click'O'Cratie",
    nomCourt: "T3",
    sigle: "T3",
    miniature: { src: "/images/projets/t3.png" },
    type: "projet de groupe",
    experience: "iut",
    debut: "2025-09",
    fin: "2025-12",
    resume: "Jeux serieux de type clicker pour découvrir les étapes d'un processus d'audit en entreprise. Développé avec Godot 4",
    imposeParIUT: true,
    stack: ["godot", "gdscript"],
    competences: {
      optimiser: A_COMPLETER,
      gerer: A_COMPLETER,
      conduire: A_COMPLETER,
      collaborer: A_COMPLETER,
    },
    liens: {
      depot: { url: "https://github.com/Lisnarde/click-o-cratie", label: "GitHub" }
    }
  },

  "t4": {
    nom: "Projet T4 : Cramé mais diplomé",
    nomCourt: "T4",
    sigle: "T4",
    miniature: { src: "/images/projets/t4.png" },
    type: "projet de groupe",
    experience: "iut",
    debut: "2026-03",
    fin: "2026-03",
    resume: "Un jeux sérieux web, sur la santé mentale et la mobilité étudiante. Réalisé en 3 jours",
    imposeParIUT: true,
    stack: ["react"],
    competences: {
      gerer: A_COMPLETER,
      conduire: A_COMPLETER,
      collaborer: A_COMPLETER,
    },
    liens: {
      depot: { url: "https://github.com/Lisnarde/crame-mais-diplome", label:"GitHub" },
      prod: { url: "https://crame-mais-diplome-al54gxyae-lisnardes-projects.vercel.app/", label: "Jouer" },
    }
  },

  tristik: {
    nom: "TrisTik",
    sigle: "TT",
    miniature: { src: "/images/projets/tristik-miniature.webp", cadrage: "entier" }, // logo plus large que haut
    type: "projet de groupe",
    equipe: "3 personnes",
    experience: "iut",
    debut: "2026-11",
    resume: "Un Tétris sur une grille infinie, façon Dorfromantik. Jeu web codé en équipe de quatre.",
    description:
      "Un Tétris sur une grille infinie, façon Dorfromantik. On pose des pièces, on fait pousser des biomes, et des routes relient automatiquement les villes.",
    role: A_COMPLETER,
    stack: ["react", "typescript", "canvas-2d", "tailwind"],
    liens: { depot: { url: "[À compléter]", label: "dépôt GitLab" } },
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
    sigle: "AGC",
    type: "projet d'entreprise",
    experience: "helfrich",
    debut: "2026-10",
    enCours: true,
    resume: "Le module comptable d'un logiciel pour CSE. Une équipe de trois développeurs, en Scrum.",
    description: "Sur AdvanGO Compta, le module comptable d'un logiciel pour CSE. Une équipe de trois développeurs, en Scrum.",
    equipe: "3 développeurs",
    role: A_COMPLETER,
    stack: ["ruby-on-rails", "angular", "php", "postgresql", "scrum"],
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
    debut: "2026-04",
    fin: "2026-06",
    stack: ["react", "express", "prisma", "sparql"],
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
    debut: "2026-12",
    enCours: true,
    stack: ["react", "next-js", "tailwind"],
    competences: {
      realiser: A_COMPLETER,
      optimiser: A_COMPLETER,
      administrer: A_COMPLETER,
    },
    liens: {
      depot: { url: "https://github.com/Lisnarde/portfolio", label: "GitHub" },
      prod: { url: "https://lisnarde.github.io/portfolio/", label: "Voir (récursivement)" } 
    },
  },

  "bataille-navale": {
    nom: "Bataille Navale",
    sigle: "BN",
    type: "projet en groupe",
    equipe: "2 personnes",
    experience: "iut",
    debut: "2025-12",
    fin: "2026-03",
    resume: "Jeu de bataille navale en Java avec Swing, en architcture MVC",
    stack: ["java", "java-swing"],
    competences: {

    },
    liens: {
      depot: { url: "https://github.com/Lisnarde/bataille-navale", label: "GitHub" },
    },
  },

  "doojons-et-dragons": {
    nom: "Doojons et dragons",
    sigle: "D&D",
    type: "projet en groupe",
    equipe: "2 personnes",
    experience: "iut",
    debut: "2025-05",
    fin: "2025-06",
    resume: "Un jeu de rôle à la console où les joueurs incarnent des personnages affrontant des monstres dans plusieurs donjons successifs. Développé en Java",
    stack: ["java"],
    competences: {
      realiser: A_COMPLETER,
      conduire: A_COMPLETER,
    },
    liens: {
      depot: { url: "https://github.com/Lisnarde/doojons-et-dragons", label:"GitHub" },
    },
  },

  "tower": {
    nom: "T.O.W.E.R",
    sigle: "TOW",
    type: "projet lycée (nsi)",
    debut: "2024-06",
    resume: "Petit shooter en 2D grâce à la librairie pyxel sur python",
    stack: ["python", "pyxel"],
    competences: {
      realiser: A_COMPLETER,
    },
    liens: {
      depot: { url: "https://github.com/Lisnarde/T.O.W.E.R", label: "GitHub" }
    },
  },

  "flappy-goat": {
    nom: "Flappy Goat",
    sigle: "FG",
    type: "projet perso",
    debut: "2024-08",
    resume: "Un mini-jeu comme Flappy Bird, mais avec un chèvre dans l'espace. Utilise la librarie pyxel sur python",
    stack: ["python", "pyxel"],
    competences: {
      realiser: A_COMPLETER,
    },
    liens: {
      depot: { url: "https://github.com/Lisnarde/Flappy-Goat", label: "GitHub" }
    },
  },

  "yams": {
    nom: "Yam's",
    sigle: "YAM",
    type: "projet en groupe",
    equipe: "2 personnes",
    experience: "iut",
    debut: "2024-10",
    resume: "Une implémentation en console du jeu de dés classique Yams (Yahtzee), développée en C#, avec un site web en HTML, CSS et JavaScript pour explorer les résultats",
    stack: ["c#", "html", "css", "javascript"],
    competences: {

    },
    liens: {
      depot: { url: "https://github.com/Lisnarde/yams", label: "GitHub" },
    },
  },

  "sudoku-solver": {
    nom: "Sudoku Solver",
    sigle: "SS",
    type: "projet de groupe",
    equipe: "2 personnes",
    experience: "iut",
    resume: "Un résolveur de Sudoku en Assembleur MIPS32",
    stack: ["mips32"],
    competences: {

    },
    liens: {
      depot: { url: "https://github.com/Lisnarde/sudoku-solver", label: "GitHub" },
    },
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
