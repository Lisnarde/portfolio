"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { readSplitTokens } from "@/lib/themeTokens";
import { Splitter } from "./Splitter";

interface TileLayoutProps {
  /** Colonne principale, large. */
  main: ReactNode;
  /** Colonne latérale (détail), qui passe dessous quand la place manque. */
  side?: ReactNode;
  /** Bas de la colonne principale (projet précédent / suivant…). */
  footer?: ReactNode;
  /** `side` : la colonne principale se fait étroite (part 1) et le détail prend la grande part (φ). */
  emphasis?: "main" | "side";
  /**
   * Largeur de la colonne latérale choisie au séparateur (px), `null` = par défaut.
   * Avec `onSideWidthChange`, un séparateur déplaçable apparaît sur grand écran.
   */
  sideWidth?: number | null;
  onSideWidthChange?: (width: number | null) => void;
}

const column = "flex flex-col gap-tile lg:min-h-0 lg:overflow-y-auto";

/**
 * Mosaïque de panneaux posés sur le cadre, séparés par un écart fin.
 * Sur grand écran, elle tient dans la hauteur de l'écran : chaque colonne
 * défile à l'intérieur si son contenu déborde.
 */
export function TileLayout({ main, side, footer, emphasis = "main", sideWidth = null, onSideWidthChange }: TileLayoutProps) {
  const mainRef = useRef<HTMLElement | null>(null);
  const sideRef = useRef<HTMLDivElement | null>(null);
  const [bounds, setBounds] = useState<{ min: number; max: number } | null>(null);
  const resizable = Boolean(side && onSideWidthChange);

  const limits = () => {
    const t = readSplitTokens();
    const total = mainRef.current?.clientWidth ?? 0;
    const next = { min: t.sideMin, max: Math.max(t.sideMin, total - t.mainMin) };
    setBounds(next);
    return { ...next, step: t.step };
  };
  const clamp = (w: number, l: { min: number; max: number }) => Math.min(Math.max(w, l.min), l.max);

  const onDrag = (clientX: number) => {
    const el = mainRef.current;
    if (!el || !onSideWidthChange) return;
    const rect = el.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(el).paddingRight) || 0;
    onSideWidthChange(clamp(rect.right - padding - clientX, limits()));
  };
  const onStep = (direction: 1 | -1) => {
    if (!onSideWidthChange) return;
    const l = limits();
    const current = sideWidth ?? sideRef.current?.offsetWidth ?? l.min;
    onSideWidthChange(clamp(current + direction * l.step, l));
  };

  const sized = resizable && sideWidth !== null;
  const sideStyle = sized ? ({ "--tile-side-width": `${sideWidth}px` } as CSSProperties) : undefined;

  return (
    <main
      ref={mainRef}
      className={cn(
        "flex grow flex-wrap items-stretch gap-tile px-tile pb-tile md:pt-tile lg:min-h-0 lg:flex-nowrap",
        resizable && "lg:gap-0",
      )}
    >
      <div className={cn(column, emphasis === "side" ? "tile-side" : "tile-main", sized && "lg:tile-fill")}>
        {main}
        {footer}
      </div>
      {resizable && (
        <Splitter
          label="Largeur du panneau de détail"
          value={sideWidth ?? undefined}
          min={bounds?.min}
          max={bounds?.max}
          onDrag={onDrag}
          onStep={onStep}
          onReset={() => onSideWidthChange?.(null)}
          className="hidden lg:block"
        />
      )}
      {side && (
        <div
          ref={sideRef}
          style={sideStyle}
          className={cn(column, emphasis === "side" ? "tile-main" : "tile-side", sized && "lg:tile-sized")}
        >
          {side}
        </div>
      )}
    </main>
  );
}
