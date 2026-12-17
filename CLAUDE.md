# CLAUDE.md — Portfolio de Bastien
 
## Le projet
Portfolio personnel pour le BUT Informatique (S5-S6). Il présente qui je suis, mes projets, et surtout **comment mes expériences (IUT, alternance, stage, perso) construisent mon identité professionnelle**.
 
Concept : un **graphe de connaissances**. Les nœuds sont les projets, les compétences, les expériences et les technos. Les liens portent du sens (`mobilise`, `renforce`…). Quand on sélectionne un nœud (projet ou compétence), il est entouré au crayon, ses voisins restent nets et le reste s'estompe.
 
Maquettes (canvas Claude Design) : https://claude.ai/artifact/RCkna7mu9jubUrJRtbpHmg
- page **« Maquettes actuelles »** : la référence visuelle (version v2, revue avec les conseils d'un designer : Poppins, orange adouci, nombre d'or). En cas de doute, on suit ces maquettes.
- page **« Composants »** : les composants réutilisés d'une page à l'autre (voir plus bas).
- page **« Tests »** : anciennes pistes et anciennes versions, **à ne pas suivre** (terminal, README d'intro, filtres, parcours façon git… tout ça a été abandonné).
 
## Critères d'évaluation (à garder en tête à chaque modif)
- **Ergonomie** : affordance, orthographe, lisibilité, cohérence visuelle.
- **Responsive** et **PageSpeed** (pagespeed.web.dev) : performance, accessibilité, SEO. Objectif : 90+ partout.
- **Au moins 3 projets**, dont **Níðhöggr** et le **projet T3-T4**. Chaque projet a : une description courte et claire, une illustration, les techniques/connaissances/compétences mobilisées, un lien vers le dépôt (et la prod si possible). (Autres projets : Tristik, RODO, ceux de l'IUT...)
- **Démarche réflexive** : relier chaque projet aux compétences du référentiel BUT et à mon projet pro.
- **Se présenter** (aspirations, objectifs, personnalité) : c'est le rôle de la page d'accueil et du projet pro.
- Hébergement **GitHub Pages**, site **mis à jour pendant l'année**.
## Stack
- **Next.js (App Router) + TypeScript strict + Tailwind CSS**
- **Export statique** : `output: "export"` dans `next.config.ts` (GitHub Pages ne sert que du statique)
- Graphe : **Cytoscape.js**, chargé **uniquement côté client** via `next/dynamic` (`ssr: false`). Instance stockée dans un `useRef`, jamais dans un state.
- Rendu « fait main » du graphe : piste envisagée **Rough.js** (formes réellement irrégulières), à combiner avec Cytoscape (positions) ou à la place de son rendu. À valider avant de l'ajouter.
- Déploiement : GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`)
  - push sur `main` / PR : lint + build uniquement (pas de mise en ligne)
  - mise en ligne : tag `v*` (`git tag v1.2 && git push --tags`) ou lancement manuel depuis l'onglet Actions
  - dépôt `portfolio` → `basePath: "/portfolio"` **en prod uniquement** (en dev, le site reste sur `localhost:3000/`), défini dans `src/lib/paths.ts`. Les chemins vers `public/` écrits à la main (ex. `<img src>`) passent par `withBasePath()`.
### Contraintes GitHub Pages
- `images: { unoptimized: true }` (pas d'optimisation d'image côté serveur)
- `basePath` si le dépôt ne s'appelle pas `<pseudo>.github.io`
- `trailingSlash: true` pour que les routes statiques marchent
- Fichier `public/.nojekyll`
- Pas de route API, pas de `middleware`, pas de rendu serveur dynamique : tout doit être générable au build
- Routes dynamiques via `generateStaticParams`
## Thème (centralisé)
Tout le style visuel (couleurs, polices, rayons…) se règle à **un seul endroit**, pour pouvoir changer l'identité du site rapidement.
- `src/theme/theme.css` : variables CSS exposées à Tailwind via `@theme inline` → classes `bg-frame`, `bg-surface`, `text-foreground`, `text-muted`, `text-accent-ink`, `border-border`, `rounded-theme`, `font-sans`, `font-mono`… (liste complète dans `docs/design-system.md`). Pas de mode sombre : le cadre est déjà sombre, les panneaux restent clairs.
- `src/theme/fonts.ts` : polices chargées via `next/font` (actuellement **Poppins** pour le texte, **Ubuntu Mono** pour l'interface, + **Kalam** pour les annotations manuscrites).
- Les composants n'utilisent **jamais** de couleur ou de police en dur (`#hex`, `bg-zinc-500`, `font-family`…) : uniquement les tokens du thème. Besoin d'une nouvelle couleur → on l'ajoute dans `theme.css`.
- Le style du graphe Cytoscape lit aussi ces variables (via `getComputedStyle`), pas de couleurs dupliquées.
- Chaque couleur ajoutée doit respecter le contraste WCAG AA sur le fond où elle est posée.
 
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
Le site ressemble à un **gestionnaire de fenêtres en mosaïque** (type i3), avec une palette inspirée d'Ubuntu (orange adouci). Le but : un style personnel, qui ne fait pas « site généré par IA » (pas de dégradés, pas de cartes arrondies avec ombre, pas de pastilles en pilule).
 
### Principes
- **Carré partout** : `rounded-theme` = `0`. Aucun arrondi (seules exceptions : les ronds qui *représentent* un projet ou une expérience, et le cercle de sélection).
- **Cadre + panneaux** : un fond sombre (le « cadre ») et des panneaux clairs posés en mosaïque, séparés par un écart fin (4 px). Pas d'ombres.
- **Pages légères** : peu de panneaux par page, pas de panneau « décoratif ». Pas de terminal, pas de README d'intro.
- **Chaque panneau a une barre de titre** courte en police mono : `accueil`, `graphe.svg — TrisTik`, `détail — projet`, `projets/tristik`, `en bref`, `parcours`…
  - barre normale : fond `strip`, texte blanc ;
  - barre du panneau « actif » (le contenu principal de la page) : fond `accent`, texte `on-accent`, en gras.
- **Contraste volontaire** : l'interface est rigide et carrée, le graphe est dessiné à la main (voir plus bas). C'est ce mélange qui donne le caractère du site.
- **Lisibilité du texte** : corps 16 px, interligne 1,6, lignes de texte limitées à ~600 px dans un panneau de détail et ~760 px dans une page (jamais toute la largeur d'un grand écran).
- **Petits libellés de section** (dans le contenu, pas dans les barres) : Poppins Medium, couleur `accent-ink`, majuscule initiale, sans `##` : « En ce moment », « Compétences mobilisées · 2 », « Compétences BUT · 6 », « Ça a marché », « Alternance · en cours ».
- Infos d'un élément sous forme de lignes **clé / valeur** (`<dl>` : clé en mono `muted`, valeur en texte normal).
- Les tags de techno : texte mono minuscule dans un cadre fin (`react`, `typescript`…).
- Boutons : principal = fond `accent` + texte `on-accent` ; secondaire = contour 1 px `foreground`. Texte en Poppins Medium avec majuscule initiale (« Explorer le graphe → », « Télécharger mon CV (PDF) », « Voir le projet → »). Hauteur mini 44 px.
- Pas de filtres (ni sur le graphe, ni sur la liste des projets) : on clique directement sur ce qu'on veut voir.
 
### Formes = types d'éléments (partout sur le site)
La même forme désigne toujours le même type, dans le graphe, les listes, les détails, les cartes et le parcours :
- **projet** = rond contenant sa **photo** (vignette ronde, contour `foreground`). Sans photo : ses **initiales** en mono gras sur fond `node-fill`.
- **compétence** = **carré** à contour `foreground` (rempli quand elle est sélectionnée).
- **expérience** = **petit rond** (plein si en cours).
- **sélection** = cercle irrégulier au crayon, couleur `accent`.
 
### Palette retenue : Ubuntu adoucie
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
| `accent` | `#E57851` | orange adouci (conseil du designer, remplace l'orange Ubuntu `#E95420`) : sélection, liens actifs, bouton principal, barre active |
| `on-accent` | `#2C001E` | texte posé sur l'accent (≈ 5:1) |
| `accent-ink` | `#A84A28` | texte orange sur fond clair (≈ 5,2:1 sur `surface`). **Ne jamais écrire de texte en `accent` sur fond clair** : il ne passe pas AA. |
| `border` | `#CDBFC7` | contours, séparateurs |
| `selected-row` | `#F8E6DE` | élément sélectionné dans une liste |
| `placeholder` / `node-fill` | `#EAE2E6` | fond des photos et captures absentes / intérieur des ronds de projet |
| `faded` | `#806575` | texte d'un élément hors de la sélection (4,7:1 sur `surface`) |
| `grid-line` | `rgba(0,0,0,0.055)` | quadrillage léger (24 px) des panneaux de croquis |
 
D'autres palettes ont été testées (Mint, Breeze, Gruvbox, Nord, Ambre, Alsace) : le système de tokens doit permettre d'en changer en ne modifiant que `theme.css`. Option possible plus tard : laisser le visiteur choisir sa palette.
 
### Polices
- **Poppins** (remplace Ubuntu, conseil du designer) :
  - **SemiBold (600)** pour les titres (`h1`, `h2`, noms de projets) ;
  - **Medium (500)** pour les boutons et les petits libellés de section ;
  - **Regular (400)** pour le texte courant ;
  - **Light (300)** pour les courtes légendes centrées, comme le texte des tuiles de l'accueil.
  Pas de graisse 700 : 600 suffit et évite l'effet trop lourd.
- **Ubuntu Mono** : ce qui relève de « l'interface » : barres de titre, navigation, recherche, barre d'état, tags, dates, clés des listes clé / valeur, étiquettes du graphe, initiales des projets.
- **Kalam** : uniquement pour les petites annotations manuscrites dans les croquis. Jamais pour du texte important.
 
### Proportions : le nombre d'or (φ ≈ 1,618)
Validé par le designer : les proportions s'appuient sur le **nombre d'or**, ce qui donne une harmonie sans avoir à tout régler à l'œil.
- **Échelle typographique** (tokens dans `theme.css`) : chaque niveau = le précédent × φ, à partir du corps de 16 px → `text-base` 16, `text-lg` 26 (titres de section, noms dans les en-têtes), `text-xl` 42 (`h1` des pages). Les petits textes (13–15 px) restent hors échelle pour la lisibilité.
- **Espacements** : suite proche de Fibonacci → 4, 6, 10, 16, 26, 42, 68 px (`--space-*`). Pas de valeurs intermédiaires inventées.
- **Mise en page** : quand deux colonnes se partagent la largeur (colonne principale / colonne de détail), le rapport par défaut vise ≈ φ : 1 (≈ 62 % / 38 %). Le séparateur déplaçable revient à ce rapport au double-clic.
- **Images et blocs libres** : préférer des rapports proches de φ (ex. la photo de l'accueil) quand rien d'autre n'impose le format ; les captures gardent leurs formats (16/9 dans les cartes, 21/9 en tête de page projet).
- Ces valeurs sont des tokens : on ne les écrit jamais en dur dans un composant. En cas d'écart de quelques pixels avec les maquettes (ex. `h1` de l'accueil à 46 px), **ce sont ces tokens qui font foi**.
 
### Le graphe en « croquis »
- Fond du panneau : `surface` + quadrillage léger (`grid-line`, 24 px).
- **Nœuds** : voir « Formes = types d'éléments ». Projet sélectionné : contour plus épais ; compétence sélectionnée : carré rempli.
- **Liens actifs** (ceux du nœud sélectionné) : trait `foreground` ~2 px, légèrement courbé comme à main levée. **Autres liens** : pointillés gris, opacité réduite.
- **Sélection** : **un seul nœud à la fois** (projet ou compétence) est **entouré au crayon**. Pas de filtre : on clique directement sur un nœud.
- Les nœuds qui ne sont pas voisins de la sélection passent à ~40 % d'opacité.
- Le graphe se déplace (glisser) et se zoome (molette, pincement, boutons `+` / `−` / `recentrer` en bas à droite du panneau).
- Barre d'outils au-dessus du graphe : bascule `graphe` / `liste`, une phrase d'aide (« Clique sur un projet ou une compétence. »), légende (projet, compétence, expérience, sélection).
- Animation : le tracé du cercle et des liens se dessine progressivement (`stroke-dashoffset`), désactivée si `prefers-reduced-motion`.
 
### Gabarit commun des pages
- **Barre du haut** (`frame`) : à gauche, les sections comme des espaces de travail numérotés : `1 accueil`, `2 graphe`, `3 projets`, `4 parcours`, `5 projet-pro` (l'actif en `accent`, `aria-current="page"`). À droite : bouton de recherche `> chercher projet, techno… ctrl+k` et `bastien@portfolio` (lien vers l'accueil).
- **Barre d'état en bas** (`frame`, mono) : contexte de la page (ex. `TrisTik ▸ 3 liens`), une aide clavier, et `maj. <mois année>` à droite.
- Mise en page : une colonne principale large (`flex: 999 1 640px`) + une colonne latérale de détail (`flex: 1 1 440px`) qui passe dessous sur mobile. Quand le contenu principal est une liste, il se fait plus étroit pour laisser la place au détail. Sur grand écran, un **séparateur déplaçable** entre les deux colonnes permet de choisir la largeur du détail (souris, flèches du clavier, double-clic pour revenir à la taille par défaut) ; changer de vue (graphe / liste) remet la taille par défaut.
- **Pas de défilement de la page sur grand écran** : comme un gestionnaire de fenêtres, tout tient dans la hauteur de l'écran ; si un panneau déborde, il défile à l'intérieur de sa colonne. Sur mobile, les panneaux s'empilent et la page défile.
- Pas de panneau terminal (abandonné : en trop, pas original).
 
### Contenu de chaque page (d'après les maquettes « actuelles »)
- **`/` (1 accueil)** : un grand panneau `accueil` avec le `h1` « Salut, moi c'est Bastien. » (Poppins SemiBold, sur une ligne), 2 lignes de présentation (BUT info à l'IUT Robert Schuman, alternance chez Helfrich), un bloc « En ce moment » (petits ronds d'expérience), boutons « Explorer le graphe → » et « Télécharger mon CV (PDF) », et ma **photo** à droite. En dessous, **4 tuiles** cliquables vers les autres rubriques (graphe, projets, parcours, projet-pro), chacune avec un mini-croquis sur quadrillage et une phrase en **Poppins Light, centrée**.
- **`/graphe` (2 graphe)** : panneau actif `graphe.svg — <sélection>` (barre d'outils, graphe croquis, boutons de zoom) ; colonne latérale `détail — projet` ou `détail — compétence` :
  - pour un **projet** : composants *En-tête de projet* (variante panneau) + *Infos projet* + *Compétences mobilisées*, puis boutons « voir le projet » / « jouer en ligne » ;
  - pour une **compétence** : carré + `compétence BUT`, son nom, son libellé du référentiel, puis « travaillée dans N projets » : liste des projets (photo, nom, contexte) avec la phrase qui explique le lien.
- **`/graphe` en vue liste** (bascule `liste`) : panneau `graphe — vue liste` avec trois sections bien distinctes :
  - « Compétences BUT · 6 » : **grille de tuiles carrées** (2 colonnes), chaque tuile = carré + nom + une rangée de petits carrés (un par projet lié) + « N projets » ; la tuile sélectionnée a un contour `accent` et le fond `selected-row` ;
  - « Projets · 6 » : **lignes** avec photo ronde, nom en gras, contexte · date à droite ;
  - « Expériences · 3 » : lignes plus discrètes avec petit rond.
  C'est la **vue liste accessible** du graphe. Le détail s'affiche à droite comme en vue graphe.
- **`/projets` (3 projets)** : panneau `projets — 6`, titre « Projets » + une phrase (Níðhöggr et T3-T4 sont les projets imposés par l'IUT), puis une **galerie de cartes** (3 colonnes) : composant *Carte projet*.
- **`/projets/[slug]`** : panneau actif `projets/<slug>` : fil d'Ariane, composant *En-tête de projet* (variante page), boutons « jouer en ligne » / « dépôt », capture en 21/9, « Ce que j'ai construit » (liste), « Retour d'expérience » en 3 lignes libellé / texte : **Ça a marché / Ça a coincé / J'en garde**. Colonne latérale : panneau `en bref` (*Infos projet* + *Compétences mobilisées*, les mêmes que dans le détail du graphe) et panneau `dans le graphe` (mini-croquis du voisinage + lien « ouvrir dans le graphe »). En bas : projet précédent / suivant (avec photo).
- **`/parcours` (4 parcours)** : **frise verticale classique**, du plus récent au plus ancien. **Aucune référence à git.** À gauche : date (mono, gras) et type en petit libellé (« Alternance », « Stage », « Formation », « Perso », + « · en cours »). Au centre : une ligne verticale avec un petit rond par étape (plein si en cours). À droite : titre, lieu, une phrase, tags, et les projets liés (photo + nom, cliquables). Pas de colonne de détail : tout est visible dans la frise.
- **`/projet-pro` (5 projet-pro)** : panneau `projet-pro` (`h1` « Mon projet pro », sections *Où j'en suis* / *Ce que je veux faire ensuite* / *Ce qui m'a fait avancer*) ; panneau croquis `mes compétences — où j'en suis` (3 niveaux par compétence BUT, cases hachurées en `accent`) ; colonne latérale `à faire` (cases à cocher, « trouver une alternance » déjà coché).
- **Mobile** : les espaces de travail deviennent des onglets qui défilent horizontalement ; sur `/graphe`, la vue **liste** est affichée par défaut ; toucher un élément ouvre son détail ; les panneaux s'empilent.
 
### Composants réutilisés (page « Composants » des maquettes)
Génériques dans `components/ui/`, propres aux projets dans `components/projets/`, chacun avec ses variantes en props (détail dans `docs/design-system.md`) :
- **`Sigle`** (`ui/`) : rond du projet avec sa miniature (`src`), ou ses initiales à défaut ; tailles `sm` (liste), `md` (carte), `lg` (en-tête du détail), `xl` (en-tête de page), `faded`. Dans `projets/`, passer par **`ProjectSigle`** (prend le projet, ajoute le `basePath`). Utilisé partout où un projet apparaît, et dans les nœuds du graphe.
- **`NodeIcon`** (`ui/`) : forme d'un type d'élément (carré compétence, petit rond expérience, rond projet, ellipse sélection), plein ou vide.
- **`ProjectHeader`** (`projets/`) : sigle + type · contexte · date + titre + résumé. Variantes `panel` (détail du graphe) et `page` (page projet, plus grand).
- **`ProjectInfos`** (`projets/`, sur `InfoList` de `ui/`) : la liste clé / valeur (contexte, réalisé à, rôle, stack).
- **`CompetencesMobilisees`** (`projets/`) : libellé « Compétences mobilisées · N » + un bloc par compétence (carré + nom en mono gras + phrase de justification), séparés par des filets.
- **`ProjectCard`** (`projets/`) : carte de la galerie (capture 16/9, sigle + nom + tag « imposé », contexte · date, résumé, compétences avec leur carré).
- **`ProjectDetail`** / **`CompetenceDetail`** (`projets/`) : panneaux `détail — projet` / `détail — compétence` du graphe.
- **`SkillTile`**, **`SelectableRow`** / **`ListRow`** (`ui/`) : tuiles et lignes de la vue liste.
- **`Pane`** (barre de titre intégrée, variante `active`), **`Button`** / **`ButtonLink`** (`primary` / `secondary`), **`Tag`**, **`StatusBar`**, **`ToggleGroup`** (graphe / liste), **`Legend`**.
- Accueil (`components/accueil/`) : **`WorkspaceCard`** (tuile vers une rubrique) et **`Vignette`** (son mini-croquis).
Règle : si deux pages affichent la même info (ex. détail d'un projet dans le graphe et sur sa page), elles utilisent **le même composant**.
 
### Ton des textes
- Première personne, simple et factuel. **Pas de slogan** (le « Apprendre, c'est créer des connexions » a été rejeté : ça ne sonne pas comme moi).
- Les textes réflexifs (phrases sur les liens, retours d'expérience, projet pro) sont écrits par moi. Ne pas en inventer : laisser des emplacements `[À compléter]` si l'info manque.
- Ne pas inventer de dates ni d'associations projet ↔ compétence : ce sont des données à confirmer dans `src/data/`. Les associations visibles dans les maquettes sont des exemples.
 
## Arborescence des pages
- `/` : accueil (présentation, photo, accès aux rubriques)
- `/graphe` : graphe interactif + bascule **vue liste** toujours visible
- `/projets` : galerie de tous les projets
- `/projets/[slug]` : page d'un projet (description, illustration, stack, compétences, liens, retour d'expérience)
- `/parcours` : frise chronologique (formation, stage, alternance, perso)
- `/projet-pro` : partie réflexive, identité professionnelle, perspectives
## Source de données unique
Toutes les vues (graphe, liste, galerie, pages projet, parcours) lisent **les mêmes fichiers** dans `src/data/`. On n'écrit jamais une info en dur dans un composant.
 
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
  note?: string;     // phrase réflexive (affichée dans le détail)
}
```
 
- `src/data/projets.ts`, indexé par `slug`. Champs attendus par les maquettes : nom, **photo** (vignette ronde, facultative) et **initiales** (repli), capture, description courte, contexte (IUT / alternance / stage / perso), date, équipe, rôle, stack, **imposé** (booléen : Níðhöggr, T3-T4), liens (dépôt, prod), ce que j'ai construit, retour d'expérience (`marche`, `coince`, `garde`), justification par compétence.
- `src/data/competences.ts` : les 6 compétences avec leur libellé du référentiel (ex. Collaborer — « Travailler dans une équipe informatique » ; libellés à vérifier dans le référentiel officiel).
- `src/data/parcours.ts` : étapes avec date de début / fin, type (`formation` | `stage` | `alternance` | `perso`), en cours (booléen), titre, lieu, description, tags, projets liés (slugs).
 
Compétences du référentiel BUT : **Réaliser, Optimiser, Administrer, Gérer, Conduire, Collaborer**.
 
## Accessibilité (non négociable)
- Le graphe est un bonus visuel : **tout son contenu existe aussi en vue liste**, en HTML sémantique, navigable au clavier et lisible par un lecteur d'écran. Idem pour le croquis des niveaux de compétences. Le parcours est directement en HTML (`<ol>`).
- Les photos de projet ont un `alt` (ou `alt=""` + nom du projet juste à côté si elles sont décoratives) ; les initiales de repli sont `aria-hidden`.
- Respecter `prefers-reduced-motion` : pas d'animation en chaîne si l'utilisateur l'a désactivée.
- Contrastes WCAG AA, `alt` sur toutes les images, focus visible, un seul `h1` par page.
- Les barres de titre des panneaux sont des `h2` ; la bascule graphe / liste et la navigation du haut utilisent `aria-current="page"` ; l'élément sélectionné dans une liste a `aria-current="true"`.
- Palette de commandes `Ctrl+K` pour chercher (projets, compétences, technos), utilisable entièrement au clavier.
## SEO
- `metadata` / `generateMetadata` renseignés sur chaque page (title, description, Open Graph)
- `sitemap.ts` et `robots.ts` générés au build
- Le contenu principal doit être dans le HTML pré-rendu, pas seulement injecté par le JS du graphe
## Arborescence du code
```
src/
  app/                 # routes (App Router)
  components/
    accueil/           # tuiles et mini-croquis de la page d'accueil
    graph/             # tout ce qui touche à Cytoscape (client only) + GraphExplorer (page /graphe)
    projets/           # composants propres aux projets (ProjectHeader, ProjectInfos, ProjectCard, panneaux de détail…)
    ui/                # composants génériques (Pane, Button, Tag, Sigle, NodeIcon, StatusBar…)
  data/                # types + contenu (source unique)
  lib/                 # fonctions utilitaires (construction du graphe, voisins d'un nœud…)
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
 
À la fin de chaque ajout ou modification, **proposer un titre de commit** (en français, court, dans le style des commits existants : « Ajout du … »), en dernière ligne de la réponse.