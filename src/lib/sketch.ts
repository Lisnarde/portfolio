// Géométrie « faite main » des croquis SVG : liens courbés, entourages au crayon.
// Tout est déterministe (même graine → même tracé), pour un rendu stable.

export interface Point {
  x: number;
  y: number;
}

/** Générateur pseudo-aléatoire (mulberry32) initialisé par une chaîne. */
export function seeded(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Lien légèrement courbé, comme tracé à main levée. `curve` : part de la longueur. */
export function curvedPath(a: Point, b: Point, curve: number, seed: string): string {
  const rand = seeded(seed);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const sign = rand() < 0.5 ? -1 : 1;
  const k = curve * (0.5 + rand() * 0.5) * sign;
  const cx = (a.x + b.x) / 2 - dy * k;
  const cy = (a.y + b.y) / 2 + dx * k;
  return `M${r1(a.x)} ${r1(a.y)} Q${r1(cx)} ${r1(cy)} ${r1(b.x)} ${r1(b.y)}`;
}

/**
 * Entourage au crayon : une ellipse irrégulière, qui dépasse son point de
 * départ sans se refermer proprement.
 */
export function pencilLoop(center: Point, rx: number, ry: number, seed: string): string {
  const rand = seeded(seed);
  const start = Math.PI * (0.6 + rand() * 0.6);
  const overshoot = 0.35 + rand() * 0.3;
  const steps = 8;
  const span = Math.PI * 2 + overshoot;
  const pts: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = start + span * t;
    const wobble = 1 + (rand() - 0.5) * 0.12;
    const drift = 1 + t * 0.08; // la fin du trait s'écarte un peu du début
    pts.push({
      x: center.x + Math.cos(angle) * rx * wobble * drift,
      y: center.y + Math.sin(angle) * ry * wobble * drift,
    });
  }
  return catmullRom(pts);
}

/** Courbe lisse passant par tous les points (Catmull-Rom → Bézier cubique). */
function catmullRom(pts: Point[]): string {
  let d = `M${r1(pts[0].x)} ${r1(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${r1(c1.x)} ${r1(c1.y)} ${r1(c2.x)} ${r1(c2.y)} ${r1(p2.x)} ${r1(p2.y)}`;
  }
  return d;
}
