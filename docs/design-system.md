# Design system — style E

Tiré des maquettes « Maquettes actuelles » (accueil, graphe, vue liste, mobile, projets, page projet, parcours, projet-pro), revues avec un designer (Poppins, orange adouci, nombre d'or), et des maquettes de composants (carte projet, en-tête de projet, infos projet, compétences mobilisées).
Page de démo : `/design-system/` (non indexée).

## Fichiers

| Fichier | Rôle |
|---|---|
| `src/theme/theme.css` | primitifs → sémantiques → `@theme` Tailwind. Les échelles par défaut de Tailwind sont vidées. |
| `src/theme/base.css` | body, focus, `prefers-reduced-motion`, utilitaires `bg-sketch-grid`, `tile-main`, `tile-side`, `tile-sized`, `tile-fill`, `scroll-x` |
| `src/theme/fonts.ts` | Poppins (300 / 400 / 500 / 600), Ubuntu Mono (400 / 700), Kalam |
| `src/components/ui/` | composants (import depuis `@/components/ui`) |
| `src/data/site.ts` | espaces de travail (barre du haut et cartes de l'accueil), textes de l'accueil, date de mise à jour |
| `src/data/competences.ts` | les 6 compétences BUT, indexées par id |
| `src/data/parcours.ts` | les expériences (= étapes de la frise et nœuds du graphe), indexées par id |
| `src/data/projets.ts` | les projets, indexés par slug ; contexte et textes de date calculés dans `lib/format.ts` |

## Tokens

Deux niveaux dans `theme.css` : les **primitifs** (`--orange-400`, `--aubergine-*`, `--phi`, `--type-0…2`, `--space-1…7`) ne sont jamais utilisés dans les composants ; les **sémantiques** (`--accent`, `--surface`…) et les classes Tailwind qui en découlent (`bg-accent`, `text-base`, `p-md`…) le sont.

**Couleurs** (`bg-*`, `text-*`, `border-*`) : `frame`, `frame-text`, `search-bg`, `search-border`, `surface`, `foreground`, `muted`, `border`, `selected-row`, `placeholder`, `faded` (texte hors sélection, 4,7:1), `node-fill` (intérieur des ronds de projet), `strip`, `strip-text`, `accent`, `on-accent`, `accent-ink`, `focus-ring`.

| Token | Valeur | Usage |
|---|---|---|
| `accent` | `#E57851` | orange adouci : fonds (barre active, bouton principal, onglet actif), traits (sélection au crayon, contour de tuile choisie). **Jamais de texte en `accent` sur fond clair.** |
| `on-accent` | `#2C001E` | texte posé sur `accent` |
| `accent-ink` | `#A84A28` | texte orange sur fond clair (libellés de section, ligne de contexte, tag « imposé ») |
| `selected-row` | `#F8E6DE` | élément sélectionné dans une liste |
| `focus-ring` | → `accent-ink` | anneau de focus |

**Nombre d'or** (φ ≈ 1,618, primitif `--phi`) : échelle de texte, espacements et rapport des colonnes en découlent.

**Typo** (`text-*`) : chaque niveau = le précédent × φ, à partir du corps de 16 px. Les petits textes d'interface (12–14, en mono) restent hors échelle.

| Token | Taille | Usage |
|---|---|---|
| `xl` | 42 | `h1` des pages (26 sur mobile) |
| `lg` | 26 | titres de section, noms dans les en-têtes (détail, carte projet) |
| `base` | 16 | texte courant (interligne 1,6), chapeaux, valeurs des fiches, lignes de liste, boutons, petits libellés de section |
| `ui` | 14 | barres de titre, nav, légende, noms de compétence (mono) |
| `caption` | 13 | méta, tags, barre d'état, clés des listes clé / valeur |
| `micro` | 12 | kbd, axes des croquis, initiales des projets |

**Polices** : `font-sans` = Poppins, `font-mono` = Ubuntu Mono, `font-hand` = Kalam (annotations des croquis seulement).

| Graisse | Poppins | Usage |
|---|---|---|
| `font-semibold` | 600 | titres (`h1`, `h2`, noms de projets) ; en mono, se résout en gras 700 (barre active, noms de compétence, étiquette sélectionnée du graphe) |
| `font-medium` | 500 | boutons, petits libellés de section |
| `font-normal` | 400 | texte courant |
| `font-light` | 300 | courtes légendes centrées (tuiles de l'accueil) |

Pas de `font-bold` (700) : la classe n'existe plus.

**Petits libellés de section** (`SectionLabel`) : Poppins Medium, `accent-ink`, `text-base`, majuscule initiale, sans `##` : « En ce moment », « Compétences mobilisées · 2 », « Compétences BUT · 6 », « Ça a marché ». Les barres de titre, la nav, les tags, les dates et les clés restent en mono minuscule.

**Boutons** : Poppins Medium, majuscule initiale (« Explorer le graphe → », « Télécharger mon CV (PDF) », « Voir le projet → »). Un libellé venu des données passe par `majuscule()`.

**Espacements** (`p-*`, `gap-*`, `m-*`…) : suite proche de Fibonacci, pas de valeur intermédiaire.

| Token | 2xs | xs | sm | md | lg | xl | 2xl |
|---|---|---|---|---|---|---|---|
| px | 4 | 6 | 10 | 16 | 26 | 42 | 68 |

L'unité numérique de Tailwind (`size-4`, `h-10`… = n × 4 px) ne sert plus qu'aux **dimensions d'objets** (icônes, sigles, cases) ; jamais pour une marge, un padding ou un gap.

**Dimensions nommées** : `gap-tile` (4 px entre panneaux), `h-titlebar` (28), `min-h-topbar` (36, filtres), `min-h-touch` (44, boutons), `size-touch-mobile` (48), `h-vignette` (140, croquis des cartes de l'accueil). Largeurs : `min-w-search` 280, `w-photo` 280, `max-w-readable` 760. Ratios : `aspect-capture` 21/9, `aspect-card` 16/9, `aspect-photo` 1/φ (portrait).

**Colonnes** : principale / détail au rapport φ : 1 (≈ 62 % / 38 %) via `tile-main` (`flex: φ 1 640px`) et `tile-side` (`flex: 1 1 396px`, 396 ≈ 640 / φ). Bases et parts de place libre étant dans le même rapport, il tient à toutes les largeurs ; sous 1 040 px environ, le détail passe dessous. En vue liste (`emphasis="side"`), les rôles s'inversent : la liste prend la petite part. Le séparateur fixe la largeur du détail (`tile-sized`, l'autre colonne passe en `tile-fill`) ; double-clic, Échap ou Origine reviennent au rapport φ.

**Formes** : `rounded-theme` = 0, aucune ombre (les échelles `shadow-*` n'existent plus).

**Croquis** (lus par le graphe via `getComputedStyle`) : `--sketch-stroke`, `--sketch-stroke-bold`, `--sketch-stroke-thin`, `--sketch-pencil`, `--sketch-dash`, `--sketch-dash-branch`, `--sketch-dim-opacity`, `--sketch-faded-opacity`, `--sketch-node-*`, `--sketch-label-gap`, `--sketch-label-halo`, `--sketch-loop-*`, `--sketch-curve`, `--grid-line`, `--grid-size`. Utilitaires SVG dans `src/theme/sketch.css` : `sketch-edge`, `sketch-edge-dim`, `sketch-edge-ghost`, `sketch-node`, `sketch-node-project` (rond de projet, rempli `node-fill`, sigle dedans), `sketch-node-selected` (projet sélectionné : contour épaissi), `sketch-ring` / `sketch-ring-selected` (contour posé sur une miniature), `sketch-node-filled` (compétence sélectionnée), `sketch-pencil`, `sketch-draw`, `sketch-faded`, `sketch-label`, `sketch-interactive`.

**Animation** : `animate-draw` (tracé `stroke-dashoffset`, longueur via `--draw-length`), `--duration-fast`, `--duration-draw`, `ease-draw`. Coupée par `prefers-reduced-motion`.

**Couches** : `z-(--z-topbar)`, `z-(--z-overlay)` (palette Ctrl+K).

## Composants

| Composant | Maquette | Notes |
|---|---|---|
| `TopBar` | barre du haut | `1 accueil`, `2 graphe`… avec `aria-current`, recherche `ctrl+k` ; onglets défilants sur mobile |
| `StatusBar` | barre d'état | `items` + `maj.` ; seul le 1er item reste sur mobile |
| `TileLayout` | gabarit | `main`, `side`, `footer` ; colonnes au rapport φ : 1 ; `emphasis="side"` inverse les parts (la liste prend la petite). Sur grand écran tout tient dans la hauteur de l'écran, les colonnes défilent à l'intérieur |
| `Pane` / `PaneBody` / `PaneToolbar` | fenêtre | `variant` default · active, `background` plain · grid, titre en `h2` |
| `Button` / `ButtonLink` | boutons | `variant` primary · secondary, Poppins Medium, 44 px mini, `external` pour dépôt/prod |
| `FilterGroup` / `FilterButton` | filtres | `aria-pressed` |
| `ToggleGroup` | graphe / liste | `stretch` sur mobile |
| `TagList` / `Tag` | technos | `tone="accent"` pour « imposé » |
| `Heading`, `Lead`, `Eyebrow`, `SectionLabel`, `LabeledSection`, `Muted`, `Kbd` | texte | `Heading size` xl (h1, défaut) · lg (noms dans les en-têtes) ; `SectionLabel` : petit libellé de section en `h3` (ou `h4`), `rule` pour un filet dessous ; `LabeledSection` = libellé + texte |
| `Table`, `TableHead`, `TableRow`, `RowHeader`, `Cell` | vue liste | ligne sélectionnée : `selected` |
| `Note` / `NoteGrid` | retour d'expérience | titre en `SectionLabel` (« Ça a marché »…), 3 colonnes au-delà de `md` |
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

Tous les couples texte/fond passent 4,5:1 :

| Couple | Contraste |
|---|---|
| `accent-ink` sur `surface` | 5,2:1 |
| `accent-ink` sur `selected-row` | 4,7:1 |
| `on-accent` sur `accent` | 6,3:1 |
| `accent` sur `search-bg` (le `>` de la recherche) | 5,5:1 |
| `foreground` sur `selected-row` | 15,4:1 |

`accent` sur `surface` ne fait que 2,7:1 : jamais de texte orange `accent` sur fond clair (on écrit en `accent-ink`). Pour la même raison, l'anneau de focus utilise `accent-ink` (5,2:1 sur `surface`, 3,3:1 sur `frame`, au-dessus des 3:1 demandés pour un indicateur). Le crayon de sélection et le contour de la tuile choisie restent en `accent` : ils ne sont jamais le seul repère (nœud rempli ou contour épaissi, étiquette en gras, fond `selected-row`, `aria-pressed`).

## Pas encore fait

- Thème sombre : les maquettes n'en montrent pas (le cadre est déjà sombre).
- Autres palettes (Mint, Breeze, Gruvbox, Nord, Ambre, Alsace) : valeurs dans la maquette « Palettes », à ajouter en blocs `[data-palette]` si on propose le choix.
- Palette de commandes Ctrl+K : `TopBar` accepte déjà `onSearch`.
