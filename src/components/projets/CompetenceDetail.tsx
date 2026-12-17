import { Eyebrow, Heading, Lead, NodeIcon, Pane, PaneBody, SectionLabel, SelectableRow } from "@/components/ui";
import { competences, getCompetence } from "@/data/competences";
import type { CompetenceId } from "@/data/types";
import { majuscule, metaProjet } from "@/lib/format";
import { compterProjets, projetsPourCompetence } from "@/lib/graph";
import { ProjectSigle } from "./ProjectSigle";

interface CompetenceDetailProps {
  id: CompetenceId;
  onSelectProjet: (slug: string) => void;
  grow?: boolean;
}

/** Panneau « détail — compétence » : les projets qui la mobilisent, avec la phrase de lien. */
export function CompetenceDetail({ id, onSelectProjet, grow = false }: CompetenceDetailProps) {
  const competence = getCompetence(id);
  const rang = competences.findIndex((c) => c.id === id) + 1;
  const projets = projetsPourCompetence(id);

  return (
    <Pane title="détail — compétence" grow={grow}>
      <PaneBody padding="lg" className="max-w-readable gap-lg">
        <div className="flex flex-col gap-xs">
          <div className="flex items-center gap-sm">
            <NodeIcon shape="skill" large />
            <Eyebrow items={["compétence BUT", `${rang} sur ${competences.length}`]} />
          </div>
          <Heading as="h3" size="lg">
            {majuscule(competence.label)}
          </Heading>
          <Lead>{competence.intitule}</Lead>
        </div>
        <div className="flex flex-col">
          <SectionLabel rule>Travaillée dans {compterProjets(projets.length)}</SectionLabel>
          {projets.map((p) => (
            <SelectableRow
              key={p.slug}
              leading={<ProjectSigle projet={p} />}
              title={p.nom}
              meta={metaProjet(p)}
              description={p.competences[id]}
              pressed={false}
              onSelect={() => onSelectProjet(p.slug)}
            />
          ))}
        </div>
      </PaneBody>
    </Pane>
  );
}
