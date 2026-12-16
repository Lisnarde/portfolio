import { competences } from "@/data/competences";
import { experiences } from "@/data/parcours";
import { projets } from "@/data/projets";
import type { CompetenceId, GraphEdge, GraphNode, Projet } from "@/data/types";

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

/** Identifiant d'un nœud techno (préfixé : « react » pourrait aussi être un slug). */
export const technoId = (techno: string) => `techno:${techno}`;

/**
 * Construit le graphe à partir des données : projets, compétences mobilisées,
 * expériences, et (en option) technos. Rien n'est écrit à la main ici.
 */
export function buildGraph({ technos = false }: { technos?: boolean } = {}): Graph {
  const nodes: GraphNode[] = [
    ...competences.map((c): GraphNode => ({ id: c.id, kind: "competence", label: c.label })),
    ...experiences.map((e): GraphNode => ({ id: e.id, kind: "experience", label: e.label })),
    ...projets.map(
      (p): GraphNode => ({ id: p.slug, kind: "projet", label: p.nomCourt, nom: p.nom, slug: p.slug, sigle: p.sigle, miniature: p.miniature }),
    ),
  ];
  const edges: GraphEdge[] = [];

  for (const p of projets) {
    for (const [competence, note] of Object.entries(p.competences)) {
      edges.push({ from: p.slug, to: competence, relation: "mobilise", note });
    }
    if (p.experience) {
      edges.push({ from: p.slug, to: p.experience, relation: "realiseDans" });
    }
  }

  if (technos) {
    const all = [...new Set(projets.flatMap((p) => p.stack))];
    nodes.push(...all.map((t): GraphNode => ({ id: technoId(t), kind: "techno", label: t })));
    for (const p of projets) {
      for (const t of p.stack) edges.push({ from: p.slug, to: technoId(t), relation: "utilise" });
    }
  }

  return { nodes, edges };
}

/** Compétences mobilisées par un projet, dans l'ordre du référentiel. */
export function competencesDuProjet(projet: Projet): CompetenceId[] {
  return competences.map((c) => c.id).filter((id) => id in projet.competences);
}

/** Projets qui mobilisent une compétence. */
export function projetsPourCompetence(competence: CompetenceId): Projet[] {
  return projets.filter((p) => competence in p.competences);
}

/** Nœuds reliés directement à `id`. */
export function voisins(graph: Graph, id: string): Set<string> {
  const out = new Set<string>();
  for (const e of graph.edges) {
    if (e.from === id) out.add(e.to);
    if (e.to === id) out.add(e.from);
  }
  return out;
}

/** « 1 projet », « 4 projets ». */
export function compterProjets(n: number): string {
  return `${n} projet${n > 1 ? "s" : ""}`;
}

/** « 1 lien », « 3 liens ». */
export function compterLiens(n: number): string {
  return `${n} lien${n > 1 ? "s" : ""}`;
}
