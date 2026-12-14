import type { Metadata } from "next";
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
  MdSection,
  MonoLink,
  Note,
  NoteGrid,
  Pager,
  Pane,
  PaneBody,
  PaneToolbar,
  RowHeader,
  StatusBar,
  Table,
  TableHead,
  TableRow,
  TagList,
  Terminal,
  TileLayout,
  ToggleGroup,
  Breadcrumb,
} from "@/components/ui";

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
  { token: "strip", className: "bg-strip" },
  { token: "accent", className: "bg-accent" },
  { token: "accent-ink", className: "bg-accent-ink" },
  { token: "terminal-bg", className: "bg-terminal-bg" },
  { token: "terminal-prompt", className: "bg-terminal-prompt" },
  { token: "terminal-hash", className: "bg-terminal-hash" },
];

const typeScale = [
  { token: "display-lg · 48", className: "text-display-lg font-bold" },
  { token: "display · 40", className: "text-display font-bold" },
  { token: "title · 28", className: "text-title font-bold" },
  { token: "lead-lg · 18", className: "text-lead-lg" },
  { token: "lead · 17", className: "text-lead" },
  { token: "body · 15", className: "text-body" },
  { token: "ui · 14 (mono)", className: "text-ui font-mono" },
  { token: "caption · 13 (mono)", className: "text-caption font-mono" },
  { token: "micro · 12 (mono)", className: "text-micro font-mono" },
];

const competences = ["toutes", "réaliser", "optimiser", "administrer", "gérer", "conduire", "collaborer"];

export default function DesignSystemPage() {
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
                <FilterGroup label="Filtrer par compétence">
                  {competences.map((c) => (
                    <FilterButton key={c} pressed={c === "collaborer"}>
                      {c}
                    </FilterButton>
                  ))}
                </FilterGroup>
                <Legend />
              </PaneToolbar>
              <div className="p-4">
                <MonoLink href="/">ouvrir dans le graphe →</MonoLink>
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
            <Pane title="projets/tristik/README.md">
              <PaneBody>
                <div className="flex flex-col gap-1">
                  <Eyebrow items={["projet", "IUT", "nov. 2026"]} />
                  <Heading as="p" size="title">
                    TrisTik
                  </Heading>
                  <p className="m-0 text-muted">Un Tétris sur une grille infinie, façon Dorfromantik.</p>
                </div>
                <TagList label="Technologies" tags={["react", "typescript", "canvas-2d", "tailwind"]} />
                <MdSection title="lien avec collaborer">
                  <p className="m-0">[À compléter]</p>
                </MdSection>
                <div className="flex flex-wrap gap-2">
                  <ButtonLink href="/">voir le projet →</ButtonLink>
                  <ButtonLink href="https://github.com" external variant="secondary">
                    code source
                  </ButtonLink>
                </div>
              </PaneBody>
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

            <Terminal
              entries={[
                { command: "whoami", output: ["Bastien — BUT info, alternant chez Helfrich"] },
                {
                  command: "git log --oneline",
                  output: [
                    { hash: "a91f3e2", text: "TrisTik" },
                    { hash: "7e1c0a4", text: "alternance chez Helfrich" },
                  ],
                },
              ]}
            />
          </>
        }
        footer={<Pager prev={{ href: "/", label: "Níðhöggr" }} next={{ href: "/", label: "AdvanGO Compta" }} />}
      />
      <StatusBar items={["design-system", "page de référence, non indexée"]} />
    </>
  );
}
