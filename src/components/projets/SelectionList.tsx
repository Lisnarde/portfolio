import { ListRow, NodeIcon, SectionLabel, SelectableRow, SkillTile } from "@/components/ui";
import { competences } from "@/data/competences";
import { experiences } from "@/data/parcours";
import { projets } from "@/data/projets";
import type { Selection } from "@/data/types";
import { metaExperience, metaProjet } from "@/lib/format";
import { compterProjets, projetsPourCompetence } from "@/lib/graph";
import { ProjectSigle } from "./ProjectSigle";

interface SelectionListProps {
  selection: Selection;
  onSelect: (selection: Selection) => void;
}

const sectionTitle = "px-md pt-lg pb-sm";

/**
 * Vue liste du graphe : compétences, projets et expériences en HTML simple,
 * sélectionnables au clavier. Quand une compétence est choisie, les projets
 * qui ne la mobilisent pas sont estompés (comme dans le graphe).
 */
export function SelectionList({ selection, onSelect }: SelectionListProps) {
  const projetsLies =
    selection.kind === "competence" ? new Set(projetsPourCompetence(selection.id).map((p) => p.slug)) : null;

  return (
    <div className="flex flex-col pb-md">
      <div className={sectionTitle}>
        <SectionLabel>Compétences BUT · {competences.length}</SectionLabel>
      </div>
      <div className="grid grid-cols-2 gap-xs px-md">
        {competences.map((c) => {
          const n = projetsPourCompetence(c.id).length;
          return (
            <SkillTile
              key={c.id}
              label={c.label}
              count={n}
              countLabel={compterProjets(n)}
              pressed={selection.kind === "competence" && selection.id === c.id}
              onSelect={() => onSelect({ kind: "competence", id: c.id })}
            />
          );
        })}
      </div>

      <div className={sectionTitle}>
        <SectionLabel>Projets · {projets.length}</SectionLabel>
      </div>
      <div className="border-t border-border">
        {projets.map((p) => {
          const faded = projetsLies ? !projetsLies.has(p.slug) : false;
          return (
            <SelectableRow
              key={p.slug}
              padded
              leading={<ProjectSigle projet={p} faded={faded} />}
              title={p.nom}
              meta={metaProjet(p)}
              pressed={selection.kind === "projet" && selection.id === p.slug}
              faded={faded}
              onSelect={() => onSelect({ kind: "projet", id: p.slug })}
            />
          );
        })}
      </div>

      <div className={sectionTitle}>
        <SectionLabel>Expériences · {experiences.length}</SectionLabel>
      </div>
      <ul className="m-0 list-none border-t border-border p-0">
        {experiences.map((e) => (
          <ListRow key={e.id} padded leading={<NodeIcon shape="experience" />} title={e.lieu} meta={metaExperience(e)} />
        ))}
      </ul>

      <p className="m-0 px-md pt-md text-muted md:hidden">Touche un élément pour voir son détail.</p>
    </div>
  );
}
