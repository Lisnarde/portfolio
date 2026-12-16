# Design system — style E

Tiré des maquettes « Pages du site — style E » (accueil, graphe, vue liste, mobile, projets, page projet, parcours, projet-pro) et des maquettes de composants (carte projet, en-tête de projet, infos projet, compétences mobilisées).
Page de démo : `/design-system/` (non indexée).

## Fichiers

| Fichier | Rôle |
|---|---|
| `src/theme/theme.css` | primitifs → sémantiques → `@theme` Tailwind. Les échelles par défaut de Tailwind sont vidées. |
| `src/theme/base.css` | body, focus, `prefers-reduced-motion`, utilitaires `bg-sketch-grid`, `tile-main`, `tile-side`, `tile-compact`, `scroll-x` |
| `src/theme/fonts.ts` | Ubuntu, Ubuntu Mono, Kalam |
| `src/components/ui/` | composants (import depuis `@/components/ui`) |
| `src/data/site.ts` | espaces de travail (barre du haut et cartes de l'accueil), textes de l'accueil, date de mise à jour |
| `src/data/competences.ts` | les 6 compétences BUT, indexées par id |
| `src/data/parcours.ts` | les expériences (= étapes de la frise et nœuds du graphe), indexées par id |
| `src/data/projets.ts` | les projets, indexés par slug ; contexte et textes de date calculés dans `lib/format.ts` |

## Tokens

**Couleurs** (`bg-*`, `text-*`, `border-*`) : `frame`, `frame-text`, `search-bg`, `search-border`, `surface`, `foreground`, `muted`, `border`, `selected-row`, `placeholder`, `faded` (texte hors sélection, 4,7:1), `node-fill` (intérieur des ronds de projet), `strip`, `strip-text`, `accent`, `on-accent`, `accent-ink`, `focus-ring`.

**Typo** (`text-*`) :

| Token | Taille | Usage |
|---|---|---|
| `hero` | 68 | h1 de l'accueil |
| `display-lg` | 48 | h1 page projet |
| `display` | 40 | h1 |
| `title` | 28 | titre de panneau latéral, h1 mobile |
| `intro` | 21 | chapeau de l'accueil |
| `lead-lg` / `lead` | 18 / 17 | chapeau, valeurs des fiches, lignes de liste |
| `body` | 15 | texte courant |
| `ui` | 14 | barres de titre, nav, filtres, `##` |
| `caption` | 13 | méta, tags, barre d'état, en-têtes de tableau |
| `micro` | 12 | kbd, axes des croquis |

Polices : `font-sans`, `font-mono`, `font-hand` (Kalam, annotations seulement).

**Dimensions** : unité d'espacement 4 px (`p-3` = 12 px). Noms : `gap-tile` (4 px entre panneaux), `h-titlebar` (28), `min-h-topbar` (36, filtres), `min-h-touch` (44, boutons), `size-touch-mobile` (48), `h-vignette` (140, croquis des cartes de l'accueil). Largeurs : `basis-main` 640, `basis-side` 440, `basis-compact` 480, `min-w-search` 280, `w-photo` 280, `max-w-readable` 760. Ratios : `aspect-capture` 21/9, `aspect-card` 16/9, `aspect-photo` 13/15.

