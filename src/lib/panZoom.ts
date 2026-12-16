import type { Point } from "./sketch";

/** Déplacement et zoom d'un dessin SVG : `translate(x y) scale(k)`. */
export interface View {
  x: number;
  y: number;
  k: number;
}

export const IDENTITY: View = { x: 0, y: 0, k: 1 };

/** Limites et pas du zoom (comportement, pas du style). */
export const ZOOM = { min: 0.6, max: 3, step: 1.3, wheelSensitivity: 0.0015 };

/** En dessous de ce déplacement (en px écran), un appui reste un clic. */
export const DRAG_THRESHOLD = 4;

const clampK = (k: number) => Math.min(Math.max(k, ZOOM.min), ZOOM.max);

/** Zoome d'un facteur en gardant le point `p` (repère du SVG) immobile à l'écran. */
export function zoomAt(v: View, p: Point, factor: number): View {
  const k = clampK(v.k * factor);
  const f = k / v.k;
  return { k, x: p.x - (p.x - v.x) * f, y: p.y - (p.y - v.y) * f };
}

export function panBy(v: View, dx: number, dy: number): View {
  return { ...v, x: v.x + dx, y: v.y + dy };
}

/** Facteur de zoom pour un cran de molette (deltaY négatif = zoom avant). */
export function wheelFactor(deltaY: number): number {
  return Math.exp(-deltaY * ZOOM.wheelSensitivity);
}

export const toTransform = (v: View) => `translate(${v.x} ${v.y}) scale(${v.k})`;
