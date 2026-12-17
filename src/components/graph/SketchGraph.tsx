"use client";

import type { Core } from "cytoscape";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ToolBar, ToolButton } from "@/components/ui";
import type { CompetenceId, GraphEdge, GraphNode, Selection } from "@/data/types";
import { cn } from "@/lib/cn";
import { compterProjets, voisins, type Graph } from "@/lib/graph";
import { computeLayout } from "@/lib/graphLayout";
import { toTransform } from "@/lib/panZoom";
import { withBasePath } from "@/lib/paths";
import { curvedPath, pencilLoop, type Point } from "@/lib/sketch";
import { readSketchTokens, type SketchTokens } from "@/lib/themeTokens";
import { GraphPlaceholder } from "./GraphPlaceholder";
import { usePanZoom } from "./usePanZoom";

/** Repère du dessin. Le SVG remplit son conteneur en gardant ce ratio (centré). */
const VIEWBOX = { width: 860, height: 560, marginX: 70, marginY: 50 };

export interface SketchGraphProps {
  graph: Graph;
  /** Le seul nœud entouré. */
  selection: Selection;
  onSelect: (selection: Selection) => void;
  /** Description textuelle de l'état affiché, pour les lecteurs d'écran. */
  description: string;
}

interface Layout {
  positions: Map<string, Point>;
  tokens: SketchTokens;
}

interface Ellipse {
  center: Point;
  rx: number;
  ry: number;
}

type EdgeState = "active" | "related" | "ghost";

