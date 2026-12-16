import cytoscape from "cytoscape";
import type { GraphEdge, GraphNode } from "../data/types";
import { seeded, type Point } from "./sketch";

export interface LayoutBox {
  width: number;
  height: number;
  /** Marge laissée autour des nœuds pour les étiquettes. */
  marginX: number;
  marginY: number;
  /** Distance mini entre deux nœuds, pour qu'un entourage n'en attrape pas un voisin. */
  spacing: number;
}

/**
 * Encombrement d'un nœud pour le calcul des positions (étiquette comprise).
 * Ce n'est pas une taille d'affichage : le résultat est ensuite remis à
 * l'échelle de `box`.
 */
const LAYOUT_NODE = { width: 90, height: 46 };

/**
 * Calcule la position des nœuds avec Cytoscape (sans rendu, `headless`).
 * Départ : les compétences en anneau, chaque projet au milieu de ses
 * compétences, chaque expérience à l'extérieur de ses projets. Puis `cose`
 * équilibre le tout. Déterministe : même graphe → mêmes positions.
 * L'appelant garde l'instance `cy` (dans un useRef) et la détruit au démontage.
 */
export function computeLayout(
  nodes: GraphNode[],
  edges: GraphEdge[],
  box: LayoutBox,
): { positions: Map<string, Point>; cy: cytoscape.Core } {
  const initial = initialPositions(nodes, edges);

  const cy = cytoscape({
    headless: true,
    styleEnabled: true,
    style: [{ selector: "node", style: { width: LAYOUT_NODE.width, height: LAYOUT_NODE.height } }],
    elements: [
      ...nodes.map((n) => ({
        group: "nodes" as const,
        data: { id: n.id, kind: n.kind },
        position: initial.get(n.id),
      })),
      ...edges.map((e) => ({ group: "edges" as const, data: { id: `${e.from}->${e.to}`, source: e.from, target: e.to } })),
    ],
  });

  // `cose` tire des nombres au hasard : on fixe la graine le temps du calcul
  // (synchrone) pour que le graphe soit toujours dessiné pareil.
  const random = Math.random;
  Math.random = seeded("portfolio");
  try {
    runCose(cy, box);
  } finally {
    Math.random = random;
  }

  const raw = new Map<string, Point>();
  cy.nodes().forEach((n) => {
    raw.set(n.id(), { ...n.position() });
  });

  return { positions: separate(fitToBox(raw, box), box), cy };
}

function runCose(cy: cytoscape.Core, box: LayoutBox) {
  cy.layout({
    name: "cose",
    randomize: false,
    animate: false,
    fit: false,
    boundingBox: { x1: -box.width, y1: -box.height, w: box.width * 2, h: box.height * 2 },
    nodeRepulsion: () => 200000,
    idealEdgeLength: () => 140,
    gravity: 0.6,
    numIter: 1000,
    nodeOverlap: 40,
  }).run();
}

function initialPositions(nodes: GraphNode[], edges: GraphEdge[]): Map<string, Point> {
  const pos = new Map<string, Point>();
  const skills = nodes.filter((n) => n.kind === "competence");
  const ring = { rx: 420, ry: 300 };

  skills.forEach((s, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / skills.length;
    pos.set(s.id, { x: Math.cos(angle) * ring.rx, y: Math.sin(angle) * ring.ry });
  });

  const neighbours = (id: string) =>
    edges.flatMap((e) => (e.from === id ? [e.to] : e.to === id ? [e.from] : []));

  const barycenter = (ids: string[]): Point => {
    const pts = ids.map((id) => pos.get(id)).filter((p): p is Point => Boolean(p));
    if (pts.length === 0) return { x: 0, y: 0 };
    return {
      x: pts.reduce((s, p) => s + p.x, 0) / pts.length,
      y: pts.reduce((s, p) => s + p.y, 0) / pts.length,
    };
  };

  nodes
    .filter((n) => n.kind === "projet")
    .forEach((p, i) => {
      const c = barycenter(neighbours(p.id).filter((id) => skills.some((s) => s.id === id)));
      // léger décalage pour départager deux projets aux mêmes compétences
      pos.set(p.id, { x: c.x * 0.7 + (i % 2 ? 25 : -25), y: c.y * 0.7 + (i % 3) * 15 });
    });

  nodes
    .filter((n) => n.kind === "experience" || n.kind === "techno")
    .forEach((n) => {
      const c = barycenter(neighbours(n.id));
      pos.set(n.id, { x: c.x * 1.6, y: c.y * 1.6 });
    });

  return pos;
}

function fitToBox(raw: Map<string, Point>, box: LayoutBox): Map<string, Point> {
  const xs = [...raw.values()].map((p) => p.x);
  const ys = [...raw.values()].map((p) => p.y);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const w = box.width - box.marginX * 2;
  const h = box.height - box.marginY * 2;
  const out = new Map<string, Point>();
  raw.forEach((p, id) => {
    out.set(id, {
      x: box.marginX + (maxX === minX ? w / 2 : ((p.x - minX) / (maxX - minX)) * w),
      y: box.marginY + (maxY === minY ? h / 2 : ((p.y - minY) / (maxY - minY)) * h),
    });
  });
  return out;
}

/**
 * Écarte les nœuds trop proches (après la mise à l'échelle, qui peut les
 * tasser) : chaque paire sous `box.spacing` est repoussée, en restant dans le cadre.
 */
function separate(positions: Map<string, Point>, box: LayoutBox): Map<string, Point> {
  const ids = [...positions.keys()];
  const pts = ids.map((id) => ({ ...(positions.get(id) ?? { x: 0, y: 0 }) }));
  const clampX = (x: number) => Math.min(Math.max(x, box.marginX), box.width - box.marginX);
  const clampY = (y: number) => Math.min(Math.max(y, box.marginY), box.height - box.marginY);

  for (let iter = 0; iter < 200; iter++) {
    let moved = false;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[j].x - pts[i].x;
        const dy = pts[j].y - pts[i].y;
        const d = Math.hypot(dx, dy) || 1;
        if (d >= box.spacing) continue;
        const push = (box.spacing - d) / 2;
        const ux = dx / d;
        const uy = dy / d;
        pts[i] = { x: clampX(pts[i].x - ux * push), y: clampY(pts[i].y - uy * push) };
        pts[j] = { x: clampX(pts[j].x + ux * push), y: clampY(pts[j].y + uy * push) };
        moved = true;
      }
    }
    if (!moved) break;
  }

  return new Map(ids.map((id, i) => [id, pts[i]]));
}
