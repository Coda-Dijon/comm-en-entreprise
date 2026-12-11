# Artefacts à préparer

Tout le matériel que demandent les activités du deck, module par module. Chaque ligne indique la slide concernée (par son titre, car les numéros changent quand on ajoute des slides).

Légende : `[x]` existe déjà dans le dépôt · `[ ]` à créer.

Les imprimables sont des pages HTML dans `artefacts/`, qui partagent `artefacts/print.css`. Les ouvrir dans Chrome et imprimer en A4, marges « aucune », « graphiques d'arrière-plan » coché.

Chaque slide d'activité porte un lien vers ses imprimables, en haut à droite (composant `<Artefacts>`). Le dossier est servi avec le site grâce au lien symbolique `public/artefacts`, donc **tout ce qui est dans `artefacts/` est publié sur GitHub Pages**, y compris les fiches secrètes et les images ajoutées.

## Matériel commun aux deux jours

- [ ] **Bâton de parole** : un sabre laser en mousse ou une figurine (règles de la mission)
- [ ] **Minuteur visible** de toute la salle : time timer ou minuteur projeté
- [ ] **Paperboard « Parking lot »**
- [ ] **Post-its** de trois couleurs, **feutres épais**, gommettes, pâte adhésive
- [x] **Musique d'ouverture** : `public/audio/opening.mp3` (vérifier les droits avant toute diffusion publique)

## 00 · Embarquement

- [ ] **Cartes talisman** (« Votre carte talisman ») : 30 à 40 images de l'univers (planètes, vaisseaux, objets) ou cartes de type Dixit
- [x] **Cartes personnage** (« Prenez votre personnage ») : 7 cartes (Leia, Han, C-3PO, Cassian, Luke, Lando, Chewbacca), un jeu par petit groupe
  - [x] Une **fiche personnage** d'une demi-page par rôle : posture, phrases typiques, point fort, angle mort, et l'arc du personnage sur les deux jours (voir `HISTOIRE.md`) : `artefacts/00-embarquement/fiches-personnage.html`
    - [x] Les **portraits** : un fichier par personnage dans `artefacts/00-embarquement/images/` (`leia`, `han`, `c3po`, `cassian`, `luke`, `lando`, `chewbacca`), en PNG détouré sur fond transparent (`.jpg` et `.webp` acceptés)
- [ ] **Enveloppe des promesses** (« Votre promesse ») : on y range les post-its jusqu'à la clôture

## 01 · Fondamentaux

- [x] **Message du vent** (« Le message du vent ») : 4 messages à plier, un par ligne, et la grille du formateur pour noter ce qui a survécu : `artefacts/01-fondamentaux/message-du-vent.html`
- [x] **Mur du conseil de guerre** (« Trois mots ») : l'affiche à coller en haut du paperboard : `artefacts/01-fondamentaux/mur-du-conseil.html`

## 02 · Types de communication

- [x] **Carnets Specifier and Artist** (« Specifier and Artist ») : un carnet par personne, 7 cases pliables : `artefacts/02-types-de-communication/carnet-specifier-artist.html`
- [x] **Mots de départ** : 16 cartes, 8 concrets et 8 abstraits : `artefacts/02-types-de-communication/mots-de-depart.html`
- [x] **Opération Hangar Nord** (« Opération Hangar Nord », « Comment on joue ») : `artefacts/02-types-de-communication/hangar-nord.html`
  - [x] 4 **cartes canal** avec leur contrainte (R2-D2, messager, signal lumineux, holo-message)
  - [x] Le **message** imprimé, pour l'escouade qui envoie (4 exemplaires)
  - [x] 4 **fiches de réception** : Où ? Quand ? Qui ? Que faire ? Confirmation renvoyée ?
  - [x] 1 **feuille de score**, avec les réponses attendues
  - [ ] Une lampe de téléphone ou une lampe torche pour le signal lumineux, des feuilles A4 pour le holo-message
- [x] **Grille « Quel canal pour quel message ? »** (« Quel canal pour quel message ? ») : le tableau de la slide et 5 lignes pour ses propres messages : `artefacts/02-types-de-communication/grille-canal.html`

## 03 · Adapter sa communication