/** Graphe façon croquis : positions calculées par Cytoscape, dessin en SVG, déplaçable et zoomable. */
export default function SketchGraph({
  graph,
  selection,
  onSelect,
  description,
}: SketchGraphProps) {
  const cyRef = useRef<Core | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const { view, handlers, zoomIn, zoomOut, reset, wasDrag } = usePanZoom(svgRef, layout !== null);

  useEffect(() => {
    const tokens = readSketchTokens();
    const { positions, cy } = computeLayout(graph.nodes, graph.edges, { ...VIEWBOX, spacing: tokens.nodeSpacing });
    cyRef.current = cy;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- calcul client unique, après montage
    setLayout({ positions, tokens });
    return () => {
      cy.destroy();
      cyRef.current = null;
    };
  }, [graph]);

  if (!layout) return <GraphPlaceholder />;

  const { positions, tokens: t } = layout;
  const pos = (id: string) => positions.get(id) ?? { x: 0, y: 0 };
  const labelOf = (id: string) => graph.nodes.find((n) => n.id === id)?.label ?? id;

  // Reste net : le nœud sélectionné et ses voisins directs. Le reste s'estompe.
  const selected = selection.id;
  const near = voisins(graph, selected);
  const isFaded = (n: GraphNode) => n.id !== selected && !near.has(n.id);

  const edgeState = (e: GraphEdge): EdgeState => {
    if (e.from === selected || e.to === selected) return "active";
    return near.has(e.from) || near.has(e.to) ? "related" : "ghost";
  };
  const edgesBy = (state: EdgeState) => graph.edges.filter((e) => edgeState(e) === state);
  const edgePath = (e: GraphEdge) => curvedPath(pos(e.from), pos(e.to), t.curve, e.from + e.to);

  const labelLeft = (n: GraphNode) =>
    labelOnLeft(
      pos(n.id),
      [...voisins(graph, n.id)].map(pos),
      n.label.length * t.charWidth + t.loopProject + t.labelGap / 2,
    );

  const selectionKey = `${selection.kind}-${selected}`;
  const skillLoop = selection.kind === "competence" ? skillEllipse(pos(selected), labelOf(selected), t) : null;
  const nbProjets = graph.nodes.filter((n) => n.kind === "projet" && near.has(n.id)).length;
  // Ce que la note manuscrite doit éviter : les nœuds et leurs étiquettes.
  const obstacles: Point[] = graph.nodes.flatMap((n) => {
    const p = pos(n.id);
    if (n.id === selected && n.kind === "projet") {
      const w = n.label.length * t.charWidth;
      const side = labelLeft(n) ? -1 : 1;
      return [p, { x: p.x + side * (t.loopProject + t.labelGap / 2 + w / 2), y: p.y }];
    }
    return [p, { x: p.x, y: p.y + t.labelGap * 1.5 }];
  });
  const guard = (action: () => void) => () => {
    if (!wasDrag()) action();
  };

  return (
    <div className="flex h-full flex-col">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
        role="group"
        aria-label={description}
        className="block min-h-0 w-full flex-1 cursor-grab touch-none font-mono select-none active:cursor-grabbing"
        {...handlers}
      >
        <g transform={toTransform(view)}>
          <g>
            {edgesBy("ghost").map((e) => (
              <path key={`${e.from}-${e.to}`} className="sketch-edge-ghost" d={edgePath(e)} />
            ))}
            {edgesBy("related").map((e) => (
              <path key={`${e.from}-${e.to}`} className="sketch-edge-dim" d={edgePath(e)} />
            ))}
          </g>
          <g key={`edges-${selectionKey}`}>
            {edgesBy("active").map((e) => (
              <path key={`${e.from}-${e.to}`} className="sketch-edge sketch-draw" pathLength={1} d={edgePath(e)}>
                {e.note && <title>{e.note}</title>}
              </path>
            ))}
          </g>

          {graph.nodes.map((n) => {
            const p = pos(n.id);
            const faded = isFaded(n);
            if (n.kind === "competence") {
              const isSel = n.id === selected;
              return (
                <Interactive
                  key={n.id}
                  label={`compétence ${n.label}`}
                  pressed={isSel}
                  faded={faded}
                  onActivate={guard(() => onSelect({ kind: "competence", id: n.id as CompetenceId }))}
                >
                  <rect
                    x={p.x - t.nodeSkill / 2}
                    y={p.y - t.nodeSkill / 2}
                    width={t.nodeSkill}
                    height={t.nodeSkill}
                    className={isSel ? "sketch-node-filled" : "sketch-node"}
                  />
                  <text
                    x={p.x}
                    y={p.y + t.nodeSkill / 2 + t.labelGap}
                    textAnchor="middle"
                    className={cn("sketch-label text-ui", isSel ? "fill-accent-ink font-semibold" : "fill-foreground")}
                  >
                    {n.label}
                  </text>
                </Interactive>
              );
            }
            if (n.kind === "projet") {
              const isSel = n.id === selected;
              const left = labelLeft(n);
              return (
                <Interactive
                  key={n.id}
                  label={`projet ${n.nom ?? n.label}`}
                  pressed={isSel}
                  faded={faded}
                  onActivate={guard(() => onSelect({ kind: "projet", id: n.id }))}
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={t.nodeProject}
                    className={isSel ? "sketch-node-selected" : "sketch-node-project"}
                  />
                  {n.miniature ? (
                    <Miniature
                      id={n.id}
                      center={p}
                      r={t.nodeProject}
                      href={withBasePath(n.miniature.src)}
                      entier={n.miniature.cadrage === "entier"}
                      selected={isSel}
                    />
                  ) : (
                    n.sigle && (
                      <text
                        x={p.x}
                        y={p.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        aria-hidden="true"
                        className="fill-foreground text-micro font-semibold"
                      >
                        {n.sigle}
                      </text>
                    )
                  )}
                  {isSel ? (
                    <text
                      x={left ? p.x - t.loopProject - t.labelGap / 2 : p.x + t.loopProject + t.labelGap / 2}
                      y={p.y}
                      textAnchor={left ? "end" : "start"}
                      dominantBaseline="middle"
                      className="sketch-label fill-foreground text-ui font-semibold"
                    >
                      {n.label}
                    </text>
                  ) : (
                    <text
                      x={p.x}
                      y={p.y + t.nodeProject + t.labelGap}
                      textAnchor="middle"
                      className="sketch-label fill-foreground text-ui"
                    >
                      {n.label}
                    </text>
                  )}
                </Interactive>
              );
            }
            return (
              <g key={n.id} className={cn(faded && "sketch-faded")}>
                <circle cx={p.x} cy={p.y} r={t.nodeExperience} className="sketch-node" />
                <text
                  x={p.x}
                  y={p.y + t.nodeExperience + t.labelGap}
                  textAnchor="middle"
                  className="sketch-label fill-foreground text-ui"
                >
                  {n.label}
                </text>
              </g>
            );
          })}

          <g key={`loops-${selectionKey}`} aria-hidden="true">
            {skillLoop ? (
              <>
                <path
                  className="sketch-pencil sketch-draw"
                  pathLength={1}
                  d={pencilLoop(skillLoop.center, skillLoop.rx, skillLoop.ry, selected)}
                />
                <Annotation loop={skillLoop} avoid={obstacles} tokens={t}>
                  {`${compterProjets(nbProjets)} !`}
                </Annotation>
              </>
            ) : (
              <path
                className="sketch-pencil sketch-draw"
                pathLength={1}
                d={pencilLoop(pos(selected), t.loopProject, t.loopProject, selected)}
              />
            )}
          </g>
        </g>
      </svg>

      <ToolBar label="Zoom du graphe">
        <ToolButton label="Zoomer" onClick={zoomIn}>
          +
        </ToolButton>
        <ToolButton label="Dézoomer" onClick={zoomOut}>
          −
        </ToolButton>
        <ToolButton label="Recentrer le graphe" onClick={reset}>
          recentrer
        </ToolButton>
      </ToolBar>
    </div>
  );
}

/**
 * Côté de l'étiquette du projet sélectionné : à l'opposé de ses voisins (pour
 * ne pas couper ses liens), sauf si elle sortirait du cadre de ce côté-là.
 */
function labelOnLeft(p: Point, neighbours: Point[], width: number): boolean {
  const fitsRight = p.x + width <= VIEWBOX.width;
  const fitsLeft = p.x - width >= 0;
  if (!fitsRight) return true;
  if (!fitsLeft) return false;
  const meanX = neighbours.length ? neighbours.reduce((s, q) => s + q.x, 0) / neighbours.length : 0;
  return meanX > p.x;
}

/**
 * Ellipse au plus juste autour d'une compétence et de son étiquette.
 * Une ellipse de demi-axes a·√2, b·√2 contient le rectangle a × b.
 */
function skillEllipse(p: Point, label: string, t: SketchTokens): Ellipse {
  const top = p.y - t.nodeSkill / 2;
  const bottom = p.y + t.nodeSkill / 2 + t.labelGap + t.loopPad / 3; // bas de l'étiquette
  const halfW = Math.max(label.length * t.charWidth, t.nodeSkill) / 2 + t.loopPad / 2;
  const halfH = (bottom - top) / 2 + t.loopPad / 2;
  return { center: { x: p.x, y: (top + bottom) / 2 }, rx: halfW * Math.SQRT2, ry: halfH * Math.SQRT2 };
}

interface MiniatureProps {
  id: string;
  center: Point;
  r: number;
  /** Chemin déjà préfixé par withBasePath. */
  href: string;
  /** Logo large : l'image entière tient dans le rond au lieu de le remplir. */
  entier: boolean;
  selected: boolean;
}

/** Miniature d'un projet, recadrée dans son rond ; le contour est redessiné par-dessus. */
function Miniature({ id, center, r, href, entier, selected }: MiniatureProps) {
  const clipId = `miniature-${id}`;
  // En entier, l'image tient dans un carré de 1,8 r : un logo jusqu'à ~2,5 fois plus large que haut reste dans le rond.
  const half = entier ? r * 0.9 : r;
  return (
    <>
      <clipPath id={clipId}>
        <circle cx={center.x} cy={center.y} r={r} />
      </clipPath>
      <image
        href={href}
        x={center.x - half}
        y={center.y - half}
        width={half * 2}
        height={half * 2}
        preserveAspectRatio={entier ? "xMidYMid meet" : "xMidYMid slice"}
        clipPath={`url(#${clipId})`}
        aria-hidden="true"
      />
      <circle cx={center.x} cy={center.y} r={r} className={selected ? "sketch-ring-selected" : "sketch-ring"} />
    </>
  );
}

interface InteractiveProps {
  label: string;
  pressed: boolean;
  faded: boolean;
  onActivate: () => void;
  children: ReactNode;
}

/** Nœud cliquable et atteignable au clavier (Entrée / Espace). */
function Interactive({ label, pressed, faded, onActivate, children }: InteractiveProps) {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onActivate();
    }
  };
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={pressed}
      onClick={onActivate}
      onKeyDown={onKeyDown}
      className={cn("sketch-interactive", faded && "sketch-faded")}
    >
      {children}
    </g>
  );
}

