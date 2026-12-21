---
layout: section
number: 0
part: Embarquement
---

# <mark>Embarquement</mark>

Jour 1 · 9h30 · 25 minutes pour former l'équipage.

---

<span class="kicker">Énergiseur · en groupe · 5'</span>

# Count to 33

<span class="scene">Avant le départ, l'équipage calibre l'hyperdrive : tout le monde doit être synchrone</span>

<div class="cols">
<div>

1. **Debout, en cercle.** On compte de **1 à 33**, un nombre par personne, dans le sens du cercle
2. Un **multiple de 3** ou un nombre **qui contient un 3** ? On ne le dit pas : on **rugit comme Chewbacca**
3. Une erreur, une hésitation ? **Tout le monde repart à 1**
4. **Le 33** : tout l'équipage rugit ensemble

</div>
<div class="count33">
<div class="box">

### Entre deux essais

Trop facile ? <br/>
Chaque rugissement **inverse le sens** du cercle

</div>
<PublicImg class="count33__chewie" src="artefacts/00-embarquement/images/chewbacca.png" alt="Chewbacca qui rugit" />
</div>
</div>

<style>
.count33 { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.count33 .box { align-self: stretch; }
.count33__chewie { height: 250px; filter: drop-shadow(0 0 18px rgba(255, 232, 31, .25)); }
</style>

<!--
Nombres à rugir : 3, 6, 9, 12, 13, 15, 18, 21, 23, 24, 27, 30, 31, 32, 33.
Pas de matériel. Si le groupe dépasse dix personnes, faire deux cercles qui se lancent un défi.
Laisser échouer deux ou trois fois avant de proposer les 30 secondes de stratégie : c'est là que le groupe se met à communiquer.
Débrief sur la slide suivante.
-->

---

<span class="kicker">Débrief · en cercle · 5'</span>

# Qu'est-ce qui <mark>s'est passé</mark> ?

<span class="scene">L'hyperdrive est calibré. Avant de partir, l'équipage regarde comment il y est arrivé</span>

<div class="grid-2 debrief">
<div class="card">
<span class="card__key">Les faits</span>

Qu'avez-vous **remarqué** pendant les essais ? Qu'est-ce qui a changé entre le premier et le dernier ?

</div>
<div class="card">
<span class="card__key">Le ressenti</span>

Qu'avez-vous **ressenti** quand tout le monde repartait à 1 ? Et au 33 ?

</div>
<div class="card is-key">
<span class="card__key">Ce qui a aidé</span>

Qu'est-ce qui vous a **aidés à réussir** ? Qui a pris la parole, et comment ?

</div>
</div>

<!--
Des questions ouvertes, une à la fois : laisser le silence faire son travail, ne pas répondre à la place du groupe.
Faire parler les faits avant les interprétations, puis le ressenti, puis le sens.
Ce qui revient souvent : se regarder, garder le rythme, s'écouter, une règle claire et visible de tout le monde, quelqu'un qui propose une stratégie, le droit à l'erreur.
Lien avec la suite : s'écouter, se regarder, se mettre d'accord sur des règles. C'est le premier geste collectif de l'équipage, avant même de se présenter.
Noter au paperboard les mots du groupe : on pourra y revenir pendant les deux jours.
-->

---

<span class="kicker">Le fil rouge</span>

# La mission

<p class="lead">Une équipe rebelle doit rejoindre une <mark>base cachée</mark> pour remettre des informations décisives.</p>

<div class="grid-2">
<div class="card">
<span class="card__key">Jour 1 · Le voyage</span>

L'équipe se forme et traverse des territoires hostiles. Il faut s'écouter, se transmettre des messages et s'adapter quand le plan change.

</div>
<div class="card">
<span class="card__key">Jour 2 · La base</span>

L'équipe arrive, cartographie la mission, rend compte au conseil, décide de la route, fait le bilan et affronte les tensions.

</div>
</div>

---

<span class="kicker">Le fil rouge</span>

# L'équipage

| Archétype              | Personnage        | Ce qu'il incarne au travail                       |
|------------------------|-------------------|---------------------------------------------------|
| **Le Capitaine**       | Leia Organa       | Dirige, rassemble, décide vite                    |
| **Le Guerrier loyal**  | Han Solo          | Fonce, parle franchement, défend l'équipe à haute voix |
| **L'Érudit**           | C-3PO             | Connaît les protocoles, parle longtemps, détaille tout |
| **La Pragmatique**     | Cassian Andor     | Va à l'essentiel, refuse le flou                  |
| **Le Voyageur discret** | Luke Skywalker   | Réfléchit, doute, n'ose pas trancher en public    |
| **Le Messager**        | Lando Calrissian  | Sociable, négocie, fait le lien avec l'extérieur  |
| **Le Cœur**            | Chewbacca         | Veille sur tout le monde, sent quand l'ambiance se tend  |

<div class="crew-chief" v-click>
<span class="crew-chief__tag" >La hiérarchie</span>
<p><strong>Mon Mothma</strong>, cheffe de l'Alliance rebelle. Elle n'est pas dans l'équipage : elle préside le conseil et valide les missions. C'est à elle qu'on rend compte.</p>
</div>

<style scoped>
.crew-chief { display: flex; align-items: center; gap: 16px; margin-top: 14px; padding: 10px 16px; border: 1px solid var(--line); border-left: 4px solid var(--accent); border-radius: 8px; }
.crew-chief__tag { flex: none; font-family: var(--title); font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: var(--accent); }
.crew-chief p { margin: 0; font-size: 17px; line-height: 1.4; }
</style>

<!--
Mon Mothma ne se tire pas au sort : c'est le personnage de la hiérarchie. On la retrouve dans les quatre oreilles (module 01), puis dans la scène du changement d'itinéraire (module 03), où Leia doit obtenir son accord.
-->

---
layout: statement
---

# Un personnage est <mark>un comportement</mark>,<br>pas une personne.

Quand on parle de Han ou de Boba Fett, on parle d'une façon d'agir. Jamais de quelqu'un dans la salle.

---

<span class="kicker">Pratique · tour de table · 7'</span>

<Artefacts :items="[['00-embarquement/fiches-personnage.html', 'Fiches personnage']]" />

# Prenez votre personnage

<p class="lead">Tirez votre personnage, puis dites en <mark>une phrase</mark> ce qu'il apporte à l'équipe.</p>

> « Je suis Cassian. J'apporte de la clarté : je demande toujours ce qu'on attend de nous. »

<!--
Mode d'attribution : tirage au sort, choix libre ou contre-emploi.
Travailler en petits groupes de 7 au plus : chaque personnage est joué une seule fois. Dans un groupe plus petit, les personnages non attribués restent des personnages de l'histoire.
Chaque personnage a un arc sur les deux jours : voir HISTOIRE.md.
-->
