import type { Selection } from "./types";

export type WorkspaceId = "accueil" | "graphe" | "projets" | "parcours" | "projet-pro";

export interface Workspace {
  id: WorkspaceId;
  href: string;
  label: string;
  /** Une phrase, sur la carte de l'accueil. */
  description: string;
}

/** Sections du site, affichées comme des espaces de travail numérotés. */
export const workspaces: Workspace[] = [
  { id: "accueil", href: "/", label: "accueil", description: "" },
  { id: "graphe", href: "/graphe/", label: "graphe", description: "Tous mes projets et compétences, reliés entre eux." },
  {
    id: "projets",
    href: "/projets/",
    label: "projets",
    description: "Le détail de chaque projet, avec captures et retour d'expérience.",
  },
  { id: "parcours", href: "/parcours/", label: "parcours", description: "Mon chemin depuis 2024 : formation, stage, alternance." },
  { id: "projet-pro", href: "/projet-pro/", label: "projet-pro", description: "Où j'en suis et où je veux aller." },
];

/** « 2 graphe » : numéro de l'espace de travail + nom. */
export function workspaceLabel(ws: Workspace): string {
  return `${workspaces.indexOf(ws) + 1} ${ws.label}`;
}

export const site = {
  user: "bastien@portfolio",
  /** Affiché à droite de la barre d'état. À changer à chaque mise à jour. */
  updatedAt: "déc. 2026",
};

export interface EnCeMoment {
  label: string;
  /** Rond plein : en cours. Rond vide : la suite. */
  enCours: boolean;
}

/** Textes de la page d'accueil. */
export const accueil: {
  titre: string;
  intro: string;
  enCeMoment: EnCeMoment[];
  /** Chemin du CV dans public/. Sans fichier, le bouton n'est pas affiché. */
  cv?: string;
  /** Photo dans public/. Sans photo, un emplacement en attente. */
  photo?: { src: string; alt: string };
  /** Textes des petits croquis des cartes. */
  vignettes: { parcours: string[]; projetPro: { label: string; done: boolean }[] };
} = {
  titre: "Salut, moi c'est Bastien.",
  intro:
    "Étudiant en 3e année de BUT informatique à l'IUT Robert Schuman, en alternance chez Helfrich. Ici, je montre mes projets et ce que chacun m'a appris.",
  cv: "/CV - Bastien ISNARD.pdf",
  enCeMoment: [
    { label: "Développeur en alternance sur AdvanGO Compta (Rails, Angular)", enCours: true },
    { label: "[À compléter : ce que je prépare ou cherche ensuite]", enCours: false },
  ],
  vignettes: {
    parcours: ["alternance", "stage", "BUT, sept. 2024"],
    projetPro: [
      { label: "trouver une alternance", done: true },
      { label: "la suite…", done: false },
    ],
  },
};

/** État de départ du graphe. */
export const graphe: { selectionParDefaut: Selection } = {
  selectionParDefaut: { kind: "projet", id: "tristik" },
};