- [x] **Fiche secrète de Mon Mothma** (« Le changement d'itinéraire ») : trois versions, une par rotation (la prudente, la pressée, la diplomate), avec ce qu'elle veut entendre, ce qui l'agace, ses phrases et sa condition d'accord : `artefacts/03-adapter-sa-communication/changement-itineraire.html` (2 feuilles par trio, en recto seul)
- [x] **Fiche de rôle de Leia** : la situation, les trois options (route prévue, ceinture, report) et les conseils de préparation, dans le même fichier
- [x] **Grille de l'observateur** : les quatre critères de la slide, ce qui a débloqué, un conseil pour Leia : `artefacts/03-adapter-sa-communication/grille-observateur.html` (3 par trio)
- [x] **Carte « Votre phrase d'adaptation »** au format carte de visite, 10 par feuille : `artefacts/03-adapter-sa-communication/carte-phrase-adaptation.html`

## 04 · Process Com

- [x] **Fiche de notes « Parle-moi de ton rêve »** (« Parle-moi de ton rêve », « Relisez vos notes ») : une demi-page par personne, avec une colonne « mots exacts » et une colonne « type supposé » : `artefacts/04-process-com/notes-reve.html`
- [x] **Mémo des mots par type** : les six types et leurs mots typiques sur une page, pour relire ses notes : `artefacts/04-process-com/memo-mots.html`
- [x] **Plans de vaisseau vierges** (« Le vaisseau des autres », « Votre vaisseau ») : six compartiments à numéroter de 1 à 6 autour du réacteur, une case « indice ». Prévoir un plan par autre membre du sous-groupe, plus un pour soi (environ 5 par personne) : `artefacts/04-process-com/fiche-vaisseau.html` (page 1 : le vaisseau des autres, page 2 : mon vaisseau)
- [x] **Affiche des règles** du « Vaisseau des autres » : hypothèse, indices observés, dernier mot à la personne, droit de passer : `artefacts/04-process-com/regles-vaisseau.html`
- [x] **Quadrant Process Com** : `process-comm/print/quadrant-pcm.pdf`, repris dans le deck (« Les six pilotes sur deux axes »)
- [x] **Photos des personnages** (les six slides « Le type … ») : une image de film par personnage, au format paysage 16:9, dans `public/images/pcm/` (`lando`, `chewbacca`, `han`, `c3po`, `leia`, `luke`, en `.jpg`, `.png` ou `.webp`). Attention : ce dossier est publié avec le site
- [x] **Fiches des six types** : `process-comm/print/types-personnalité.pdf`, reprises dans le deck (une slide par type)
  - Les PDF contiennent des photos de personnes réelles : à n'utiliser qu'en salle, imprimés, et pas sur le site publié
- [x] **Lien vers le test en ligne** : <https://owlnext-fr.github.io/process-gomme/> (sur la slide de conclusion)
- [x] Un **QR code** vers le test : `artefacts/04-process-com/qr-test.svg`, imprimé sur le plan « Mon vaisseau »

## Jour 2 · Retour sur le Jour 1

- [x] **Count to 33** (énergiseur d'ouverture) : aucun matériel, seulement de la place pour un cercle debout

- [x] **Cartes tweet** (« 1-2-Tweet : qu'est-ce que la veille a changé ? », et « 1-2-Tweet » du module 06) : gabarit de 280 caractères, avec un mot-dièse, 4 cartes A6 par feuille : `artefacts/jour-2/cartes-tweet.html`

## 05 · Visual management

- [x] **Le fil de 40 messages** (« Où est la décision ? ») : un faux fil de comlink, projeté (avec chronomètre et bouton « Révéler ») ou imprimé (2 pages par équipe, plus une page de réponses pour le formateur). La décision « départ à 6h » est au message 27, Lando n'est jamais mentionné, Han parle encore de 8h au message 31 : `artefacts/05-visual-management/fil-comlink.html`. Les avatars reprennent les portraits des fiches personnage
- [x] **Exemple de carte de mission** (« La carte de la mission ») : simple et pas trop belle, pour ne pas intimider. Une autre mission que celle des participants (« Réparer le Faucon »), pour qu'ils ne la recopient pas : `artefacts/05-visual-management/exemple-carte-mission.html` (A4 paysage, à projeter ou à afficher)
- [ ] Un **paperboard par équipe**, post-its de trois couleurs (étape, obstacle, décision)

## 06 · Prendre la parole

- [x] **Fiche de retour** (« Le compte rendu au conseil ») : clarté, structure, présence, avec une force et une piste. A4 paysage, une par participant, une ligne par binôme : `artefacts/06-prendre-la-parole/fiche-retour.html`
- [x] **Carte des amorces** (« Oser intervenir ») : les cinq amorces, à garder sur soi. 10 cartes de visite par feuille : `artefacts/06-prendre-la-parole/carte-amorces.html`

## 07 · Facilitation

- [x] **Cartes comportement** (« Qui joue quoi ? ») : Yoda, Mace Windu, l'Empereur, C-3PO, Han, Luke, plus Lando et Boba Fett en réserve, et 2 cartes « participant normal ». 10 cartes par feuille, avec la façon de jouer et une réplique : `artefacts/07-facilitation/cartes-comportement.html`
- [x] **Fiche de l'observateur** du Daily Stand-up from hell : une ligne par participant, « carte devinée », 2 par feuille : `artefacts/07-facilitation/fiche-observateur-daily.html`
- [x] **Tableau du daily** fictif : une colonne par étape de la mission, quelques tickets. Deux pièges : le ticket bloqué de Luke, et « Prévenir Lando » sans personne. A4 paysage (agrandir en A3) : `artefacts/07-facilitation/tableau-daily.html`
- [x] **Cartes sujet** (« Votre mini-réunion ») : choisir entre deux routes, répartir les tours de garde, décider quoi laisser derrière soi, plus un sujet libre. Le contexte et les positions, pas la question : l'animateur prépare sa question ouverte et son invitation sur la carte : `artefacts/07-facilitation/cartes-sujet.html`

## 08 · Feedback

- [x] **Fiche sentiments et besoins** : `artefacts/sentiments-besoins.html` (A4 recto), une par binôme
- [x] **Mémo DESC et CNV** (« Préparer un feedback avec DESC », « Le débriefing après le combat ») : les deux méthodes côte à côte, avec l'exemple de Han et Luke, et les quatre gestes pour recevoir. 2 par feuille : `artefacts/08-feedback/memo-desc-cnv.html`
- [x] **Carte « Garder, essayer »**, une par personne, 4 cartes A6 par feuille : `artefacts/08-feedback/carte-garder-essayer.html`

## 09 · Freins et inconfort

- [x] **Feuilles d'écriture** (« Une minute d'écriture »), 2 par feuille : `artefacts/09-freins-et-inconfort/feuille-ecriture.html`
- [ ] Des **enveloppes** pour ceux qui veulent garder leur texte
- [x] **Affiche du triangle dramatique** et du triangle des gagnants (« Le triangle dramatique », « Sortir du triangle ») : A4 paysage (agrandir en A3) : `artefacts/09-freins-et-inconfort/affiche-triangles.html`
- [x] **Fiche sentiments et besoins** : `artefacts/sentiments-besoins.html`, une par trio
- [x] **Cartes tension** (« À chaud, puis en CNV ») : 4 cartes (Lando → Leia, Luke → Han, Cassian → C-3PO, Leia → Boba Fett), avec la réplique à chaud, et une partie pliée pour B : `artefacts/09-freins-et-inconfort/cartes-tension.html` (page 1, une feuille par trio). Imprimer en recto seul
  - [x] La **carte secrète de Leia** (page 2) : pourquoi elle a écarté Lando (son contact à Mos Eisley était surveillé)
- [x] **Fiche de l'observateur** : rôle du triangle pris à chaud, changement en CNV, vrai ou faux sentiment. 2 par feuille, une par trio : `artefacts/09-freins-et-inconfort/fiche-observateur-cnv.html`
- [x] **Script de Boba Fett** (« Boba Fett vous coupe la parole ») : trois niveaux d'intensité, avec des répliques, les règles de sécurité (le mot « Pause ») et ce qui fait céder Boba : `artefacts/09-freins-et-inconfort/script-boba-fett.html`
- [x] **Fiche Troïka** (variante) : les quatre temps et les règles de confidentialité, 2 par feuille : `artefacts/09-freins-et-inconfort/fiche-troika.html`

## 10 · Clôture et évaluation

- [x] **Échelle de 1 à 10** au sol (« Où en êtes-vous ? ») : les chiffres, 2 par feuille : `artefacts/10-cloture-et-evaluation/echelle-1-10.html`
- [ ] Du **ruban adhésif** pour tracer la ligne au sol
- [ ] Les **post-its de promesse** de l'embarquement
- [x] **Quiz d'évaluation** (« Évaluation ») : 20 questions sur les concepts du cours, 18 fermées (11 à choix simple, 7 à choix multiples) et 2 ouvertes. Copie étudiant de 3 pages : `artefacts/10-cloture-et-evaluation/quiz.html`. Corrigé et barème sur 20, pour le formateur : `quiz-corrige.html`. Les questions sont dans `quiz-data.js`, partagé par les deux. Les trois fichiers sont ignorés par git (`.gitignore`) : ni poussés ni publiés
- [x] **Le message ambigu de R2-D2** (« Un message ambigu ») imprimé, 2 sujets par feuille, avec la **grille de correction** sur 10 et un exemple de réponse : `artefacts/10-cloture-et-evaluation/message-r2d2.html`
