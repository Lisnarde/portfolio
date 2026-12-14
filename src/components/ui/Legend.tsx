import { cn } from "@/lib/cn";

export type LegendShape = "project" | "skill" | "selection";

const shapes: Record<LegendShape, string> = {
  project: "size-2.5 rounded-full border-2 border-foreground",
  skill: "size-2.5 border-2 border-foreground",
  selection: "h-3 w-4.5 rounded-full border-2 border-accent",
};

const defaultItems: { shape: LegendShape; label: string }[] = [
  { shape: "project", label: "projet" },
  { shape: "skill", label: "compétence" },
  { shape: "selection", label: "sélection" },
];

/** Légende des croquis : projet (rond), compétence (carré), sélection (ellipse). */
export function Legend({ items = defaultItems }: { items?: { shape: LegendShape; label: string }[] }) {
  return (
    <ul aria-label="Légende" className="m-0 flex list-none gap-4 p-0 text-caption text-muted md:ml-auto">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          <span aria-hidden="true" className={cn("inline-block", shapes[item.shape])} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
