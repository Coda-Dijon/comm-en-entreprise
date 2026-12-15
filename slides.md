---
theme: ./theme
title: Communication en entreprise
info: |
  Communication en entreprise : écouter, choisir son canal, s'adapter, rendre visible,
  faciliter, donner du feedback et dépasser ses freins.
  Fil rouge : une mission rebelle.
lang: fr
colorSchema: dark
canvasWidth: 1280
fonts:
  provider: none
transition: none
mdc: true
exportFilename: communication-en-entreprise
layout: cover
eyebrow: Communication en entreprise · Coda
author: Yoan Thirion
music: true
---

<SwLogo top="La mission" bottom="rebelle" />

<div class="duel"><Saber color="blue" :length="220" /><span class="duel__flash" /><Saber color="red" :length="220" flip /></div>

<p class="subtitle">Deux jours pour traverser la galaxie<br>et apprendre à communiquer en équipe</p>

---

<span class="kicker">Le cours</span>

# Objectifs pédagogiques

À la fin des deux jours, vous saurez :

- **Expliquer** ce qui se joue dans un échange
- **Choisir** le canal adapté à un message selon l'urgence, la complexité et le besoin de trace
- **Adapter** votre message à la personne en face
- **Reconnaître** les six types de la Process Com et parler à chaque personne sur son canal
- **Rendre visible** une information avec le visual management
- **Faciliter** une courte réunion
- **Donner et recevoir** un feedback factuel
- **Identifier** vos freins et réagir à une situation d'inconfort

---

<span class="kicker">Le cours</span>

# Au programme

<div class="cols">
<div>

### Jour 1 · Traverser et se comprendre

| #  | Module                          | Horaire     |
|----|---------------------------------|-------------|
| 00 | Embarquement                    | 9h30–9h55   |
| 01 | Fondamentaux de la communication | 9h55–10h45 |
| 02 | Types de communication          | 11h00–12h00 |
| 03 | Adapter sa communication        | 13h30–14h50 |
| ·  | ROTI du Jour 1                  | 14h50–15h00 |

</div>
<div>

### Jour 2 · Parler, décider, donner et recevoir

| #  | Module                          | Horaire     |
|----|---------------------------------|-------------|
| 04 | Process Com                     | 9h45–11h00  |
| 05 | Visual management               | 11h00–12h00 |
| 06 | Facilitation                    | 13h30–14h20 |
| 07 | Feedback                        | 14h20–15h10 |
| 08 | Freins et situations d'inconfort | 15h25–16h15 |
| 09 | Clôture et évaluation           | 16h15–17h00 |

</div>
</div>

<!--
Chaque module suit le modèle 4C de Training from the Back of the Room :
Connexion, Concepts, Pratique concrète, Conclusion.
-->

---
layout: statement
class: intro
music: true
---

<p class="intro__line">Il y a bien longtemps, dans une galaxie lointaine, très lointaine…</p>

---
layout: statement
class: crawl-slide
music: true
---

<OpeningCrawl episode="Épisode I" title="La mission rebelle">

C'est une période de grande confusion. Dans toute la galaxie, des équipes rebelles perdent leurs messages, se coupent la parole et découvrent leurs blocages bien trop tard.

Pour éviter de nouvelles défaites, de jeunes recrues se réunissent pendant deux jours. Leur but : maîtriser une arme plus puissante qu'un sabre laser, la communication.

Écouter, choisir le bon canal, rendre visible, faciliter, donner du feedback… La mission commence maintenant.

</OpeningCrawl>

---
layout: statement
eyebrow: Jour 1
---

# Traverser <mark>et se comprendre</mark>

L'équipe se forme et prend la route.

---
src: ./00.embarquement/slides.md
---

---
src: ./01.fondamentaux/slides.md
---

---
src: ./02.types-de-communication/slides.md
---

---
src: ./03.adapter-sa-communication/slides.md
---

---
part: Clôture du Jour 1
---

<span class="kicker">Conclusion du Jour 1 · 10'</span>

# Le <mark>ROTI</mark> du Jour 1

<p class="lead">Return On Time Invested : qu'est-ce que cette journée vous a rapporté, pour le temps que vous y avez mis ?</p>

<div class="roti">
<div class="roti__step" v-for="(l, i) in ['Temps perdu', 'Pas grand-chose', 'J\'en ai eu pour mon temps', 'Ça valait le coup', 'Bien plus que le temps investi', 'Je ne m\'attendais pas à autant']" :key="i" :class="`roti--${i}`">
<IllusOutils kind="main" :n="i" />
<strong>{{ i }}</strong>
<span>{{ l }}</span>
</div>
</div>

<div class="cols roti-how">
<div>

1. **En silence**, chaque personne choisit sa note
2. **À trois**, tout le monde lève la main en même temps : de 0 à 5 doigts

</div>
<div class="box box--accent" v-click>

**Un tour rapide**
- Qu'est-ce qui vous a le plus servi aujourd'hui ?
- Qu'est-ce qui vous aurait fait mettre **un point de plus** ?

</div>
</div>

