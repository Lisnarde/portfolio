import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SelectableRowProps {
  title: string;
  /** Repère à gauche du titre (sigle du projet…). */
  leading?: ReactNode;
  /** Texte mono à droite du titre : « IUT · nov. 2026 ». */
  meta?: string;
  /** Texte sous le titre (phrase de lien avec une compétence). */
  description?: string;
  pressed: boolean;
  /** Hors de la sélection en cours : texte estompé. */
  faded?: boolean;
  /** Marges latérales : la ligne va d'un bord à l'autre du panneau, son contenu est en retrait. */
  padded?: boolean;
  onSelect: () => void;
}

const padding = "px-md";

/** Ligne de liste sélectionnable (vue liste du graphe, détail d'une compétence). */
export function SelectableRow({
  title,
  leading,
  meta,
  description,
  pressed,
  faded = false,
  padded = false,
  onSelect,
}: SelectableRowProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onSelect}
      className={cn(
        "grid w-full cursor-pointer grid-cols-[auto_1fr] items-center gap-x-sm gap-y-2xs border-b border-border py-sm text-left transition-colors rounded-theme hover:bg-selected-row",
        pressed ? "bg-selected-row" : "bg-transparent",
        faded ? "text-faded" : "text-foreground",
        padded && padding,
      )}
    >
      <span className="flex">{leading}</span>
      <span className="flex flex-wrap items-baseline justify-between gap-x-sm">
        <span className="text-base font-semibold">{title}</span>
        {meta && <span className={cn("font-mono text-caption", !faded && "text-muted")}>{meta}</span>}
      </span>
      {description && <span className="col-start-2 text-base">{description}</span>}
    </button>
  );
}

/** Ligne de liste non cliquable, même gabarit (expériences de la vue liste). */
export function ListRow({
  title,
  leading,
  meta,
  padded = false,
}: {
  title: string;
  leading?: ReactNode;
  meta?: string;
  padded?: boolean;
}) {
  return (
    <li className={cn("flex items-center gap-sm border-b border-border py-sm", padded && padding)}>
      {leading}
      <span className="flex grow flex-wrap items-baseline justify-between gap-x-sm">
        <span className="text-base">{title}</span>
        {meta && <span className="font-mono text-caption text-muted">{meta}</span>}
      </span>
    </li>
  );
}