**Formes** : `rounded-theme` = 0, aucune ombre (les échelles `shadow-*` n'existent plus).

**Croquis** (lus par le graphe via `getComputedStyle`) : `--sketch-stroke`, `--sketch-stroke-bold`, `--sketch-stroke-thin`, `--sketch-pencil`, `--sketch-dash`, `--sketch-dash-branch`, `--sketch-dim-opacity`, `--sketch-faded-opacity`, `--sketch-node-*`, `--sketch-label-gap`, `--sketch-label-halo`, `--sketch-loop-*`, `--sketch-curve`, `--grid-line`, `--grid-size`. Utilitaires SVG dans `src/theme/sketch.css` : `sketch-edge`, `sketch-edge-dim`, `sketch-edge-ghost`, `sketch-node`, `sketch-node-project` (rond de projet, rempli `node-fill`, sigle dedans), `sketch-node-selected` (projet sélectionné : contour épaissi), `sketch-ring` / `sketch-ring-selected` (contour posé sur une miniature), `sketch-node-filled` (compétence sélectionnée), `sketch-pencil`, `sketch-draw`, `sketch-faded`, `sketch-label`, `sketch-interactive`.

**Animation** : `animate-draw` (tracé `stroke-dashoffset`, longueur via `--draw-length`), `--duration-fast`, `--duration-draw`, `ease-draw`. Coupée par `prefers-reduced-motion`.

**Couches** : `z-(--z-topbar)`, `z-(--z-overlay)` (palette Ctrl+K).

## Composants

| Composant | Maquette | Notes |
|---|---|---|
| `TopBar` | barre du haut | `1 accueil`, `2 graphe`… avec `aria-current`, recherche `ctrl+k` ; onglets défilants sur mobile |
| `StatusBar` | barre d'état | `items` + `maj.` ; seul le 1er item reste sur mobile |
| `TileLayout` | gabarit | `main`, `side`, `footer` ; `emphasis="side"` réduit la colonne principale. Sur grand écran tout tient dans la hauteur de l'écran, les colonnes défilent à l'intérieur |
| `Pane` / `PaneBody` / `PaneToolbar` | fenêtre | `variant` default · active, `background` plain · grid, titre en `h2` |
| `Button` / `ButtonLink` | boutons | `variant` primary · secondary, 44 px mini, `external` pour dépôt/prod |
| `FilterGroup` / `FilterButton` | filtres | `aria-pressed` |
| `ToggleGroup` | graphe / liste | `stretch` sur mobile |
| `TagList` / `Tag` | technos | `tone="accent"` pour « imposé » |
| `Heading`, `Lead`, `Eyebrow`, `MdHeading`, `MdSection`, `SectionLabel`, `Muted`, `Kbd` | texte | `MdHeading` et `SectionLabel` sont des `h3` ; `Heading size="hero"`, `Lead size="intro"` pour l'accueil |
| `Table`, `TableHead`, `TableRow`, `RowHeader`, `Cell` | vue liste | ligne sélectionnée : `selected` |
| `Note` / `NoteGrid` | post-mortem | 3 colonnes au-delà de `md` |
| `Checklist` | TODO.md | état lu par les lecteurs d'écran |
| `BulletList` | construit.md | |
| `Capture` | capture.png, photo | `ratio` capture · card · photo ; emplacement en attente si pas de `src` |
| `Breadcrumb`, `Pager`, `MonoLink` | navigation | |
| `Legend` | légende du graphe | projet, compétence, expérience, sélection |
| `Splitter` | séparateur entre colonnes | `role="separator"`, glisser / flèches / double-clic ; utilisé par `TileLayout` via `sideWidth` + `onSideWidthChange` |
| `SelectableRow` / `ListRow` | vue liste, détail d'une compétence | ligne-bouton avec `aria-pressed` : repère (`leading`, ex. `Sigle`) + titre + méta + description, `faded`, `padded` ; `ListRow` = même ligne non cliquable (expériences) |
| `Sigle` | rond de projet | miniature (`src`, `fit` cover · contain pour un logo large) ou sigle, `sm` · `md` · `lg` · `xl`, `faded` ; décoratif (le nom est écrit à côté). Côté projets : `ProjectSigle` |
| `NodeIcon` | forme d'un nœud | `shape` project · skill · experience · selection, `filled`, `large` |
| `InfoList` | fiche « en bref » | `dl` étiquette mono → valeur |
| `SkillTile` | tuile de compétence (vue liste) | `aria-pressed`, un petit carré par projet |
| `ToolBar` / `ToolButton` | zoom du graphe | petits boutons carrés sous un dessin, `label` obligatoire |

Composants propres aux projets (`src/components/projets/`) : `ProjectHeader` (`variant` panel · page), `ProjectInfos`, `CompetencesMobilisees`, `ProjectCard` (galerie), `ProjectDetail` et `CompetenceDetail` (panneaux « détail — … » du graphe), `SelectionList` (vue liste du graphe). Accueil (`src/components/accueil/`) : `WorkspaceCard`, `Vignette`.

## Contrastes (WCAG AA)

Vérifiés : tous les couples texte/fond des maquettes passent 4,5:1. Seul écart corrigé : `accent-ink` passe de `#B8400F` à `#B03D0E` (4,37 → 4,69 sur `selected-row`). L'anneau de focus `accent` fait 3,3:1 sur `surface` et 5,1:1 sur `frame`.

## Pas encore fait

- Thème sombre : les maquettes n'en montrent pas (le cadre est déjà sombre).
- Autres palettes (Mint, Breeze, Gruvbox, Nord, Ambre, Alsace) : valeurs dans la maquette « Palettes », à ajouter en blocs `[data-palette]` si on propose le choix.
- Palette de commandes Ctrl+K : `TopBar` accepte déjà `onSearch`.
