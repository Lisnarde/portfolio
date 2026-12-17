import { Fragment } from "react";
import { site } from "@/data/site";

interface StatusBarProps {
  /** Contexte de la page puis aide clavier : « collaborer ▸ 4 projets », « ↑ ↓ pour naviguer »… */
  items: string[];
}

/** Barre d'état en bas de page, sur le cadre. */
export function StatusBar({ items }: StatusBarProps) {
  return (
    <footer className="flex min-h-titlebar flex-wrap items-center gap-x-md px-sm font-mono text-caption text-frame-text">
      {items.map((item, i) => (
        <Fragment key={item}>
          {i > 0 && (
            <span aria-hidden="true" className="max-md:hidden">
              │
            </span>
          )}
          <span className={i > 0 ? "max-md:hidden" : undefined}>{item}</span>
        </Fragment>
      ))}
      <span className="ml-auto">maj. {site.updatedAt}</span>
    </footer>
  );
}
