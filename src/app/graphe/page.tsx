import type { Metadata } from "next";
import { GraphExplorer } from "@/components/graph/GraphExplorer";
import { workspaces } from "@/data/site";

const titre = "Graphe des projets et compétences — Bastien";
const description = workspaces.find((ws) => ws.id === "graphe")?.description ?? "";

export const metadata: Metadata = {
  title: titre,
  description,
  openGraph: { title: titre, description, type: "website", locale: "fr_FR" },
};

export default function GraphePage() {
  // Le graphe n'a pas de titre visible : le h1 reste pour les lecteurs d'écran et le référencement.
  return <GraphExplorer heading={<h1 className="sr-only">Mes projets et compétences, reliés entre eux</h1>} />;
}
