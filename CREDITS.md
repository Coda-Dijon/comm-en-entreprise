# Crédits

## Citation

- Bernard Werber, *L'Encyclopédie du savoir relatif et absolu*, Albin Michel, 1993. Citation « Entre ce que je pense… Mais essayons quand même » (module 01). Texte à vérifier sur une édition imprimée avant diffusion.

## Illustrations

Toutes les illustrations sont dessinées pour ce cours, en SVG et en CSS, dans `components/`. Elles s'appuient sur les modèles suivants.

| Composant | Slide | D'après |
|---|---|---|
| `IllusWerber.vue` | Citation (module 01) | Bernard Werber, *L'Encyclopédie du savoir relatif et absolu* (1993) |
| `IllusShannon.vue` | Le modèle émetteur-récepteur (01) | Claude Shannon et Warren Weaver, *The Mathematical Theory of Communication* (1948-1949). La boucle de feedback est un ajout |
| `IllusFourSides.vue` | Le carré de la communication (01) | Friedemann Schulz von Thun, *Miteinander reden* (1981) |
| `IllusKanban.vue` | Rendre visible (05) | Tableau kanban, pratique courante |
| `IllusPostIts.vue` | Une idée par post-it (05) | Pratique courante d'atelier |
| `IllusGrammaire.vue` | La grammaire visuelle (05) | Six croquis d'exemple : voilier, frise, dedans/dehors, carte des dépendances, familles de post-its, carte des parties prenantes ; pratiques courantes de facilitation graphique |
| `IllusOutils.vue` | Préparer sa réunion, La boîte à outils (06) | Scènes de la boîte à outils et schéma question fermée / ouverte, dessin original |
| `IllusCanevas.vue` | Préparer sa réunion (06) | Le canevas de préparation (but, personnes, espace, processus, moi), inspiré d'un canevas de préparation à la facilitation |
| `IllusDaily.vue` | Un daily, normalement (06) | Ken Schwaber et Jeff Sutherland, *The Scrum Guide* (2020) |
| `IllusStandupHell.vue` | Daily Stand-up from hell : l'équipage devant le tableau (06) | Création originale |
| `IllusOsbd.vue` | La Communication Non Violente (07) | Marshall B. Rosenberg, *Les mots sont des fenêtres (ou bien ce sont des murs)* : le « bonhomme OSBD » |
| `IllusCondo.vue` | Un immeuble à six étages (04) | Taibi Kahler, Process Communication Model : l'immeuble de personnalité |
| `IllusVaisseau.vue` | De l'immeuble au vaisseau (04) | Le même modèle transposé sur le plan d'un cargo inspiré du Faucon Millenium (dessin maison), pour la pratique |
| `IllusQuadrant.vue` | Les six pilotes sur deux axes (04) | Quadrant Process Com de `process-comm/print/quadrant-pcm.pdf`, avec l'équipage à la place des photos |
| `IllusKarpman.vue` | Le triangle dramatique et le triangle des gagnants (08) | Stephen B. Karpman (1968) ; Acey Choy, « The Winner's Triangle » (1990) |

## Sketchnote

- **Le feedback** (module 07) : planche dessinée par @blocculus, fournie par l'auteur du cours et découpée en sept images dans `public/images/feedback/` (slides « Qu'est-ce qu'un feedback ? », « Pas seulement l'affaire des managers », « Trois pièges », « Trois règles d'or », « Trois méthodes pour préparer un feedback », « Donnez, et demandez »). Le crédit est affiché sous chaque image (composant `Sketch.vue`).

## Modèles et contenus

- **Méthode DESC** : Sharon Anthony Bower et Gordon H. Bower, *Asserting Yourself* (1976).

