import { cn } from "@/lib/cn";
import { NodeIcon } from "./NodeIcon";

interface SkillTileProps {
  label: string;
  /** Nombre de projets qui mobilisent la compétence (un petit carré par projet). */
  count: number;
  /** Texte du compteur : « 3 projets ». */
  countLabel: string;
  pressed: boolean;
  faded?: boolean;
  onSelect: () => void;
}

/** Tuile de compétence de la vue liste : carré, nom, et un petit carré par projet. */
export function SkillTile({ label, count, countLabel, pressed, faded = false, onSelect }: SkillTileProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onSelect}
      className={cn(
        "flex w-full cursor-pointer flex-col gap-2.5 border p-3.5 text-left rounded-theme transition-colors md:p-4",
        pressed
          ? "border-accent bg-selected-row outline outline-1 -outline-offset-2 outline-accent"
          : "border-border bg-transparent hover:border-foreground",
        faded && !pressed ? "text-faded" : "text-foreground",
      )}
    >
      <span className="flex items-center gap-3 font-mono text-ui font-bold">
        <NodeIcon shape="skill" large filled={pressed} faded={faded && !pressed} />
        {label}
      </span>
      <span className="flex items-center gap-2.5">
        <span aria-hidden="true" className="flex gap-1">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className={cn("size-2.5", pressed ? "bg-foreground" : faded ? "bg-faded" : "bg-strip")} />
          ))}
        </span>
        <span className="font-mono text-caption max-md:sr-only">{countLabel}</span>
      </span>
    </button>
  );
}
