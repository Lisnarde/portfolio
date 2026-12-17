import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type PaneVariant = "default" | "active";
export type PaneBackground = "plain" | "grid";

interface PaneProps {
  /** Nom de fichier affiché dans la barre de titre : « ~/README.md », « post-mortem.md »… */
  title: ReactNode;
  /** `active` : panneau principal de la page (barre orange). */
  variant?: PaneVariant;
  /** `grid` : quadrillage des panneaux de croquis. */
  background?: PaneBackground;
  /** Le panneau prend la hauteur restante de sa colonne (et peut rétrécir en dessous de son contenu). */
  grow?: boolean;
  className?: string;
  children: ReactNode;
}

const titleVariants: Record<PaneVariant, string> = {
  default: "bg-strip text-strip-text font-normal",
  active: "bg-accent text-on-accent font-semibold",
};

const bodyBackgrounds: Record<PaneVariant, Record<PaneBackground, string>> = {
  default: { plain: "bg-surface", grid: "bg-sketch-grid" },
  active: { plain: "bg-surface", grid: "bg-sketch-grid" },
};

/** Fenêtre de la mosaïque : une barre de titre (h2) et un contenu. */
export function Pane({
  title,
  variant = "default",
  background = "plain",
  grow = false,
  className,
  children,
}: PaneProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "flex flex-col text-foreground",
        bodyBackgrounds[variant][background],
        grow && "grow lg:min-h-0",
        className,
      )}
    >
      <PaneTitle id={titleId} className={titleVariants[variant]}>
        {title}
      </PaneTitle>
      {children}
    </section>
  );
}

interface PaneTitleProps {
  id: string;
  className?: string;
  children: ReactNode;
}

function PaneTitle({ id, className, children }: PaneTitleProps) {
  return (
    <h2
      id={id}
      className={cn(
        "m-0 flex min-h-titlebar items-center px-md font-mono text-caption md:text-ui",
        className,
      )}
    >
      {children}
    </h2>
  );
}

interface PaneBodyProps {
  /** `sm` : panneaux latéraux, `md` : contenu courant, `lg` : README principal. */
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
}

const paddings: Record<NonNullable<PaneBodyProps["padding"]>, string> = {
  none: "",
  sm: "p-md",
  md: "p-md",
  lg: "p-md md:p-lg",
};

/** Contenu d'un panneau, avec un rythme vertical régulier. */
export function PaneBody({ padding = "md", className, children }: PaneBodyProps) {
  return <div className={cn("flex flex-col gap-md", paddings[padding], className)}>{children}</div>;
}

/** Barre d'outils sous la barre de titre (bascule, filtres, légende). */
export function PaneToolbar({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-lg gap-y-sm border-b border-border bg-surface px-md py-sm">
      {children}
    </div>
  );
}
