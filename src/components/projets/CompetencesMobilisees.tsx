import { NodeIcon, SectionLabel } from "@/components/ui";
import { getCompetence } from "@/data/competences";
import type { CompetenceId, Projet } from "@/data/types";
import { competencesDuProjet } from "@/lib/graph";

interface CompetencesMobiliseesProps {
  projet: Projet;
  /** Rend les compétences cliquables (pour passer à leur détail). */
  onSelectCompetence?: (id: CompetenceId) => void;
}

/** Les compétences BUT mobilisées par un projet, chacune avec sa justification. */
export function CompetencesMobilisees({ projet, onSelectCompetence }: CompetencesMobiliseesProps) {
  const ids = competencesDuProjet(projet);
  return (
    <div className="flex flex-col">
      <SectionLabel rule>Compétences mobilisées · {ids.length}</SectionLabel>
      <ul className="m-0 flex list-none flex-col divide-y divide-border p-0">
        {ids.map((id) => {
          const label = getCompetence(id).label;
          return (
            <li key={id} className="grid grid-cols-[auto_1fr] items-center gap-x-sm gap-y-xs py-md">
              <NodeIcon shape="skill" large />
              <span className="font-mono text-ui font-semibold">
                {onSelectCompetence ? (
                  <button
                    type="button"
                    onClick={() => onSelectCompetence(id)}
                    className="cursor-pointer underline decoration-border underline-offset-4 hover:text-accent-ink"
                  >
                    {label}
                  </button>
                ) : (
                  label
                )}
              </span>
              <p className="col-start-2 m-0 text-base">{projet.competences[id]}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
