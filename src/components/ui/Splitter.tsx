"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

interface SplitterProps {
  label: string;
  /** Largeur actuelle de la colonne pilotée, en px (pour les lecteurs d'écran). */
  value?: number;
  min?: number;
  max?: number;
  /** Position du curseur pendant le glissement (coordonnée X écran). */
  onDrag: (clientX: number) => void;
  /** Flèches du clavier : +1 élargit la colonne pilotée, -1 la rétrécit. */
  onStep: (direction: 1 | -1) => void;
  /** Double-clic : retour à la largeur par défaut. */
  onReset: () => void;
  className?: string;
}

/** Séparateur vertical déplaçable entre deux colonnes (souris, doigt ou clavier). */
export function Splitter({ label, value, min, max, onDrag, onStep, onReset, className }: SplitterProps) {
  const dragging = useRef(false);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.preventDefault();
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) onDrag(e.clientX);
  };
  const stop = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") onStep(1);
    else if (e.key === "ArrowRight") onStep(-1);
    else if (e.key === "Home" || e.key === "Escape") onReset();
    else return;
    e.preventDefault();
  };

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={value === undefined ? undefined : Math.round(value)}
      aria-valuemin={min === undefined ? undefined : Math.round(min)}
      aria-valuemax={max === undefined ? undefined : Math.round(max)}
      tabIndex={0}
      title={`${label} (double-clic : taille par défaut)`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      onDoubleClick={onReset}
      onKeyDown={onKeyDown}
      className={cn(
        // la zone de prise déborde de part et d'autre du trait de 4 px
        "relative w-tile shrink-0 cursor-col-resize touch-none bg-frame transition-colors hover:bg-accent focus-visible:bg-accent",
        "before:absolute before:inset-y-0 before:-inset-x-1.5",
        className,
      )}
    />
  );
}
