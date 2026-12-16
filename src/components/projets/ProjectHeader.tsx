import type { ReactNode } from "react";
import { Eyebrow, Heading, Lead } from "@/components/ui";
import type { Projet } from "@/data/types";
import { cn } from "@/lib/cn";
import { contexteProjet, formatPeriode } from "@/lib/format";
import { ProjectSigle } from "./ProjectSigle";

interface ProjectHeaderProps {
  projet: Projet;
  /** `panel` : panneau de détail (h3). `page` : en-tête de la page projet (h1). */
  variant?: "panel" | "page";
  /** Sous le chapeau : boutons « jouer en ligne », « dépôt »… */
  children?: ReactNode;
}

/** En-tête de projet : rond avec sigle, contexte, nom et résumé. */
export function ProjectHeader({ projet, variant = "panel", children }: ProjectHeaderProps) {
  const page = variant === "page";
  return (
    <div className={cn("grid grid-cols-[auto_1fr] items-start gap-x-4", page ? "md:gap-x-8" : "md:gap-x-6")}>
      <ProjectSigle projet={projet} size={page ? "xl" : "lg"} />
      <div className="flex min-w-0 flex-col gap-1.5">
        <Eyebrow items={[projet.type, contexteProjet(projet), formatPeriode(projet)]} />
        <Heading as={page ? "h1" : "h3"} size={page ? "display-lg" : "display"}>
          {projet.nom}
        </Heading>
      </div>
      <div className="col-span-2 mt-2 flex flex-col gap-4 md:col-span-1 md:col-start-2">
        <Lead size="lg">{projet.resume}</Lead>
        {children}
      </div>
    </div>
  );
}
