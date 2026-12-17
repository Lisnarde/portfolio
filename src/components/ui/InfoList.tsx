import type { ReactNode } from "react";

export interface InfoItem {
  label: string;
  value: ReactNode;
}

/** Fiche « étiquette → valeur » (contexte, réalisé à, rôle, stack). Les lignes sans valeur sont omises. */
export function InfoList({ items }: { items: InfoItem[] }) {
  return (
    <dl className="m-0 grid grid-cols-[auto_1fr] items-baseline gap-x-lg gap-y-sm">
      {items.map((item) => (
        <div key={item.label} className="contents">
          <dt className="font-mono text-caption text-muted">{item.label}</dt>
          <dd className="m-0 text-base">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
