import type { Metadata } from "next";
import { CompetencesMobilisees } from "@/components/projets/CompetencesMobilisees";
import { ProjectCard } from "@/components/projets/ProjectCard";
import { ProjectHeader } from "@/components/projets/ProjectHeader";
import { ProjectInfos } from "@/components/projets/ProjectInfos";
import {
  BulletList,
  ButtonLink,
  Capture,
  Cell,
  Checklist,
  Eyebrow,
  FilterButton,
  FilterGroup,
  Heading,
  Lead,
  Legend,
  MonoLink,
  NodeIcon,
  Note,
  NoteGrid,
  Pager,
  Pane,
  PaneBody,
  PaneToolbar,
  RowHeader,
  Sigle,
  StatusBar,
  Table,
  TableHead,
  TableRow,
  Tag,
  TileLayout,
  ToggleGroup,
  Breadcrumb,
} from "@/components/ui";
import { getProjet } from "@/data/projets";

export const metadata: Metadata = {
  title: "Design system — Portfolio Bastien",
  description: "Tokens et composants du portfolio, tirés des maquettes style E.",
  robots: { index: false, follow: false },
};

const swatches = [
  { token: "frame", className: "bg-frame" },
  { token: "frame-text", className: "bg-frame-text" },
  { token: "search-bg", className: "bg-search-bg" },
  { token: "search-border", className: "bg-search-border" },
  { token: "surface", className: "bg-surface" },
  { token: "foreground", className: "bg-foreground" },
  { token: "muted", className: "bg-muted" },
  { token: "border", className: "bg-border" },
  { token: "selected-row", className: "bg-selected-row" },
  { token: "placeholder", className: "bg-placeholder" },
  { token: "faded", className: "bg-faded" },
  { token: "node-fill", className: "bg-node-fill" },
  { token: "strip", className: "bg-strip" },
  { token: "accent", className: "bg-accent" },
  { token: "accent-ink", className: "bg-accent-ink" },
];

const typeScale = [
  { token: "hero · 68", className: "text-hero font-bold" },
  { token: "display-lg · 48", className: "text-display-lg font-bold" },
  { token: "display · 40", className: "text-display font-bold" },
  { token: "title · 28", className: "text-title font-bold" },
  { token: "intro · 21", className: "text-intro" },
  { token: "lead-lg · 18", className: "text-lead-lg" },
  { token: "lead · 17", className: "text-lead" },
  { token: "body · 15", className: "text-body" },
  { token: "ui · 14 (mono)", className: "text-ui font-mono" },
  { token: "caption · 13 (mono)", className: "text-caption font-mono" },
  { token: "micro · 12 (mono)", className: "text-micro font-mono" },
];

const contextes = ["tous", "IUT", "alternance", "stage", "perso"];

