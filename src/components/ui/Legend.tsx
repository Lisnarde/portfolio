import { NodeIcon, type NodeShape } from "./NodeIcon";

export type LegendShape = NodeShape;

const defaultItems: { shape: LegendShape; label: string }[] = [
  { shape: "project", label: "projet" },
  { shape: "skill", label: "compétence" },
  { shape: "experience", label: "expérience" },
  { shape: "selection", label: "sélection" },
];

/** Légende des croquis : projet (rond), compétence (carré), expérience (petit rond), sélection (ellipse). */
export function Legend({ items = defaultItems }: { items?: { shape: LegendShape; label: string }[] }) {
  return (
    <ul aria-label="Légende" className="m-0 flex list-none flex-wrap gap-x-md gap-y-2xs p-0 text-ui">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-xs">
          <NodeIcon shape={item.shape} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
