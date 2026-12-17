import Link from "next/link";
import { Capture, NodeIcon, Tag } from "@/components/ui";
import { getCompetence } from "@/data/competences";
import type { Projet } from "@/data/types";
import { metaProjet } from "@/lib/format";
import { competencesDuProjet } from "@/lib/graph";
import { withBasePath } from "@/lib/paths";
import { ProjectSigle } from "./ProjectSigle";

/** Carte de la galerie des projets : capture, nom, contexte, résumé et compétences. Toute la carte est un lien. */
export function ProjectCard({ projet }: { projet: Projet }) {
  return (
    <Link
      href={`/projets/${projet.slug}/`}
      className="flex h-full flex-col border border-border bg-surface text-foreground no-underline transition-colors hover:border-foreground"
    >
      <Capture
        ratio="card"
        src={projet.capture ? withBasePath(projet.capture.src) : undefined}
        alt={projet.capture?.alt ?? `capture de ${projet.nom}`}
        placeholder="capture"
      />
      <div className="flex flex-col gap-sm p-md">
        <div className="flex flex-wrap items-center gap-sm">
          <ProjectSigle projet={projet} size="md" />
          <h3 className="m-0 text-lg font-semibold">{projet.nom}</h3>
          {projet.imposeParIUT && <Tag tone="accent">imposé</Tag>}
        </div>
        <p className="m-0 font-mono text-caption text-muted">{metaProjet(projet)}</p>
        <p className="m-0 text-base">{projet.resume}</p>
        <ul aria-label="Compétences BUT" className="m-0 flex list-none flex-wrap gap-x-md gap-y-2xs p-0 font-mono text-caption">
          {competencesDuProjet(projet).map((id) => (
            <li key={id} className="flex items-center gap-xs">
              <NodeIcon shape="skill" />
              {getCompetence(id).label}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
