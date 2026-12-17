// Types partagés par toutes les vues (graphe, liste, pages projet, parcours).
// Les identifiants (CompetenceId, ExperienceId) viennent des clés des fichiers de données :
// ajouter une entrée dans competences.ts ou parcours.ts suffit, rien à toucher ici.

import type { CompetenceId } from "./competences";
import type { ExperienceId } from "./parcours";

export type { CompetenceId, ExperienceId };

/** Texte affiché tant qu'une info manque. */
export const A_COMPLETER = "[À compléter]";

// ── Dates ─────────────────────────────────────────────────────────────────

/** « 2026-11 » (mois) ou « 2026 » (année seule). */
export type DateCourte = `${number}-${number}` | `${number}`;

/**
 * Période d'un projet ou d'une expérience. Le texte affiché est calculé
 * (lib/format.ts) : « nov. 2026 », « depuis oct. 2026 », « sept. 2024 – juin 2027 »…
 */
export interface Periode {
  /** Début : « 2026-11 » ou « 2026 ». Absent tant que la date n'est pas confirmée (affiché « [date] »). */
  debut?: DateCourte;
  /** Fin, même format. Absente : une seule date est affichée (« nov. 2026 »). */
  fin?: DateCourte;
  /** Toujours en cours : affiché « depuis … », rond plein dans le parcours. */
  enCours?: boolean;
}

// ── Compétences ───────────────────────────────────────────────────────────

export interface CompetenceSaisie {
  /** Libellé affiché, en minuscules comme dans l'interface : « réaliser ». */
  label: string;
  /** Intitulé officiel du référentiel BUT : « Travailler dans une équipe informatique. » */
  intitule: string;
}

export interface Competence extends CompetenceSaisie {
  id: CompetenceId;
}

// ── Expériences (= étapes du parcours) ────────────────────────────────────

export type TypeExperience = "formation" | "alternance" | "stage" | "perso";

export interface ExperienceSaisie extends Periode {
  type: TypeExperience;
  /** Libellé court, pour le nœud du graphe : « IUT », « Helfrich »… */
  label: string;
  /** Titre dans la frise : « Alternance chez Helfrich ». */
  titre: string;
  /** Organisme : « IUT Robert Schuman ». */
  lieu: string;
  /** Une phrase pour la frise. */
  description?: string;
  tags?: string[];
}

export interface Experience extends ExperienceSaisie {
  id: ExperienceId;
}

// ── Projets ───────────────────────────────────────────────────────────────

/** Une image dans public/ (chemin sans basePath, ex. "/images/projets/tristik.webp"). */
export interface Image {
  src: string;
  alt: string;
}

export interface Miniature {
  /** Chemin dans public/. Image carrée conseillée : elle est recadrée en rond, centrée. */
  src: string;
  /** `rogner` (défaut) : l'image remplit le rond (photo). `entier` : l'image entière tient dans le rond (logo large). */
  cadrage?: "rogner" | "entier";
}

export interface Lien {
  url: string;
  /** Texte du bouton. Par défaut : « code source » (dépôt) ou « jouer en ligne » (prod). */
  label?: string;
}

export interface RetourExperience {
  marche: string;
  coince: string;
  garde: string;
}

/** Ce qu'on écrit dans projets.ts. Les champs facultatifs absents sont remplis par défaut. */
export interface ProjetSaisi extends Periode {
  /** Nom complet, en titre (détail, page projet, galerie) : « Projet T3 : Click'O'Cratie ». */
  nom: string;
  /** Nom affiché là où la place manque (graphe, barres de titre) : « T3 ». Par défaut : `nom`. */
  nomCourt?: string;
  /** Deux ou trois caractères dans le rond du projet : « TT », « NI »… Affichés s'il n'y a pas de miniature. */
  sigle: string;
  /** Image dans le rond du projet (graphe, listes, cartes, en-têtes). Absente : le sigle. */
  miniature?: Miniature;
  /** « projet », « projet de groupe »… (première info de l'en-tête) */
  type: string;
  /** Expérience dans laquelle le projet a été fait (donne le contexte : IUT, alternance…). Absent : projet perso. */
  experience?: ExperienceId;
  /** Projet imposé par l'IUT pour l'évaluation (Níðhöggr, T3-T4) : tag « imposé » sur la carte. */
  imposeParIUT?: boolean;
  /** Une phrase, pour la galerie et le panneau de détail. */
  resume?: string;
  /** Description complète, pour la page projet. */
  description?: string;
  /** Taille de l'équipe, affichée entre parenthèses après le type : « 4 personnes ». */
  equipe?: string;
  /** Mon rôle dans le projet, ligne « rôle » de la fiche « en bref ». */
  role?: string;
  /** Technos en minuscules (« react », « typescript »…) : tags de la fiche et nœuds techno du graphe. */
  stack?: string[];
  /** Dépôt (bouton « code source ») et mise en ligne (bouton « jouer en ligne »). */
  liens?: { depot?: Lien; prod?: Lien };
  /** Capture d'écran : 16/9 dans la galerie, 21/9 en tête de la page projet. Absente : cadre vide « capture ». */
  capture?: Image;
  /** « Ce que j'ai construit » : une ligne par élément. */
  construit?: string[];
  /** « Retour d'expérience » : ça a marché / ça a coincé / j'en garde. */
  retour?: Partial<RetourExperience>;
  /** Compétences mobilisées, avec la phrase qui justifie le lien. */
  competences: Partial<Record<CompetenceId, string>>;
}

/** Un projet complet, tel que les composants le lisent. */
export interface Projet extends ProjetSaisi {
  slug: string;
  nomCourt: string;
  resume: string;
  description: string;
  stack: string[];
  liens: { depot?: Lien; prod?: Lien };
  construit: string[];
  retour: RetourExperience;
}

// ── Graphe ────────────────────────────────────────────────────────────────

/** Le nœud sélectionné : un seul à la fois. */
export type Selection = { kind: "projet"; id: string } | { kind: "competence"; id: CompetenceId };

export type NodeKind = "projet" | "competence" | "experience" | "techno";

export interface GraphNode {
  id: string;
  kind: NodeKind;
  /** Étiquette dessinée dans le graphe (nom court d'un projet). */
  label: string;
  /** Nom complet, lu par les lecteurs d'écran s'il diffère de `label`. */
  nom?: string;
  /** Pour /projets/[slug]. */
  slug?: string;
  /** Sigle affiché dans le rond d'un projet (sans miniature). */
  sigle?: string;
  miniature?: Miniature;
}

export interface GraphEdge {
  from: string;
  to: string;
  relation: "mobilise" | "renforce" | "utilise" | "realiseDans";
  /** Phrase réflexive affichée au survol du lien. */
  note?: string;
}