- **Photolangage** : méthode née à Lyon en 1965 ; Claire Bélisle et Alain Baptiste, *Photolangage, une méthode pour communiquer en groupe par la photo* (1991). Photolangage est une marque déposée. Les cartes de type Dixit (Libellud) ne sont pas fournies.
- **Process Com** : Taibi Kahler, Process Communication Model (Kahler Communications). Contenu du module 04 adapté du support `process-comm/process-comm.pptx` et des fiches `process-comm/print/` (modèle, six types, quadrant). Les photos de personnes réelles de ces supports ne sont pas reprises dans le deck publié. Process Communication Model est une marque déposée.
- **Triangle des gagnants** : Acey Choy, « The Winner's Triangle », *Transactional Analysis Journal* (1990).
- **Sentiments et besoins** : d'après Marshall B. Rosenberg et les listes du Center for Nonviolent Communication (`artefacts/sentiments-besoins.html`, fiche simplifiée). Listes complètes : Feelings Inventory et Needs Inventory du Center for Nonviolent Communication (cnvc.org), reproduction libre, traduction adaptée (`artefacts/liste-sentiments-besoins.html`).
- **Workshop Tactics** : Charles Burdett, *Workshop Tactics*, Pip Decks (2021), <https://pipdecks.com>. Deux cartes reformulées en français dans le module 06 (Meeting Wizard, d'après Hoier, Hersted et Lausten ; Democratic Discussion, d'après Jim Benson et Jeremy Lightsmith). Les illustrations et le texte des cartes ne sont pas reproduits ; seule la photo du paquet (`public/images/workshop-tactics-box.webp`, issue de pipdecks.com) illustre la référence. Workshop Tactics et Pip Decks sont des marques déposées.
- **Canevas de préparation à la facilitation** : `artefacts/06-facilitation/canevas-facilitation.html`, inspiré d'un canevas de préparation existant (but, personnes et inputs, espace, processus, moi). Liens vers d'autres outils : SessionLab (sessionlab.com/library), Liberating Structures (liberatingstructures.com), Hyper Island Toolbox (toolbox.hyperisland.com), Retromat (retromat.org).
- **Affiche du coda_telier du 4 mars** : `public/images/coda-telier-4-mars.jpg`, issue de la page de l'événement sur guild.host, utilisée en fin de module 09 pour annoncer l'atelier.
- **Ressources de la mission** : `artefacts/09-cloture-et-evaluation/ressources.html` et sa version PDF `ressources.pdf` (générée par `npm run ressources`), présentées sur le dernier slide. Couvertures de livres (`artefacts/09-cloture-et-evaluation/couvertures/`) issues d'Open Library (covers.openlibrary.org), reproduites en vignette pour identifier les ouvrages ; droits réservés aux éditeurs. Les vidéos citées restent hébergées par leurs auteurs sur YouTube.
- **Test en ligne** : <https://owlnext-fr.github.io/process-gomme/>, lien externe proposé en conclusion du module 04.

## Habillage

- `SwLogo.vue` : titre de couverture façon logo de film, dessiné en CSS avec la police Orbitron. Ni le logo ni la police officiels de la saga ne sont utilisés.
- `OpeningCrawl.vue` : texte d'ouverture qui défile en perspective (Épisodes I et II), écrit pour ce cours.
- `EndCredits.vue` : générique de fin (fermeture en iris, puis cartons), écrit pour ce cours.
- `RoundTimer.vue` : minuteur à tours avec mini alarme (Web Audio, sans fichier son), écrit pour ce cours.
- `Chrono.vue` : chronomètre avec bouton « Trouvé ! » et mini alarme, écrit pour ce cours.
- `VideoPreview.vue` : aperçu de vidéo YouTube lancé d'un clic (lecteur youtube-nocookie chargé seulement au clic), écrit pour ce cours. Miniature de la vidéo « Qu'est-ce que la Process Communication Model ? » (chaîne Process Communication Model, module 04) dans `public/images/videos/`, droits réservés à son auteur.
- `ChapterText.vue` : présentation des chapitres, texte posé en fondu puis fondu au noir, écrit pour ce cours.
- `Saber.vue` et `theme/saber.ts` : sabres lasers en CSS. Chaque module a sa couleur de lame (bleu, vert, violet, rouge pour les freins).

## Polices

- Orbitron et Exo 2 : SIL Open Font License, via Fontsource.
- Atkinson Hyperlegible Mono : SIL Open Font License, via Fontsource.
