import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Tableau de données : défile horizontalement s'il est trop large. */
export function Table({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-body">
        <caption className="px-3 pt-3.5 pb-1.5 text-left font-mono text-caption text-muted">{caption}</caption>
        {children}
      </table>
    </div>
  );
}

/** En-têtes de colonnes, en mono discret. */
export function TableHead({ columns }: { columns: string[] }) {
  return (
    <thead>
      <tr className="font-mono text-caption text-muted">
        {columns.map((col) => (
          <th key={col} scope="col" className="px-3 py-2 text-left font-normal">
            {col}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export function TableRow({ selected = false, children }: { selected?: boolean; children: ReactNode }) {
  return (
    <tr aria-current={selected || undefined} className={cn("border-t border-border", selected && "bg-selected-row")}>
      {children}
    </tr>
  );
}

/** Première cellule d'une ligne : le nom, en gras ; « ▸ » si la ligne est sélectionnée. */
export function RowHeader({ selected = false, children }: { selected?: boolean; children: ReactNode }) {
  return (
    <th scope="row" className="px-3 py-3.5 text-left font-bold whitespace-nowrap">
      {selected && (
        <span aria-hidden="true" className="text-accent-ink">
          ▸{" "}
        </span>
      )}
      {children}
    </th>
  );
}

type CellTone = "text" | "muted" | "mono" | "mono-muted";

const cellTones: Record<CellTone, string> = {
  text: "",
  muted: "text-muted",
  mono: "font-mono text-ui",
  "mono-muted": "font-mono text-ui text-muted",
};

export function Cell({ tone = "text", nowrap = false, children }: { tone?: CellTone; nowrap?: boolean; children: ReactNode }) {
  return <td className={cn("px-3 py-3.5", cellTones[tone], nowrap && "whitespace-nowrap")}>{children}</td>;
}
