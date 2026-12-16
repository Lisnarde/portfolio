import { InfoList, TagList, type InfoItem } from "@/components/ui";
import type { Projet } from "@/data/types";
import { experienceDuProjet, typeProjet } from "@/lib/format";

/** Fiche « en bref » d'un projet : contexte, réalisé à, rôle, stack. */
export function ProjectInfos({ projet }: { projet: Projet }) {
  const experience = experienceDuProjet(projet);
  const items: InfoItem[] = [{ label: "contexte", value: typeProjet(projet) }];
  if (experience) items.push({ label: "réalisé à", value: experience.lieu });
  if (projet.role) items.push({ label: "rôle", value: projet.role });
  if (projet.stack.length > 0) items.push({ label: "stack", value: <TagList label="Technologies" tags={projet.stack} /> });
  return <InfoList items={items} />;
}
