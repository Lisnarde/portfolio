import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type PaneVariant = "default" | "active" | "terminal";
export type PaneBackground = "plain" | "grid";

interface PaneProps {
  /** Nom de fichier affiché dans la barre de titre : « ~/README.md », « terminal »… */
  title: ReactNode;
  /** `active` : panneau principal de la page (barre orange). */
  variant?: PaneVariant;
  /** `grid` : quadrillage des panneaux de croquis. */
  background?: PaneBackground;
  /** Le panneau prend la hauteur restante de sa colonne. */
  grow?: boolean;
  className?: string;
  children: ReactNode;
}

const titleVariants: Record<PaneVariant, string> = {
  default: "bg-strip text-strip-text font-normal",
  active: "bg-accent text-on-accent font-bold",
  terminal: "bg-strip text-strip-text font-normal",
};

const bodyBackgrounds: Record<PaneVariant, Record<PaneBackground, string>> = {
  default: { plain: "bg-surface", grid: "bg-sketch-grid" },
  active: { plain: "bg-surface", grid: "bg-sketch-grid" },
  terminal: { plain: "bg-terminal-bg", grid: "bg-terminal-bg" },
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
        grow && "grow",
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
        "m-0 flex min-h-titlebar items-center px-3 font-mono text-caption md:text-ui",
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
  sm: "p-4",
  md: "p-4 md:p-5",
  lg: "p-4 md:px-7 md:py-6",
};

/** Contenu d'un panneau, avec un rythme vertical régulier. */
export function PaneBody({ padding = "md", className, children }: PaneBodyProps) {
  return <div className={cn("flex flex-col gap-4", paddings[padding], className)}>{children}</div>;
}

/** Barre d'outils sous la barre de titre (bascule, filtres, légende). */
export function PaneToolbar({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-border bg-surface px-3 py-3 md:px-4">
      {children}
    </div>
  );
}
