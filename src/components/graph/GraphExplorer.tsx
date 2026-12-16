"use client";

import dynamic from "next/dynamic";
import { useMemo, useState, type ReactNode } from "react";
import { CompetenceDetail } from "@/components/projets/CompetenceDetail";
import { ProjectDetail } from "@/components/projets/ProjectDetail";
import { SelectionList } from "@/components/projets/SelectionList";
import { Legend, Pane, PaneToolbar, StatusBar, TileLayout, ToggleGroup } from "@/components/ui";
import { getCompetence } from "@/data/competences";
import { getProjet } from "@/data/projets";
import { graphe } from "@/data/site";
import type { Selection } from "@/data/types";
import { cn } from "@/lib/cn";
import { buildGraph, competencesDuProjet, compterLiens, compterProjets, projetsPourCompetence, voisins } from "@/lib/graph";
import { desktopQuery } from "@/lib/themeTokens";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { GraphPlaceholder } from "./GraphPlaceholder";

const SketchGraph = dynamic(() => import("./SketchGraph"), {
  ssr: false,
  loading: () => <GraphPlaceholder />,
});

type Vue = "graphe" | "liste";

/** Page « 2 graphe » : graphe (ou liste) à gauche, détail du nœud sélectionné à droite. */
export function GraphExplorer({ heading }: { heading: ReactNode }) {
  const [selection, setSelection] = useState<Selection>(graphe.selectionParDefaut);
  const [vueChoisie, setVueChoisie] = useState<Vue | null>(null);
  // Largeur du détail choisie au séparateur ; changer de vue remet la largeur par défaut.
  const [sideWidth, setSideWidth] = useState<number | null>(null);
  const changerVue = (v: Vue) => {
    setVueChoisie(v);
    setSideWidth(null);
  };
  const isDesktop = useMediaQuery(desktopQuery);
  const graph = useMemo(() => buildGraph(), []);

  // Sans choix explicite : graphe sur bureau, liste sur mobile (CSS tant que la largeur est inconnue).
  const vue: Vue | null = vueChoisie ?? (isDesktop === null ? null : isDesktop ? "graphe" : "liste");

  const projet = selection.kind === "projet" ? getProjet(selection.id) : undefined;
  const label = projet ? projet.nomCourt : selection.kind === "competence" ? getCompetence(selection.id).label : selection.id;
  const resume =
    selection.kind === "competence"
      ? `${label} ▸ ${compterProjets(projetsPourCompetence(selection.id).length)}`
      : `${label} ▸ ${compterLiens(voisins(graph, selection.id).size)}`;
  const description = projet
    ? `Croquis du graphe : le projet ${projet.nom} est sélectionné, relié à ${competencesDuProjet(projet)
        .map((id) => getCompetence(id).label)
        .join(", ")}.`
    : `Croquis du graphe : la compétence ${label} est sélectionnée, reliée à ${
        selection.kind === "competence"
          ? projetsPourCompetence(selection.id)
              .map((p) => p.nom)
              .join(", ")
          : ""
      }.`;

  const enGraphe = cn(vue === "liste" && "hidden", vue === null && "max-md:hidden");

  return (
    <>
      <TileLayout
        emphasis={vue === "liste" ? "side" : "main"}
        sideWidth={sideWidth}
        onSideWidthChange={setSideWidth}
        main={
          <>
            {heading}
            <Pane
              title={vue === "liste" ? "graphe — vue liste" : `graphe.svg — ${label}`}
              variant="active"
              background="grid"
              grow
            >
              <PaneToolbar>
                <ToggleGroup
                  label="Affichage"
                  value={vue ?? "graphe"}
                  onChange={changerVue}
                  stretch
                  options={[
                    { value: "graphe", label: "graphe" },
                    { value: "liste", label: "liste" },
                  ]}
                />
                <p className={cn("m-0 text-muted max-lg:hidden", enGraphe)}>Clique sur un projet ou une compétence.</p>
                <div className={cn("md:ml-auto", enGraphe)}>
                  <Legend />
                </div>
              </PaneToolbar>

              <div className={cn("aspect-graph lg:aspect-auto lg:min-h-0 lg:flex-1", enGraphe)}>
                {vue === "graphe" ? (
                  <SketchGraph graph={graph} selection={selection} onSelect={setSelection} description={description} />
                ) : (
                  <GraphPlaceholder />
                )}
              </div>

              <div
                className={cn(
                  "bg-surface lg:min-h-0 lg:flex-1 lg:overflow-y-auto",
                  vue === "graphe" && "hidden",
                  vue === null && "md:hidden",
                )}
              >
                <SelectionList selection={selection} onSelect={setSelection} />
              </div>
            </Pane>
          </>
        }
        side={
          projet ? (
            <ProjectDetail
              projet={projet}
              grow
              onSelectCompetence={(id) => setSelection({ kind: "competence", id })}
            />
          ) : selection.kind === "competence" ? (
            <CompetenceDetail id={selection.id} onSelectProjet={(id) => setSelection({ kind: "projet", id })} grow />
          ) : null
        }
      />
      <StatusBar
        items={
          vue === "liste"
            ? [resume, "tab pour parcourir, entrée pour choisir"]
            : [resume, "glisser pour déplacer, molette pour zoomer", "tout le graphe existe en vue liste"]
        }
      />
    </>
  );
}
