import { ButtonLink, Pane, PaneBody } from "@/components/ui";
import { majuscule } from "@/lib/format";
import type { CompetenceId, Projet } from "@/data/types";
import { CompetencesMobilisees } from "./CompetencesMobilisees";
import { ProjectHeader } from "./ProjectHeader";
import { ProjectInfos } from "./ProjectInfos";

interface ProjectDetailProps {
  projet: Projet;
  /** Rend les compétences cliquables (pour passer à leur détail). */
  onSelectCompetence?: (id: CompetenceId) => void;
  grow?: boolean;
}

/** Panneau « détail — projet » : le projet sélectionné dans le graphe ou la liste. */
export function ProjectDetail({ projet, onSelectCompetence, grow = false }: ProjectDetailProps) {
  const { prod, depot } = projet.liens;
  return (
    <Pane title="détail — projet" grow={grow}>
      <PaneBody padding="lg" className="gap-lg">
        <ProjectHeader projet={projet} />
        <ProjectInfos projet={projet} />
        <CompetencesMobilisees projet={projet} onSelectCompetence={onSelectCompetence} />
        <div className="flex flex-wrap gap-sm">
          <ButtonLink href={`/projets/${projet.slug}/`}>Voir le projet →</ButtonLink>
          {prod && (
            <ButtonLink href={prod.url} external variant="secondary">
              {majuscule(prod.label ?? "jouer en ligne")} ↗
            </ButtonLink>
          )}
          {depot && (
            <ButtonLink href={depot.url} external variant="secondary">
              {majuscule(depot.label ?? "code source")} ↗
            </ButtonLink>
          )}
        </div>
      </PaneBody>
    </Pane>
  );
}
