import { Sigle, type SigleSize } from "@/components/ui";
import type { Projet } from "@/data/types";
import { withBasePath } from "@/lib/paths";

/** Rond d'un projet : sa miniature si elle existe, sinon son sigle. */
export function ProjectSigle({ projet, size, faded }: { projet: Projet; size?: SigleSize; faded?: boolean }) {
  return (
    <Sigle
      sigle={projet.sigle}
      src={projet.miniature ? withBasePath(projet.miniature.src) : undefined}
      fit={projet.miniature?.cadrage === "entier" ? "contain" : "cover"}
      size={size}
      faded={faded}
    />
  );
}
