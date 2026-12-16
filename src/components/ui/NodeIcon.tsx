import { cn } from "@/lib/cn";

export type NodeShape = "project" | "skill" | "experience" | "selection";

const shapes: Record<NodeShape, string> = {
  project: "size-3.5 rounded-full border-2",
  skill: "size-3.5 border-2",
  experience: "size-2.5 rounded-full border-2",
  selection: "h-3.5 w-5 rounded-full border-2",
};

interface NodeIconProps {
  shape: NodeShape;
  /** Plein (compétence choisie, expérience en cours). */
  filled?: boolean;
  /** Plus grand : à côté d'un titre (`size-4`). */
  large?: boolean;
  faded?: boolean;
}

/** Forme d'un nœud du graphe, en petit : projet (rond), compétence (carré), expérience (petit rond). */
export function NodeIcon({ shape, filled = false, large = false, faded = false }: NodeIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block shrink-0",
        shapes[shape],
        large && shape === "skill" && "size-4.5",
        shape === "selection" ? "border-accent" : faded ? "border-faded" : "border-foreground",
        filled && (faded ? "bg-faded" : "bg-foreground"),
      )}
    />
  );
}