export default function DesignSystemPage() {
  const tristik = getProjet("tristik");
  if (!tristik) throw new Error("Projet d'exemple manquant : tristik");

  return (
    <>
      <TileLayout
        main={
          <>
            <Pane title="design-system.md" variant="active">
              <PaneBody padding="lg">
                <Breadcrumb items={[{ label: "docs", href: "/" }, { label: "design-system" }]} />
                <Eyebrow items={["référence", "style E", "palette Ubuntu"]} />
                <Heading>Design system</Heading>
                <Lead>
                  Tokens et composants tirés des maquettes. Tout le style vit dans src/theme/, les composants
                  dans src/components/ui/.
                </Lead>
                <div className="flex flex-wrap gap-2">
                  <ButtonLink href="/">bouton principal →</ButtonLink>
                  <ButtonLink href="/" variant="secondary">
                    bouton secondaire
                  </ButtonLink>
                </div>
              </PaneBody>
            </Pane>

            <Pane title="couleurs.css">
              <ul className="m-0 grid list-none grid-cols-2 gap-2 p-4 sm:grid-cols-4">
                {swatches.map((s) => (
                  <li key={s.token} className="flex flex-col gap-1">
                    <span aria-hidden="true" className={`block h-10 border border-border ${s.className}`} />
                    <code className="font-mono text-caption">{s.token}</code>
                  </li>
                ))}
              </ul>
            </Pane>

            <Pane title="typo.css">
              <PaneBody>
                {typeScale.map((t) => (
                  <div key={t.token} className="flex flex-col">
                    <span className="font-mono text-caption text-muted">{t.token}</span>
                    <span className={t.className}>Salut, moi c&apos;est Bastien.</span>
                  </div>
                ))}
                <span className="font-hand text-lead text-accent-ink">4 projets ! (Kalam, annotations)</span>
              </PaneBody>
            </Pane>

            <Pane title="croquis.svg — compétence : collaborer" background="grid" grow>
              <PaneToolbar>
                <ToggleGroup
                  label="Affichage"
                  value="graphe"
                  options={[
                    { value: "graphe", label: "graphe" },
                    { value: "liste", label: "liste" },
                  ]}
                />
                <FilterGroup label="Filtrer par contexte">
                  {contextes.map((c) => (
                    <FilterButton key={c} pressed={c === "tous"}>
                      {c}
                    </FilterButton>
                  ))}
                </FilterGroup>
                <Legend />
              </PaneToolbar>
              <div className="flex flex-wrap items-center gap-4 p-4">
                <Sigle sigle="TT" />
                <Sigle sigle="TT" size="md" />
                <Sigle sigle="TT" size="lg" />
                <Sigle sigle="TT" size="xl" />
                <Sigle sigle="RO" faded />
                <NodeIcon shape="skill" large />
                <NodeIcon shape="skill" large filled />
                <NodeIcon shape="experience" />
                <NodeIcon shape="experience" filled />
                <Tag>react</Tag>
                <Tag tone="accent">imposé</Tag>
                <MonoLink href="/graphe/">ouvrir dans le graphe →</MonoLink>
              </div>
            </Pane>

            <Pane title="projets/ — vue liste">
              <Table caption="exemple de tableau · ligne sélectionnée surlignée">
                <TableHead columns={["nom", "contexte", "date", "compétences BUT", "stack"]} />
                <tbody>
                  <TableRow>
                    <RowHeader>Níðhöggr</RowHeader>
                    <Cell tone="muted">IUT</Cell>
                    <Cell tone="mono" nowrap>
                      [date]
                    </Cell>
                    <Cell tone="mono">[compétences]</Cell>
                    <Cell tone="mono-muted">[stack]</Cell>
                  </TableRow>
                  <TableRow selected>
                    <RowHeader selected>TrisTik</RowHeader>
                    <Cell tone="muted">IUT, groupe de 4</Cell>
                    <Cell tone="mono" nowrap>
                      nov. 2026
                    </Cell>
                    <Cell tone="mono">réaliser · collaborer</Cell>
                    <Cell tone="mono-muted">react · ts · canvas-2d</Cell>
                  </TableRow>
                </tbody>
              </Table>
            </Pane>

            <Pane title="capture.png">
              <Capture alt="capture de TrisTik" />
            </Pane>

            <Pane title="post-mortem.md">
              <NoteGrid>
                <Note title="ce qui a marché">[À compléter]</Note>
                <Note title="ce qui a coincé">[À compléter]</Note>
                <Note title="ce que j'en garde">[À compléter]</Note>
              </NoteGrid>
            </Pane>
          </>
        }
        side={
          <>
            <Pane title="détail — projet (en-tête, infos, compétences)">
              <PaneBody padding="lg" className="gap-7">
                <ProjectHeader projet={tristik} />
                <ProjectInfos projet={tristik} />
                <CompetencesMobilisees projet={tristik} />
                <div className="flex flex-wrap gap-2">
                  <ButtonLink href="/">voir le projet →</ButtonLink>
                  <ButtonLink href="https://github.com" external variant="secondary">
                    jouer en ligne ↗
                  </ButtonLink>
                </div>
              </PaneBody>
            </Pane>

            <Pane title="carte projet (galerie)">
              <div className="p-4">
                <ProjectCard projet={tristik} />
              </div>
            </Pane>

            <Pane title="construit.md">
              <BulletList items={["La grille infinie, avec zoom à la molette", "L'export et l'import d'une partie en JSON"]} />
            </Pane>

            <Pane title="TODO.md">
              <Checklist
                items={[
                  { label: "trouver une alternance", done: true },
                  { label: "valider le BUT informatique", done: false },
                ]}
              />
            </Pane>
          </>
        }
        footer={<Pager prev={{ href: "/", label: "Níðhöggr" }} next={{ href: "/", label: "AdvanGO Compta" }} />}
      />
      <StatusBar items={["design-system", "page de référence, non indexée"]} />
    </>
  );
}
