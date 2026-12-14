# Design system — style E

Tiré des maquettes « Pages du site — style E » (accueil croquis, mobile, projets, page projet, parcours, projet-pro).
Page de démo : `/design-system/` (non indexée).

## Fichiers

| Fichier | Rôle |
|---|---|
| `src/theme/theme.css` | primitifs → sémantiques → `@theme` Tailwind. Les échelles par défaut de Tailwind sont vidées. |
| `src/theme/base.css` | body, focus, `prefers-reduced-motion`, utilitaires `bg-sketch-grid`, `tile-main`, `tile-side`, `scroll-x` |
| `src/theme/fonts.ts` | Ubuntu, Ubuntu Mono, Kalam |
| `src/components/ui/` | composants (import depuis `@/components/ui`) |
| `src/data/site.ts` | espaces de travail de la barre du haut, date de mise à jour |

## Tokens

**Couleurs** (`bg-*`, `text-*`, `border-*`) : `frame`, `frame-text`, `search-bg`, `search-border`, `surface`, `foreground`, `muted`, `border`, `selected-row`, `placeholder`, `strip`, `strip-text`, `accent`, `on-accent`, `accent-ink`, `terminal-bg`, `terminal-fg`, `terminal-prompt`, `terminal-hash`, `focus-ring`.

**Typo** (`text-*`) :

| Token | Taille | Usage |
|---|---|---|
| `display-lg` | 48 | h1 page projet |
| `display` | 40 | h1 |
| `title` | 28 | titre de panneau latéral, h1 mobile |
| `lead-lg` / `lead` | 18 / 17 | chapeau |
| `body` | 15 | texte courant |
| `ui` | 14 | barres de titre, nav, filtres, terminal, `##` |
| `caption` | 13 | méta, tags, barre d'état, en-têtes de tableau |
| `micro` | 12 | kbd, axes des croquis |

Polices : `font-sans`, `font-mono`, `font-hand` (Kalam, annotations seulement).

**Dimensions** : unité d'espacement 4 px (`p-3` = 12 px). Noms : `gap-tile` (4 px entre panneaux), `h-titlebar` (28), `min-h-topbar` (36, filtres), `min-h-touch` (44, boutons), `size-touch-mobile` (48). Largeurs : `basis-main` 640, `basis-side` 360, `min-w-search` 280, `max-w-readable` 760. `aspect-capture` = 21/9.

**Formes** : `rounded-theme` = 0, aucune ombre (les échelles `shadow-*` n'existent plus).

**Croquis** (lus par le graphe via `getComputedStyle`) : `--sketch-stroke`, `--sketch-stroke-thin`, `--sketch-pencil`, `--sketch-dash`, `--sketch-dash-branch`, `--sketch-dim-opacity`, `--sketch-faded-opacity`, `--sketch-node-*`, `--grid-line`, `--grid-size`.

**Animation** : `animate-draw` (tracé `stroke-dashoffset`, longueur via `--draw-length`), `--duration-fast`, `--duration-draw`, `ease-draw`. Coupée par `prefers-reduced-motion`.

**Couches** : `z-(--z-topbar)`, `z-(--z-overlay)` (palette Ctrl+K).

## Composants

| Composant | Maquette | Notes |
|---|---|---|
| `TopBar` | barre du haut | `1 graphe`… avec `aria-current`, recherche `ctrl+k` ; onglets défilants sur mobile |
| `StatusBar` | barre d'état | `items` + `maj.` ; seul le 1er item reste sur mobile |
| `TileLayout` | gabarit | `main`, `side`, `footer` |
| `Pane` / `PaneBody` / `PaneToolbar` | fenêtre | `variant` default · active · terminal, `background` plain · grid, titre en `h2` |
| `Button` / `ButtonLink` | boutons | `variant` primary · secondary, 44 px mini, `external` pour dépôt/prod |
| `FilterGroup` / `FilterButton` | filtres | `aria-pressed` |
| `ToggleGroup` | graphe / liste | `stretch` sur mobile |
| `TagList` / `Tag` | technos | |
| `Heading`, `Lead`, `Eyebrow`, `MdHeading`, `MdSection`, `Muted`, `Kbd` | texte | `MdHeading` est un `h3` |
| `Table`, `TableHead`, `TableRow`, `RowHeader`, `Cell` | vue liste | ligne sélectionnée : `selected` |
| `Note` / `NoteGrid` | post-mortem | 3 colonnes au-delà de `md` |
| `Checklist` | TODO.md | état lu par les lecteurs d'écran |
| `BulletList` | construit.md | |
| `Capture` | capture.png | emplacement en attente si pas de `src` |
| `Breadcrumb`, `Pager`, `MonoLink` | navigation | |
| `Legend` | légende du graphe | |
| `Terminal` | terminal | `entries` (commande + sortie, hash git en jaune) |

## Contrastes (WCAG AA)

Vérifiés : tous les couples texte/fond des maquettes passent 4,5:1. Seul écart corrigé : `accent-ink` passe de `#B8400F` à `#B03D0E` (4,37 → 4,69 sur `selected-row`). L'anneau de focus `accent` fait 3,3:1 sur `surface` et 5,1:1 sur `frame`.

## Pas encore fait

- Thème sombre : les maquettes n'en montrent pas (le cadre est déjà sombre).
- Autres palettes (Mint, Breeze, Gruvbox, Nord, Ambre, Alsace) : valeurs dans la maquette « Palettes », à ajouter en blocs `[data-palette]` si on propose le choix.
- Palette de commandes Ctrl+K : `TopBar` accepte déjà `onSearch`.
