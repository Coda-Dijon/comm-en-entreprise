---
layout: section
number: 5
part: Visual management
---

# Visual <mark>management</mark>

Scène de la carte de la galaxie · 60 minutes.


---
layout: statement
class: chapter-slide
transition: film
---

<ChapterText episode="Chapitre V" title="La carte de la galaxie">

Premier matin sur la base. Une décision a été prise cette nuit : le convoi part à 6h. Elle se cache quelque part dans un fil de quarante messages.

Lando ne l'a jamais vue. Han jure qu'on avait dit 8h. C-3PO propose de relire les quarante messages, dans l'ordre, à voix haute.

Leia tranche : désormais, tout ce qui compte sera visible, sur une carte, sous les yeux de toute l'équipe.

</ChapterText>

---

<span class="kicker">Connexion · en groupe · 10'</span>

<Artefacts :items="[['05-visual-management/fil-comlink.html', 'Le fil du comlink']]" />

# Où est la décision ?

<span class="scene">Le départ à 6h a été décidé cette nuit, quelque part dans le fil du comlink</span>

<p class="lead">Combien de temps faut-il pour retrouver <mark>une décision</mark> dans un fil de <mark>40 messages</mark> ?</p>

<div class="find-row">
<p>Chronométrez-vous sur le fil affiché : <strong>quelle heure</strong>, <strong>quel lieu</strong>, <strong>qui est au courant</strong> ?</p>
<Chrono label="Recherche en cours" found="Décision trouvée en" />
</div>

<style scoped>
.find-row { display: flex; align-items: center; justify-content: space-between; gap: 32px; margin-top: 18px; }
.find-row p { margin: 0; max-width: 560px; }
</style>

<!--
Projeter le fil (lien en haut à droite) et lancer le chronomètre du slide (« Démarrer »). Cliquer sur « Trouvé ! » quand une équipe a les trois réponses : une mini alarme sonne et le temps reste affiché. Question aux équipes : quelle heure, quel lieu, qui est au courant ? On arrête quand une équipe a les trois réponses.
Dans l'histoire : la décision « départ à 6h, hangar nord » est au message 27, Han écrit encore « Ok pour 8h » au message 31, et Lando n'est ni dans le canal ni mentionné.
Le bouton « Révéler » surligne les messages 27 et 31 pour le débrief. La version imprimée (un exemplaire par équipe) a une page de réponses pour l'équipe d'animation.
-->

---

<span class="kicker">Concepts</span>

# Rendre visible

<div class="grid-3">
<div class="card">
<h3>Rendre visible</h3>

L'information est sous les yeux de toute l'équipe, pas dans une boîte mail.

</div>
<div class="card">
<h3>Structurer</h3>

On voit d'un coup d'œil les étapes, les liens, les blocages.

</div>
<div class="card">
<h3>Prioriser</h3>

Ce qui compte ressort. Le reste passe au second plan.

</div>
</div>

<div style="margin-top: 20px">
<IllusKanban />
</div>

---

<span class="kicker">Concepts</span>

# La grammaire visuelle

<div class="grid-3 gram-grid">
<div class="card"><h3>Métaphore</h3><p>Une image qui porte le sens.</p><IllusGrammaire kind="metaphore" /><p class="gram-ex">Ex. : Le voilier</p></div>
<div class="card" v-click><h3>Ordonner</h3><p>Mettre dans le temps ou par priorité.</p><IllusGrammaire kind="ordonner" /><p class="gram-ex">Ex. : La frise</p></div>
<div class="card" v-click><h3>Délimiter</h3><p>Séparer ce qui ne va pas ensemble.</p><IllusGrammaire kind="delimiter" /><p class="gram-ex">Ex. : Dedans / dehors</p></div>
<div class="card" v-click><h3>Relier</h3><p>Des flèches : causes, dépendances.</p><IllusGrammaire kind="relier" /><p class="gram-ex">Ex. : La carte des dépendances</p></div>
<div class="card" v-click><h3>Grouper</h3><p>Rassembler par familles, les nommer.</p><IllusGrammaire kind="grouper" /><p class="gram-ex">Ex. : Les familles de post-its</p></div>
<div class="card" v-click><h3>Cartographier</h3><p>Une vue d'ensemble : qui est où.</p><IllusGrammaire kind="cartographier" /><p class="gram-ex">Ex. : La carte des parties prenantes</p></div>
</div>

