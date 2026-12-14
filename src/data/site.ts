export interface Workspace {
  href: string;
  label: string;
}

/** Sections du site, affichées comme des espaces de travail numérotés. */
export const workspaces: Workspace[] = [
  { href: "/", label: "graphe" },
  { href: "/projets/", label: "projets" },
  { href: "/parcours/", label: "parcours" },
  { href: "/projet-pro/", label: "projet-pro" },
];

export const site = {
  user: "bastien@portfolio",
  /** Affiché à droite de la barre d'état. À changer à chaque mise à jour. */
  updatedAt: "déc. 2026",
};
