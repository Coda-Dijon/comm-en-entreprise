# Communication en entreprise : la mission rebelle

![Couverture du deck : « La mission rebelle », titre jaune façon logo de film et deux sabres lasers croisés](docs/cover.png)

Formation de deux jours (11h15) sur la communication en entreprise, avec un fil rouge dans l'univers Star Wars.

## Contenu du dépôt

| Fichier ou dossier          | Contenu                                                    |
|-----------------------------|------------------------------------------------------------|
| `concepts.md`               | Glossaire des concepts et des formats d'animation          |
| `slides.md`                 | Deck Slidev : couverture, programme, puis import des parties |
| `00.embarquement/` … `10.cloture-et-evaluation/` | Slides de chaque module (`slides.md`), dont `04.process-com/` |
| `HISTOIRE.md`               | L'histoire globale : chapitres, arcs des personnages, points à valider |
| `ARTEFACTS.md`              | Check-list du matériel à préparer pour les activités |
| `artefacts/`                | Matériel prêt à imprimer (fiche sentiments et besoins) |
| `process-comm/`             | Support Process Com d'origine et fiches à imprimer |
| `components/`               | Illustrations, logo, texte déroulant et sabres lasers (composants Vue en SVG et CSS) |
| `theme/`, `setup/`          | Thème Signal, repris du cours 50 nuances de T.D.D          |
| `styles/`                   | Habillage galaxie et compléments de style propres à ce cours |
| `global-bottom.vue`         | Lecteur de la musique d'ouverture (fichier audio non fourni) |
| `docs/cover.png`            | Capture de la couverture, affichée dans ce README          |
| `CREDITS.md`                | Sources de la citation, des modèles illustrés et des polices          |
| `.github/workflows/slides.yml` | Build et déploiement du deck sur GitHub Pages          |

## Lancer les slides

Prérequis : Node.js 20 ou plus.

```bash
npm install

# Serveur de développement (http://localhost:3030)
npm run dev

# Site statique dans dist/
npm run build

# Export PDF (nécessite playwright-chromium)
npm run export
```

En présentation : `→` / `Espace` pour avancer, `o` pour la vue d'ensemble, `p` pour le mode présentateur. Les notes du formateur (consignes, matériel, variantes) sont dans les notes de chaque slide.

## Déploiement

Chaque push sur `main` (ou un lancement manuel depuis l'onglet Actions) construit le deck et le publie sur GitHub Pages : <https://coda-dijon.github.io/comm-en-entreprise/>.

À faire une fois dans le dépôt : *Settings → Pages → Build and deployment → Source : GitHub Actions*.

La musique d'ouverture (`public/audio/opening.mp3`) est versionnée, donc publiée avec le site : vérifiez que vous avez le droit de la diffuser publiquement.

## Musique d'ouverture

La couverture, « Il y a bien longtemps… » et chaque texte déroulant (l'ouverture, puis l'intro de chaque chapitre) jouent une musique. Elle s'arrête en fondu dès qu'on passe à une autre slide, et repart du début au chapitre suivant.

La piste est `public/audio/opening.mp3`. Pour en changer, remplacez ce fichier. Sans fichier, rien ne se passe.

- Le navigateur bloque le son tant qu'on n'a pas interagi avec la page : la musique démarre au premier clic ou à la première touche.
- Pour la jouer dès la couverture, cliquez une fois sur la slide avant de commencer.
- Elle ne joue ni à l'export, ni dans la vue présentateur. Sur deux écrans, elle ne sort que de la fenêtre projetée.
- Pour changer les slides qui jouent la musique, ajoutez ou retirez `music: true` dans leur frontmatter.