<style scoped>
.roti { display: grid; grid-template-columns: repeat(6, 1fr); gap: .6rem; margin: .6rem 0 1rem; }
.roti__step { display: flex; flex-direction: column; align-items: center; text-align: center; gap: .15rem; padding: .5rem .4rem .6rem; border: 3px solid var(--line); }
.roti__step strong { font-family: var(--title); font-size: 1.3em; line-height: 1; }
.roti__step span { font-size: .72em; line-height: 1.25; color: var(--muted); }
.roti--0 strong { color: var(--sith); }
.roti--2 { border-style: dashed; }
.roti--4 strong, .roti--5 strong { color: var(--hl); }
.roti-how { align-items: start; font-size: .9em; }
.roti-how ul { margin: .3rem 0 0; }
</style>

<!--
ROTI : Return On Time Invested. Une mesure express de la valeur d'une séance, de 0 à 5. Le 2 est le point d'équilibre : « j'ai eu autant que ce que j'ai donné ».
Vote simultané, à main levée, pour que personne ne s'aligne sur les autres. Variante : un post-it sur une échelle dessinée au mur.
Ne pas discuter les notes : on demande ce qui a servi, et ce qui aurait valu un point de plus. Les notes basses ne se justifient pas en public si la personne ne le souhaite pas.
Noter la répartition (un histogramme au paperboard) et la garder : on la relit demain matin avec « Le Jour 1 en une carte », et l'équipe d'animation ajuste le Jour 2.
On retrouvera ce geste demain en facilitation, avec le Fist of Five.
-->

---
layout: statement
eyebrow: Jour 2
part: Retour sur le Jour 1
---

# Parler, décider, <mark>donner et recevoir</mark>

L'équipe arrive à la base.

---

<span class="kicker">Retour sur le Jour 1 · en solo, puis en groupe · 10'</span>

# Le Jour 1 en une carte

<span class="scene">Au réveil, à bord du cargo, tout l'équipage raconte le voyage de la veille</span>

<div class="cols">
<div>

1. **En solo (2')** : piochez une carte parmi celles étalées sur la table, celle qui résume le mieux **votre Jour 1**
2. **Le tour (6')** : chaque personne montre sa carte et dit en une phrase pourquoi
3. **Ensemble (2')** : quels mots reviennent ? On les note au paperboard

</div>
<div class="box box--accent">

« J'ai pris cette carte parce que, hier… »

</div>
</div>

<!--
Cartes : images de type Dixit, étalées face visible.
On choisit d'abord en solo et en silence (round individuel), puis on partage (round collectif) : tout le monde parle.
Pas de bonne ou de mauvaise carte : on écoute ce que la personne y voit, on ne l'interprète pas à sa place.
Garder les mots notés au paperboard : on les relit à la clôture.
-->

---

<span class="kicker">Concepts · 5'</span>

# Le photolangage

<div class="cols cols--wide-left">
<div>

<p class="lead">Une <mark>image</mark> sert de support pour dire ce qu'on a du mal à mettre en mots.</p>

- **On parle de l'image**, pas directement de soi : c'est plus facile, et plus sûr
- **Elle ouvre** : chaque personne y voit autre chose, et chaque lecture est juste
- **Tout le monde parle** : le choix se fait en solo, en silence, avant le tour

</div>
<div class="box">

### Quand l'utiliser ?

- Ouvrir ou clore une journée
- Faire un bilan, une rétrospective
- Parler d'un ressenti, d'une ambiance d'équipe

Vous venez de le faire, avec **votre carte du Jour 1**.

</div>
</div>

<p class="source">Photolangage · méthode née à Lyon en 1965 · Claire Bélisle et Alain Baptiste, <em>Photolangage, une méthode pour communiquer en groupe par la photo</em> (1991)</p>

<!--
Le photolangage est une méthode de groupe : on choisit une photo en réponse à une question, puis on s'exprime à partir d'elle. L'image sert de médiation : elle protège la personne et libère la parole.
Les cartes Dixit sont un bon support grand public. N'importe quel jeu d'images variées et ouvertes convient.
Règle d'animation : on ne commente pas le choix des autres, on écoute.
-->

---
src: ./04.process-com/slides.md
---

---
layout: statement
class: crawl-slide
music: true
---

<OpeningCrawl episode="Épisode II" title="La base cachée">

Après une nuit en hyperespace, l'équipage atteint enfin la base cachée. Les informations sont arrivées intactes. Il faut maintenant décider de l'opération finale.

Sur la base, tout s'accélère : les messages s'empilent, le conseil doit choisir la route du convoi, et Mon Mothma a engagé une escorte au caractère difficile, Boba Fett.

L'équipage a appris à s'écouter et à se comprendre. Saura-t-il parler, décider et traverser les tensions ensemble ?

</OpeningCrawl>

---
src: ./05.visual-management/slides.md
---

---
src: ./06.facilitation/slides.md
---

---
src: ./07.feedback/slides.md
---

---
src: ./08.freins-et-inconfort/slides.md
---

---
src: ./09.cloture-et-evaluation/slides.md
---
