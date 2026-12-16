import type { Metadata } from "next";
import { WorkspaceCard } from "@/components/accueil/WorkspaceCard";
import { ButtonLink, Capture, Heading, Lead, NodeIcon, Pane, SectionLabel, StatusBar, TileLayout } from "@/components/ui";
import { accueil, workspaces } from "@/data/site";
import { withBasePath } from "@/lib/paths";

const titre = "Bastien — portfolio BUT informatique";

export const metadata: Metadata = {
  title: titre,
  description: accueil.intro,
  openGraph: { title: titre, description: accueil.intro, type: "website", locale: "fr_FR" },
};

export default function AccueilPage() {
  const sections = workspaces.filter((ws) => ws.id !== "accueil");

  return (
    <>
      <TileLayout
        main={
          <>
            <Pane title="accueil" variant="active" grow>
              <div className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
                <div className="flex flex-col gap-8 p-5 md:flex-row md:items-start md:justify-between md:gap-12 md:p-10 lg:px-12">
                  <div className="flex max-w-readable flex-col gap-6">
                    <Heading size="hero">{accueil.titre}</Heading>
                    <Lead size="intro">{accueil.intro}</Lead>
                    <div className="flex flex-col gap-3">
                      <SectionLabel>en ce moment</SectionLabel>
                      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-lead">
                        {accueil.enCeMoment.map((item) => (
                          <li key={item.label} className="flex items-center gap-3">
                            <NodeIcon shape="project" filled={item.enCours} />
                            <span className="sr-only">{item.enCours ? "en cours : " : "ensuite : "}</span>
                            {item.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <ButtonLink href="/graphe/">explorer le graphe →</ButtonLink>
                      {accueil.cv && (
                        <ButtonLink href={encodeURI(withBasePath(accueil.cv))} download variant="secondary">
                          télécharger mon CV (PDF)
                        </ButtonLink>
                      )}
                    </div>
                  </div>
                  <div className="hidden shrink-0 md:block md:w-photo">
                    <Capture
                      ratio="photo"
                      src={accueil.photo ? withBasePath(accueil.photo.src) : undefined}
                      alt={accueil.photo?.alt ?? "photo de Bastien"}
                      placeholder="photo"
                      priority
                    />
                  </div>
                </div>
              </div>
            </Pane>
            <nav aria-label="Sections du site">
              <ul className="m-0 grid list-none grid-cols-1 gap-tile p-0 sm:grid-cols-2 lg:grid-cols-4">
                {sections.map((ws) => (
                  <li key={ws.id}>
                    <WorkspaceCard workspace={ws} />
                  </li>
                ))}
              </ul>
            </nav>
          </>
        }
      />
      <StatusBar items={["accueil", "ctrl+k pour chercher partout"]} />
    </>
  );
}
