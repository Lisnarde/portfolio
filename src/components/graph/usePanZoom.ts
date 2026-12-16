"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { DRAG_THRESHOLD, IDENTITY, panBy, wheelFactor, zoomAt, ZOOM, type View } from "@/lib/panZoom";
import type { Point } from "@/lib/sketch";

/** Coordonnées écran → repère du SVG (viewBox). */
function toSvg(svg: SVGSVGElement, clientX: number, clientY: number): Point {
  const m = svg.getScreenCTM();
  if (!m) return { x: clientX, y: clientY };
  const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
  return { x: p.x, y: p.y };
}

interface Pointer {
  start: Point; // écran
  last: Point; // écran
}

/**
 * Glisser pour déplacer, molette ou pincement pour zoomer.
 * `wasDrag()` permet d'ignorer le clic qui termine un glissement.
 */
export function usePanZoom(svgRef: RefObject<SVGSVGElement | null>, enabled: boolean) {
  const [view, setView] = useState<View>(IDENTITY);
  const pointers = useRef(new Map<number, Pointer>());
  const dragged = useRef(false);

  // Molette : écouteur natif, car React l'enregistre en passif (pas de preventDefault).
  useEffect(() => {
    const svg = svgRef.current;
    if (!enabled || !svg) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = toSvg(svg, e.clientX, e.clientY);
      setView((v) => zoomAt(v, p, wheelFactor(e.deltaY)));
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, [svgRef, enabled]);

  const onPointerDown = useCallback((e: PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    if (pointers.current.size === 0) dragged.current = false;
    const p = { x: e.clientX, y: e.clientY };
    pointers.current.set(e.pointerId, { start: p, last: p });
  }, []);

  const onPointerMove = useCallback(
    (e: PointerEvent<SVGSVGElement>) => {
      const svg = svgRef.current;
      const current = pointers.current.get(e.pointerId);
      if (!svg || !current) return;
      const next = { x: e.clientX, y: e.clientY };

      if (!dragged.current) {
        if (Math.hypot(next.x - current.start.x, next.y - current.start.y) < DRAG_THRESHOLD) return;
        dragged.current = true;
        // capture seulement une fois le glissement commencé, pour ne pas voler les clics sur les nœuds
        svg.setPointerCapture(e.pointerId);
      }

      const all = [...pointers.current.entries()];
      if (all.length === 2) {
        // pincement : rapport des écarts entre les deux doigts
        const other = all.find(([id]) => id !== e.pointerId)?.[1];
        if (other) {
          const before = Math.hypot(current.last.x - other.last.x, current.last.y - other.last.y) || 1;
          const after = Math.hypot(next.x - other.last.x, next.y - other.last.y);
          const mid = toSvg(svg, (next.x + other.last.x) / 2, (next.y + other.last.y) / 2);
          setView((v) => zoomAt(v, mid, after / before));
        }
      } else {
        const a = toSvg(svg, current.last.x, current.last.y);
        const b = toSvg(svg, next.x, next.y);
        setView((v) => panBy(v, b.x - a.x, b.y - a.y));
      }
      pointers.current.set(e.pointerId, { ...current, last: next });
    },
    [svgRef],
  );

  const onPointerUp = useCallback((e: PointerEvent<SVGSVGElement>) => {
    pointers.current.delete(e.pointerId);
  }, []);

  const zoomBy = useCallback(
    (factor: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const box = svg.viewBox.baseVal;
      setView((v) => zoomAt(v, { x: box.x + box.width / 2, y: box.y + box.height / 2 }, factor));
    },
    [svgRef],
  );

  return {
    view,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
    zoomIn: () => zoomBy(ZOOM.step),
    zoomOut: () => zoomBy(1 / ZOOM.step),
    reset: () => setView(IDENTITY),
    wasDrag: () => dragged.current,
  };
}
