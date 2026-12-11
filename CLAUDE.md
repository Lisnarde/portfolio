# CLAUDE.md — Portfolio de Bastien
 
## Le projet
Portfolio personnel pour le BUT Informatique (S5-S6). Il présente qui je suis, mes projets, et surtout **comment mes expériences (IUT, alternance, stage, perso) construisent mon identité professionnelle**.
 
Concept : un **graphe de connaissances**. Les nœuds sont les projets, les compétences, les expériences et les technos. Les liens portent du sens (`mobilise`, `renforce`…). Quand on choisit une compétence, les projets liés s'allument et la sélection est entourée au crayon.
 
Maquettes validées (canvas Claude Design) : https://claude.ai/artifact/RCkna7mu9jubUrJRtbpHmg — section « Pages du site — style E ». C'est la référence visuelle : en cas de doute, on suit les maquettes.
 
## Critères d'évaluation (à garder en tête à chaque modif)
- **Ergonomie** : affordance, orthographe, lisibilité, cohérence visuelle.
- **Responsive** et **PageSpeed** (pagespeed.web.dev) : performance, accessibilité, SEO. Objectif : 90+ partout.
- **Au moins 3 projets**, dont **Níðhöggr** et le **projet T3-T4**. Chaque projet a : une description courte et claire, une illustration, les techniques/connaissances/compétences mobilisées, un lien vers le dépôt (et la prod si possible). (Autres projets : Tristik, RODO, ceux de l'IUT...)
- **Démarche réflexive** : relier chaque projet aux compétences du référentiel BUT et à mon projet pro.
- Hébergement **GitHub Pages**, site **mis à jour pendant l'année**.
## Stack
- **Next.js (App Router) + TypeScript strict + Tailwind CSS**
- **Export statique** : `output: "export"` dans `next.config.ts` (GitHub Pages ne sert que du statique)
- Graphe : **Cytoscape.js**, chargé **uniquement côté client** via `next/dynamic` (`ssr: false`). Instance stockée dans un `useRef`, jamais dans un state.
- Rendu « fait main » du graphe : piste envisagée **Rough.js** (formes réellement irrégulières), à combiner avec Cytoscape (positions) ou à la place de son rendu. À valider avant de l'ajouter.
- Déploiement : GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`)
  - push sur `main` / PR : lint + build uniquement (pas de mise en ligne)
  - mise en ligne : tag `v*` (`git tag v1.2 && git push --tags`) ou lancement manuel depuis l'onglet Actions
  - dépôt `portfolio` → `basePath: "/portfolio"`. Les chemins vers `public/` écrits à la main (ex. `<img src>`) doivent tenir compte du `basePath`.
### Contraintes GitHub Pages
- `images: { unoptimized: true }` (pas d'optimisation d'image côté serveur)
- `basePath` si le dépôt ne s'appelle pas `<pseudo>.github.io`
- `trailingSlash: true` pour que les routes statiques marchent
- Fichier `public/.nojekyll`
- Pas de route API, pas de `middleware`, pas de rendu serveur dynamique : tout doit être générable au build
- Routes dynamiques via `generateStaticParams`
## Thème (centralisé)
Tout le style visuel (couleurs, polices, rayons…) se règle à **un seul endroit**, pour pouvoir changer l'identité du site rapidement.
- `src/theme/theme.css` : variables CSS (clair + sombre) exposées à Tailwind via `@theme inline` → classes `bg-background`, `text-foreground`, `text-muted`, `text-accent`, `bg-surface`, `border-border`, `rounded-theme`, `font-sans`, `font-mono`.
- `src/theme/fonts.ts` : polices chargées via `next/font` (actuellement **Ubuntu** / **Ubuntu Mono**, + **Kalam** pour les annotations manuscrites).
- Les composants n'utilisent **jamais** de couleur ou de police en dur (`#hex`, `bg-zinc-500`, `font-family`…) : uniquement les tokens du thème. Besoin d'une nouvelle couleur → on l'ajoute dans `theme.css`.
- Le style du graphe Cytoscape lit aussi ces variables (via `getComputedStyle`), pas de couleurs dupliquées.
- Chaque couleur ajoutée doit respecter le contraste WCAG AA, en clair comme en sombre.
 
### Design system (à respecter pour tout ce qui touche au visuel)
Le design est **décomposé en tokens et en composants réutilisables**, jamais écrit en dur au cas par cas.
- **Deux niveaux de tokens** dans `theme.css` :
  1. *primitifs* : la palette brute (`--color-blue-500`, `--space-4`…), jamais utilisés directement dans les composants ;
  2. *sémantiques* : le rôle (`--color-accent`, `--color-surface`, `--color-text-muted`…), qui pointent vers les primitifs. Les composants n'utilisent **que** ceux-là.
- Tout passe par des tokens : couleurs, typo (tailles, graisses, interlignage), espacements, rayons, ombres, bordures, durées et courbes d'animation, z-index, breakpoints.
- **Interdit dans les composants** : valeurs arbitraires Tailwind (`p-[13px]`, `text-[#333]`, `w-[427px]`), `style={{ … }}` pour du visuel, couleurs/tailles/durées en dur dans le TS (y compris pour Cytoscape). Exception tolérée : une valeur calculée dynamiquement (position, taille issue du JS).
- Un motif visuel qui revient (bouton, carte, badge, tag de compétence, titre de section…) devient un **composant dans `components/ui/`** avec ses variantes en props (`variant`, `size`), plutôt que des classes copiées-collées.
- Pas de CSS global sauvage : le CSS en dehors de `src/theme/` se limite au strict nécessaire (reset, cas que Tailwind ne couvre pas) et utilise les variables du thème.
- Changer l'identité du site (palette, police, arrondis, densité) doit se faire en modifiant **uniquement** `src/theme/`, sans toucher aux composants.
 
## Direction visuelle : style « E » (bureau en tuiles)
Le site ressemble à un **gestionnaire de fenêtres en mosaïque** (type i3), aux couleurs d'Ubuntu. Le but : un style personnel, qui ne fait pas « site généré par IA » (pas de dégradés, pas de cartes arrondies avec ombre, pas de pastilles en pilule).
 
### Principes
- **Carré partout** : `rounded-theme` = `0`. Aucun arrondi.
- **Cadre + panneaux** : un fond sombre (le « cadre ») et des panneaux clairs posés en mosaïque, séparés par un écart fin (4 px). Pas d'ombres.
- **Chaque panneau a une barre de titre** en police mono, qui ressemble à un nom de fichier : `~/README.md`, `graphe.svg — compétence : collaborer`, `post-mortem.md`, `terminal`…
  - barre normale : fond `strip`, texte blanc ;
  - barre du panneau « actif » (le contenu principal de la page) : fond `accent`, texte `on-accent`, en gras.
- **Contraste volontaire** : l'interface est rigide et carrée, le graphe est dessiné à la main (voir plus bas). C'est ce mélange qui donne le caractère du site.
- Les intertitres dans les panneaux s'écrivent comme du Markdown, en mono et couleur `accent-ink` : `## lien avec collaborer`.
- Les tags de techno : texte mono minuscule dans un cadre fin (`react`, `typescript`…).
- Boutons : principal = fond `accent` + texte `on-accent` en gras ; secondaire = contour 1 px `foreground`. Hauteur mini 44 px.
- Filtres (compétences, contexte) : boutons carrés à contour `border` ; l'actif est plein `accent` avec `aria-pressed="true"`.
 
### Palette retenue : Ubuntu
Valeurs pour les tokens primitifs (les noms sémantiques sont à caler sur ceux de `theme.css`) :
 
| Rôle sémantique | Valeur | Usage |
|---|---|---|
| `frame` | `#2C001E` | fond du cadre (derrière les panneaux), barres du haut et du bas |
| `frame-text` | `#E7D8E2` | texte sur le cadre |
| `search-bg` / `search-border` | `#3D0F2E` / `#6B3A5C` | champ de recherche `ctrl+k` dans la barre du haut |
| `surface` | `#F7F4F2` | fond des panneaux |
| `foreground` | `#2C001E` | texte principal, nœuds pleins |
| `muted` | `#4E2A3F` | texte secondaire |
| `strip` / `strip-text` | `#5E2750` / `#FFFFFF` | barres de titre des panneaux |
| `accent` | `#E95420` | orange Ubuntu : sélection, liens actifs, bouton principal |
| `on-accent` | `#2C001E` | texte posé sur l'accent |
| `accent-ink` | `#B8400F` | texte orange sur fond clair (l'accent pur ne passe pas AA en petit texte) |
| `border` | `#CDBFC7` | contours, séparateurs |
| `selected-row` | `#F1E1D8` | ligne sélectionnée dans un tableau |
| `terminal-bg` / `terminal-fg` / `terminal-prompt` | `#300A24` / `#EEEEEC` / `#8AE234` | panneau terminal |
| `grid-line` | `rgba(0,0,0,0.055)` | quadrillage léger (24 px) des panneaux de croquis |
 
D'autres palettes ont été testées (Mint, Breeze, Gruvbox, Nord, Ambre, Alsace) : le système de tokens doit permettre d'en changer en ne modifiant que `theme.css`. Option possible plus tard : laisser le visiteur choisir sa palette.
 
### Polices
- **Ubuntu** : texte courant et titres.
- **Ubuntu Mono** : barres de titre, navigation, tags, dates, terminal, étiquettes du graphe.
- **Kalam** : uniquement pour les petites annotations manuscrites dans les croquis (« 4 projets ! », « en cours ! »). Jamais pour du texte important.
 
### Le graphe en « croquis »
- Fond du panneau : `surface` + quadrillage léger (`grid-line`, 24 px).
- **Formes** : projet = rond (contour `foreground`, rempli `surface`) ; compétence = carré (même style) ; expérience = petit rond. L'élément sélectionné est rempli en `foreground`.
- **Liens actifs** : trait `foreground` ~2 px, légèrement courbé comme à main levée. **Liens inactifs** : pointillés gris, opacité réduite.
- **Sélection** : la compétence choisie et le projet sélectionné sont **entourés au crayon** (cercle irrégulier, mal fermé, couleur `accent`).
- Les nœuds non concernés par le filtre passent à ~40 % d'opacité.
- Légende : projet (rond), compétence (carré), sélection (ellipse accent).
- Animation : le tracé du cercle et des liens se dessine progressivement (`stroke-dashoffset`), désactivée si `prefers-reduced-motion`.
 
### Gabarit commun des pages
- **Barre du haut** (`frame`) : à gauche, les sections comme des espaces de travail numérotés : `1 graphe`, `2 projets`, `3 parcours`, `4 projet-pro` (l'actif en `accent`). À droite : bouton de recherche `> chercher projet, techno… ctrl+k` et `bastien@portfolio`.
- **Barre d'état en bas** (`frame`, mono) : contexte de la page (ex. `collaborer ▸ 4 projets`), une aide clavier, et `maj. <mois année>` à droite.
- Mise en page : une colonne principale large (`flex: 999 1 640px`) + une colonne latérale (`flex: 1 1 360px`) qui passe dessous sur mobile.
- Un **panneau terminal** dans la colonne latérale sur la plupart des pages, avec de vraies commandes en rapport avec la page (`whoami`, `ls projets/`, `grep -l collaborer projets/*`, `git log --oneline`…).
 
### Contenu de chaque page (d'après les maquettes)
- **`/` (1 graphe)** : panneau `~/README.md` avec le titre **« Salut, moi c'est Bastien. »** et une phrase factuelle (BUT info, alternance chez Helfrich, « clique sur une compétence… ») ; panneau actif `graphe.svg` avec bascule `graphe` / `liste`, filtres des 6 compétences, légende, graphe croquis ; colonne latérale : `projets/<slug>/README.md` du projet sélectionné (type · contexte · date, titre, description, tags, `## lien avec <compétence>`, `## aussi relié à`, boutons « voir le projet » / « code source ») + terminal.
- **`/projets` (2 projets — vue liste)** : vrai `<table>` des projets (nom, contexte, date, compétences BUT, stack), filtres par contexte (tous / IUT / alternance / stage / perso) et `<select>` de compétence, ligne sélectionnée surlignée ; colonne latérale : aperçu du projet + mini-graphe de son voisinage. C'est aussi la **vue liste accessible** du graphe.
- **`/projets/[slug]`** : `README.md` actif (fil d'Ariane, contexte, titre, description, équipe / cours / rôle, boutons « jouer en ligne » et « dépôt ») ; `capture.png` (illustration en 21/9) ; `post-mortem.md` en 3 blocs : **ce qui a marché / ce qui a coincé / ce que j'en garde** ; colonne latérale : `croquis.svg — voisinage`, `compétences.md` (une phrase de justification par compétence BUT), `construit.md`, terminal (`git clone`, `npm run dev`) ; navigation projet précédent / suivant.
- **`/parcours` (3 parcours)** : le parcours dessiné comme un **`git log --graph`** en croquis : `main` = les études (entrée en BUT, projets IUT), une branche `stage` qui revient sur `main` (ICube), une branche `alternance` en cours (Helfrich, depuis oct. 2026), une branche `perso` en pointillés (homelab). Étiquettes alignées à droite (titre + date · branche). L'étape sélectionnée est entourée ; son détail s'affiche à droite (`commit <hash> — <nom>`) + terminal `git log --oneline`. La même chronologie existe en texte pour l'accessibilité.
- **`/projet-pro` (4 projet-pro)** : `projet-pro.md` (où j'en suis / ce que je veux faire ensuite / ce qui m'a fait avancer) ; croquis de mon niveau par compétence BUT (3 niveaux, cases hachurées en `accent`) ; `TODO.md` avec cases à cocher (objectifs, « trouver une alternance » déjà coché) ; terminal `cat objectif.txt`.
- **Mobile** : les espaces de travail deviennent des onglets qui défilent horizontalement, la vue **liste** est affichée par défaut, les filtres défilent horizontalement, les panneaux s'empilent.
 
### Ton des textes
- Première personne, simple et factuel. **Pas de slogan** (le « Apprendre, c'est créer des connexions » a été rejeté : ça ne sonne pas comme moi).
- Les textes réflexifs (phrases sur les liens, post-mortems, projet pro) sont écrits par moi. Ne pas en inventer : laisser des emplacements `[À compléter]` si l'info manque.
- Ne pas inventer de dates ni d'associations projet ↔ compétence : ce sont des données à confirmer dans `src/data/`.
 
## Arborescence des pages
- `/` : présentation courte, graphe interactif, bouton **« Vue liste »** toujours visible
- `/projets` : vue liste de tous les projets (tableau filtrable)
- `/projets/[slug]` : page d'un projet (description, illustration, stack, compétences, liens, retour d'expérience)
- `/parcours` : expériences dans l'ordre chronologique (IUT, alternance Helfrich, stage ICube, perso)
- `/projet-pro` : partie réflexive, identité professionnelle, perspectives
## Source de données unique
Toutes les vues (graphe, liste, pages projet) lisent **les mêmes fichiers** dans `src/data/`. On n'écrit jamais une info en dur dans un composant.
 
```ts
// src/data/types.ts
export type NodeKind = "projet" | "competence" | "experience" | "techno";
 
export interface GraphNode {
  id: string;        // "nidhoggr", "realiser", "helfrich"…
  kind: NodeKind;
  label: string;
  slug?: string;     // pour /projets/[slug]
}
 
export interface GraphEdge {
  from: string;
  to: string;
  relation: "mobilise" | "renforce" | "utilise" | "realiseDans";
  note?: string;     // phrase réflexive affichée au survol du lien
}
```
 
Les infos détaillées des projets (description, images, liens, retour d'expérience) vivent dans `src/data/projets.ts`, indexées par `slug`. Champs attendus par les maquettes : contexte (IUT / alternance / stage / perso), date, équipe, rôle, stack, liens (dépôt, prod), ce que j'ai construit, post-mortem (`marche`, `coince`, `garde`), justification par compétence.
 
Le parcours (`/parcours`) a besoin de son propre fichier (`src/data/parcours.ts`) : étapes avec date, titre, branche (`main` | `stage` | `alternance` | `perso`), statut (terminé / en cours) et lien éventuel vers un projet.
 
Compétences du référentiel BUT : **Réaliser, Optimiser, Administrer, Gérer, Conduire, Collaborer**.
 
## Accessibilité (non négociable)
- Le graphe est un bonus visuel : **tout son contenu existe aussi en vue liste**, en HTML sémantique, navigable au clavier et lisible par un lecteur d'écran. Idem pour le croquis du parcours et celui des niveaux de compétences.
- Respecter `prefers-reduced-motion` : pas d'animation en chaîne si l'utilisateur l'a désactivée.
- Contrastes WCAG AA, `alt` sur toutes les images, focus visible, un seul `h1` par page.
- Les barres de titre des panneaux sont des `h2` ; les boutons de filtre utilisent `aria-pressed` ; la navigation du haut utilise `aria-current="page"`.
- Palette de commandes `Ctrl+K` pour filtrer (projets, compétences, technos), utilisable entièrement au clavier.
## SEO
- `metadata` / `generateMetadata` renseignés sur chaque page (title, description, Open Graph)
- `sitemap.ts` et `robots.ts` générés au build
- Le contenu principal doit être dans le HTML pré-rendu, pas seulement injecté par le JS du graphe
## Arborescence du code
```
src/
  app/                 # routes (App Router)
  components/
    graph/             # tout ce qui touche à Cytoscape (client only)
    ui/                # composants génériques (Pane, PaneTitle, Button, FilterButton, Tag, Terminal, StatusBar…)
  data/                # types + contenu (source unique)
  lib/                 # fonctions utilitaires (construction du graphe, filtres…)
  theme/               # thème : couleurs, polices, tokens (seul endroit pour le style global)
```
 
## Mes préférences de code
- TypeScript strict, pas de `any`.
- Des solutions simples et pragmatiques plutôt que des abstractions compliquées.
- Responsabilités bien séparées : la logique (`lib/`) est séparée de l'affichage (`components/`).
- Données dynamiques plutôt que des structures codées en dur.
- Quand tu proposes du code : **fichiers complets, avec leur chemin indiqué**, prêts à copier-coller. Peu d'explications, sauf si je demande.
- Textes du site en **français**, ton naturel et direct, pas de formules pompeuses ou qui sonnent « IA ». Attention à l'orthographe (c'est noté).
## Commandes
```bash
npm run dev     # serveur de dev
npm run build   # build + export statique dans out/
npm run lint
```
Avant de considérer une tâche finie : `npm run build` doit passer sans erreur.
 