/**
 * Petite note manuscrite à côté de l'entourage : on essaie quatre places
 * et on garde la plus éloignée des autres nœuds.
 */
function Annotation({ loop, avoid, tokens: t, children }: { loop: Ellipse; avoid: Point[]; tokens: SketchTokens; children: string }) {
  const { center: c, rx, ry } = loop;
  const width = children.length * t.charWidth * 1.2; // Kalam est un peu plus large que la mono
  const candidates: Point[] = [
    { x: c.x - rx, y: c.y - ry - t.labelGap / 2 },
    { x: c.x + rx / 3, y: c.y - ry - t.labelGap / 2 },
    { x: c.x - rx, y: c.y + ry + t.labelGap * 1.5 },
    { x: c.x + rx / 3, y: c.y + ry + t.labelGap * 1.5 },
  ].filter((p) => p.x >= 0 && p.x + width <= VIEWBOX.width && p.y - t.labelGap >= 0 && p.y <= VIEWBOX.height);

  const clearance = (p: Point) => Math.min(...avoid.map((a) => Math.hypot(a.x - (p.x + width / 2), a.y - p.y)));
  const best = candidates.reduce<Point | null>((a, p) => (!a || clearance(p) > clearance(a) ? p : a), null);
  if (!best) return null;

  return (
    <text
      x={best.x}
      y={best.y}
      transform={`rotate(-4 ${best.x} ${best.y})`}
      className="sketch-label fill-accent-ink font-hand text-base"
    >
      {children}
    </text>
  );
}
