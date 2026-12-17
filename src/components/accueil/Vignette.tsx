import type { ReactNode } from "react";
import { accueil, type WorkspaceId } from "@/data/site";
import { curvedPath, pencilLoop, type Point } from "@/lib/sketch";

/** Repère des vignettes : le SVG garde ce ratio, centré dans sa case. */
const W = 300;
const H = 140;

/** Petit croquis qui illustre un espace de travail sur sa carte de l'accueil. Décoratif. */
export function Vignette({ id }: { id: WorkspaceId }) {
  const dessin = dessins[id];
  if (!dessin) return null;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="block h-full w-full font-mono">
      {dessin()}
    </svg>
  );
}

const dessins: Partial<Record<WorkspaceId, () => ReactNode>> = {
  graphe: Graphe,
  projets: Projets,
  parcours: Parcours,
  "projet-pro": ProjetPro,
};

function Graphe() {
  const centre: Point = { x: 140, y: 74 };
  const autour: { p: Point; carre: boolean }[] = [
    { p: { x: 70, y: 24 }, carre: true },
    { p: { x: 225, y: 28 }, carre: false },
    { p: { x: 92, y: 124 }, carre: true },
    { p: { x: 212, y: 120 }, carre: false },
  ];
  return (
    <>
      {autour.map(({ p }, i) => (
        <path key={i} className="sketch-edge" d={curvedPath(centre, p, 0.08, `vignette-${i}`)} />
      ))}
      {autour.map(({ p, carre }, i) =>
        carre ? (
          <rect key={i} x={p.x - 9} y={p.y - 9} width={18} height={18} className="sketch-node" />
        ) : (
          <circle key={i} cx={p.x} cy={p.y} r={9} className="sketch-node" />
        ),
      )}
      <circle cx={centre.x} cy={centre.y} r={11} className="sketch-node-filled" />
      <path className="sketch-pencil" d={pencilLoop(centre, 24, 20, "vignette")} />
    </>
  );
}

function Projets() {
  return (
    <>
      <path className="sketch-edge" d="M62 24 L142 22 L140 94 L64 96 Z" />
      <path className="sketch-pencil" d="M78 76 L96 58 L110 70 L127 48" />
      <path className="sketch-edge" d="M74 116 L132 116" />
      <path className="sketch-edge" d="M166 27 L250 24 L252 92 L169 95 Z" />
      <path className="sketch-edge" d="M180 116 L240 116" />
    </>
  );
}

function Parcours() {
  const etapes = accueil.vignettes.parcours;
  const y = (i: number) => 26 + (i * 88) / Math.max(etapes.length - 1, 1);
  return (
    <>
      <path className="sketch-edge" d={`M112 12 L111 ${H - 8}`} />
      {etapes.map((label, i) => (
        <g key={label}>
          <circle cx={111.5} cy={y(i)} r={7} className={i === 1 ? "sketch-node" : "sketch-node-filled"} />
          <text x={128} y={y(i)} dominantBaseline="central" className="fill-foreground text-micro">
            {label}
          </text>
        </g>
      ))}
    </>
  );
}

function ProjetPro() {
  return (
    <>
      {accueil.vignettes.projetPro.map((item, i) => {
        const y = 32 + i * 50;
        return (
          <g key={item.label}>
            <rect x={70} y={y - 11} width={22} height={22} className="sketch-node" />
            {item.done && <path className="sketch-pencil" d={`M74 ${y} L80 ${y + 7} L90 ${y - 9}`} />}
            <text x={106} y={y} dominantBaseline="central" className="fill-foreground font-hand text-base">
              {item.label}
            </text>
          </g>
        );
      })}
    </>
  );
}
