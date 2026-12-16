import Link from "next/link";
import { workspaceLabel, type Workspace } from "@/data/site";
import { Vignette } from "./Vignette";

/** Carte d'un espace de travail sur l'accueil : barre de titre, croquis, une phrase. Toute la carte est un lien. */
export function WorkspaceCard({ workspace }: { workspace: Workspace }) {
  return (
    <Link
      href={workspace.href}
      className="group flex h-full flex-col bg-surface text-foreground no-underline"
    >
      <h2 className="m-0 flex min-h-titlebar items-center justify-between bg-strip px-3 font-mono text-caption font-normal text-strip-text transition-colors group-hover:bg-accent group-hover:text-on-accent md:text-ui">
        {workspaceLabel(workspace)}
        <span aria-hidden="true">→</span>
      </h2>
      <div className="h-vignette bg-sketch-grid px-3 py-2">
        <Vignette id={workspace.id} />
      </div>
      <p className="m-0 px-4 py-4 text-lead md:px-5">{workspace.description}</p>
    </Link>
  );
}
