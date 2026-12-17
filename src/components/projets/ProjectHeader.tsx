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
    <div className={cn("grid grid-cols-[auto_1fr] items-start gap-x-md", page ? "md:gap-x-lg" : "md:gap-x-md")}>
      <ProjectSigle projet={projet} size={page ? "xl" : "lg"} />
      <div className="flex min-w-0 flex-col gap-xs">
        <Eyebrow items={[projet.type, contexteProjet(projet), formatPeriode(projet)]} />
        <Heading as={page ? "h1" : "h3"} size={page ? "xl" : "lg"}>
          {projet.nom}
        </Heading>
      </div>
      <div className="col-span-2 mt-xs flex flex-col gap-md md:col-span-1 md:col-start-2">
        <Lead>{projet.resume}</Lead>
        {children}
      </div>
    </div>
  );
}
