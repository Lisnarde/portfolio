import type { ReactNode } from "react";

interface TileLayoutProps {
  /** Colonne principale, large. */
  main: ReactNode;
  /** Colonne latérale, qui passe dessous quand la place manque. */
  side?: ReactNode;
  /** Bande pleine largeur sous les deux colonnes (projet précédent / suivant…). */
  footer?: ReactNode;
}

/** Mosaïque de panneaux posés sur le cadre, séparés par un écart fin. */
export function TileLayout({ main, side, footer }: TileLayoutProps) {
  return (
    <main className="flex grow flex-wrap items-stretch gap-tile px-tile pb-tile md:pt-tile">
      <div className="tile-main flex flex-col gap-tile">{main}</div>
      {side && <div className="tile-side flex flex-col gap-tile">{side}</div>}
      {footer && <div className="basis-full">{footer}</div>}
    </main>
  );
}