<style scoped>
.gram-grid { gap: .7rem; }
.gram-grid .card { padding: .55rem .9rem .5rem; display: flex; flex-direction: column; gap: .2rem; }
.gram-grid h3 { margin: 0; font-size: 1.05em; }
.gram-grid p { margin: 0; font-size: .78em; line-height: 1.3; }
.gram-grid .gram { margin: .15rem auto; max-height: 104px; width: auto; max-width: 100%; }
.gram-grid .gram-ex { color: var(--hl); font-weight: 700; }
</style>

<!--
Chaque verbe a son exemple dessiné : le voilier (métaphore, très utilisé en rétrospective), la frise, dedans/dehors, la carte des dépendances, le regroupement par familles, la carte des parties prenantes.
Demander au groupe : « Lequel de ces dessins servirait pour expliquer le départ à Lando ? »
-->

---

<span class="kicker">Concepts</span>

# Une idée par post-it

<div class="cols with-photo-side">
<div>

- **Une seule idée** par post-it
- En **capitales**, au feutre épais
- **Lisible à 3 mètres**
- Une **couleur par type** : étape, obstacle, décision

</div>
<div class="storm__row" style="grid-template-columns: 1fr 1fr">
<div class="sticky">PASSER PAR LA CEINTURE</div>
<div class="sticky sticky--ghost">DÉCISION : PARTIR À 6H</div>
</div>
</div>

<div class="photo--side">
<IllusPostIts />
</div>

---

<span class="kicker">Pratique · en équipes · 25'</span>

<Artefacts :items="[['05-visual-management/fil-comlink.html', 'Le fil (imprimé)'], ['05-visual-management/exemple-carte-mission.html', 'Exemple de carte']]" />

# La carte de la mission

<span class="scene">Leia : « Demain matin, je veux que n'importe qui comprenne le plan du départ en 30 secondes. Lando compris. »</span>

<div class="cols">
<div>

**Votre mission :** transformer le fil de 40 messages en **une carte du départ du convoi**, sur un paperboard.

1. **Fouillez le fil (8')** : surlignez ce qui compte vraiment
2. **Une idée par post-it (7')** : une couleur par type
3. **Assemblez la carte (10')** : le trajet, de la base jusqu'à la sortie de la ceinture

</div>
<div class="box">

### La carte doit répondre à

- **Quand, où ?** l'heure et le lieu du départ
- **Les étapes** : du chargement à la ceinture
- **Les obstacles** : la patrouille, ses horaires
- **Qui fait quoi ?** les caisses, Mon Mothma…
- **Ce qui reste flou** : qui n'est pas au courant ?

</div>
</div>

<!--
But de l'activité : passer d'une information noyée dans un fil (la connexion) à une information visible, que tout le monde comprend d'un coup d'œil. Le test, c'est la conclusion : une autre équipe doit lire la carte sans explication.
Distribuer le fil imprimé (un exemplaire par équipe, lien en haut à droite), des post-its de trois couleurs (étapes, obstacles, décisions), feutres épais, gommettes, un paperboard par équipe.
Ce qu'il y a dans le fil : caisses au hangar à 5h30 (Cassian), départ 6h hangar nord (Leia, msg 27), patrouille dans la ceinture vers 7h, ceinture en plein jour déconseillée, Mon Mothma valide. Les pièges : Han croit encore 8h (msg 31), Lando n'est pas prévenu, les 12 points de C-3PO ne sont pas tranchés. Une bonne carte les montre (zone « à clarifier »).
Montrer l'exemple (la réparation du Faucon, faite main, pas trop belle) pour la forme, pas pour le contenu : les équipes ne doivent pas la recopier.
La carte sert ensuite au conseil, qui doit choisir la route du convoi (module suivant).
-->
---

<span class="kicker">Conclusion · 10'</span>

# La carte parle seule

<p class="lead">Un membre présente la carte de son équipe à une autre équipe… <mark>sans la commenter</mark>.</p>

L'autre équipe raconte ce qu'elle comprend. Qu'est-ce que la carte dit bien ? Qu'est-ce qui manque ?
