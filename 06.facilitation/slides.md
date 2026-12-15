---
layout: section
number: 6
part: Facilitation
---

# <mark>Facilitation</mark>

Scène du conseil divisé entre deux routes · 50 minutes.


---
layout: statement
class: chapter-slide
transition: film
---

<ChapterText episode="Chapitre VI" title="Deux routes">

Sur la carte, Luke a enfin osé ajouter la ceinture : le conseil hésite maintenant entre deux routes. Le premier briefing de l'escadron tourne au désastre : personne n'écoute, tout le monde décide.

Maître Yoda, de passage sur la base, observe en silence. Puis il glisse à Leia : « Le chemin, tu ne choisis pas. Le chemin, ils trouvent. »

Leia, qui décide toujours vite, va devoir guider le groupe au lieu de trancher pour lui.

</ChapterText>

---

<span class="kicker">Connexion · rappel</span>

# Un daily, normalement

<div class="cols cols--wide-left">
<div>

<p class="lead" style="margin-top: 0">Un point <mark>court et quotidien</mark> où l'équipe se synchronise sur son objectif.</p>


### À quoi il répond

- Les blocages découverts **trop tard**
- Chaque personne avance **dans son tunnel**, sans voir les dépendances
- Des réunions et des mails de **reporting** qui s'empilent

### À quoi il sert

- **Voir où on en est** par rapport à l'objectif
- **Faire remonter les obstacles** tôt
- **Ajuster le plan** des prochaines 24 heures, ensemble


</div>
<div>
<IllusDaily />
<div class="box" style="margin-top: 8px">

**À tour de rôle :** hier, aujourd'hui, ce qui me bloque.
Les problèmes se règlent **après**, entre les personnes concernées.

</div>
</div>
</div>

<p class="source">D'après le Scrum Guide (Ken Schwaber et Jeff Sutherland, 2020) : le Daily Scrum dure 15 minutes au plus, même heure, même lieu</p>

<!--
Les trois questions (hier, aujourd'hui, blocages) ne sont plus obligatoires dans le Scrum Guide depuis 2020, mais elles restent le format le plus répandu. Variante : « parcourir le tableau » de droite à gauche, ticket par ticket.
Insister : le daily est pour l'équipe, pas un compte rendu à la hiérarchie.
-->

---

<span class="kicker">Connexion · en groupe · 15'</span>

<Artefacts :items="[['06-facilitation/cartes-comportement.html', 'Cartes comportement'], ['06-facilitation/fiche-observateur-daily.html', 'Fiche d’observation'], ['06-facilitation/tableau-daily.html', 'Tableau du daily']]" />

# Daily Stand-up from hell

<span class="scene">Le briefing de l'escadron qui tourne mal</span>

<div class="hell-cols">
<div>

1. **5 à 7 volontaires** jouent le point quotidien sur l'avancée de la mission
2. Chaque personne tire **en secret** une carte de comportement
3. **5 minutes** de briefing : chaque personne joue sa carte sans l'annoncer
4. Les personnes qui **observent** notent ce qu'elles voient

> Les cartes décrivent des **comportements**, pas des personnes.

</div>
<IllusStandupHell />
</div>

<style scoped>
.hell-cols { display: grid; grid-template-columns: 1fr 440px; gap: 32px; align-items: center; }
</style>

---

<span class="kicker">Connexion · les cartes</span>

<Artefacts :items="[['06-facilitation/cartes-comportement.html', 'Cartes personnage']]" />

# Qui joue quoi ?

<div class="cols">
<div>

1. Chaque volontaire **tire une carte**, face cachée
2. On la lit **en silence** : elle dit quel personnage incarner et comment le jouer
3. On la **garde secrète** jusqu'au debrief

<p class="lead">Parmi vous se cachent peut-être <mark>Yoda, Obi-Wan Kenobi, l'Empereur, C-3PO, Han, Luke, un Ewok</mark>…</p>

</div>
<div class="box">

### Pour l'observation

- Notez ce que chaque personne **dit** ou **fait**
- Devinez **quelle carte** elle joue
- Notez l'**effet** sur la réunion

</div>
</div>

<!--
Les cartes (une par personnage, avec la façon de le jouer et une réplique) sont à imprimer : 7 comportements, Lando et Boba Fett en réserve. Une carte par volontaire.
Ne pas montrer le détail des comportements avant le jeu : il est révélé après le debrief.
Éviter de donner à quelqu'un une carte trop proche de sa façon d'être réelle.
-->

---

<span class="kicker">Connexion · debrief · 6'</span>

# Qu'avez-vous vu ?

- L'observation **devine les cartes**
- **Lesquels** de ces comportements avez-vous vus dans une vraie réunion ce mois-ci ?
- Qu'aurait-on pu faire pour **faciliter** ?

<div class="box" v-click>

Gardez la liste : on la retrouve dans le module **Freins et situations d'inconfort**.

</div>

---

<span class="kicker">Connexion · les cartes révélées</span>

# Qui jouait quoi ?

<div class="grid-3 daily-cards">
<DailyCard id="yoda" name="Yoda" color="#39FF5A" quote="Avancé, le travail a. Fini, il n'est pas.">Parle par énigmes : personne ne sait ce qu'il a fait.</DailyCard>
<DailyCard id="obi-wan" name="Obi-Wan Kenobi" color="#2FB8FF" quote="Vrai… d'un certain point de vue.">Transforme le point en débat de fond.</DailyCard>
<DailyCard id="empereur" name="L'Empereur" color="#FF2B2B" quote="Et toi, pourquoi ce n'est pas fini ?">Fait du daily un rapport à sa personne : lui seul décide.</DailyCard>
<DailyCard id="c3po" name="C-3PO" color="#2FB8FF" quote="Pour être tout à fait précis…">Se lance dans un monologue de détails techniques.</DailyCard>
<DailyCard id="han" name="Han" color="#FFE81F" quote="On peut refaire un rapide tour ?">Arrive en retard et fait tout reprendre depuis le début.</DailyCard>
<DailyCard id="luke" name="Luke" color="#C9A27E" quote="Pour moi, rien à signaler.">Se tait alors qu'il est bloqué.</DailyCard>
<DailyCard id="ewok" name="L'Ewok" color="#C08A55" quote="Yub… yub ? Hmmm.">Ne parle qu'en petits sons : personne ne sait s'il est d'accord.</DailyCard>
<DailyCard id="lando" name="Lando" color="#FF8A2B" reserve quote="Tu peux répéter la question ?">Sur son comlink, il ne suit pas.</DailyCard>
<DailyCard id="boba-fett" name="Boba Fett" color="#8a93a6" reserve quote="On n'a pas le temps pour ça.">Coupe la parole et conteste chaque décision.</DailyCard>
</div>

<!--
L'Empereur est la carte la plus instructive : elle montre le daily détourné en reporting à la hiérarchie, l'inverse de ce qu'on vient de rappeler.
-->

---

<span class="kicker">Concepts</span>

# La posture de <mark>facilitation</mark>

<p class="lead">Faciliter, c'est guider le groupe vers son objectif en s'occupant <mark>du processus</mark>, pas du contenu.</p>

<div class="grid-3">
<div class="card">
<h3>Pas besoin de tout savoir</h3>

Inutile de connaître la réponse : on aide le groupe à la trouver.

</div>
<div class="card">
<h3>Pas de plan parfait</h3>

On prépare, puis on s'adapte à ce qui se passe.

</div>
<div class="card">
<h3>N'évite pas le conflit</h3>

On le rend utile : les désaccords disent ce qui compte.

</div>
</div>

---

<span class="kicker">Concepts</span>

<Artefacts :items="[['06-facilitation/canevas-facilitation.html', 'Canevas de préparation']]" />

# Préparer sa réunion

<div class="cols prep-cols">
<div>

### Poser une question ouverte

Une question fermée appelle un oui ou un non. Une question ouverte appelle <mark>des idées</mark>.

<IllusOutils kind="question" class="q-illus" />

<p class="q-ex">✗ « Est-ce qu'on passe par la ceinture ? »<br>✓ « <strong>Quelle route</strong> nous permet d'arriver avant la patrouille ? »</p>

</div>
<div>

<IllusCanevas v-click />

<p class="prep-hint" v-click>On part du <mark>but</mark>, puis on fait le tour : qui, où, comment, et moi.</p>

</div>
</div>

<style scoped>
.prep-cols { grid-template-columns: 1fr 1.35fr; gap: 2.2rem; align-items: start; }
.prep-cols h3 { margin-bottom: .4rem; }
.prep-cols p { margin: .3rem 0; }
.q-illus { max-width: 380px !important; margin: .6rem 0 .4rem; }
.q-ex { font-size: .9em; }
.prep-hint { font-size: .9em; margin-top: .6rem !important; }
</style>

<!--
Préparer, c'est d'abord une question ouverte : « Est-ce qu'on passe par la ceinture ? » ferme le débat, « Quelle route nous permet d'arriver avant la patrouille ? » l'ouvre.
Puis le canevas, à imprimer pour l'activité qui suit. On commence par le centre, le but : pourquoi cette réunion, qu'aura-t-on en sortant. Puis les quatre zones :
- Personnes : qui doit être là, quelles relations entre elles, ce qu'on attend avant, pendant, après, comment formuler l'invitation.
- Espace : tables ou pas, murs, matériel, outils en ligne.
- Processus : introduction, règles de la séance, le diamant (ouvrir, explorer, converger), clôture.
- Moi : la voix et le corps pour porter l'énergie, ce à quoi on veut prêter attention, la casquette du moment (animer, contribuer, décider).
-->

---

<span class="kicker">Concepts</span>

# La boîte à <mark>outils</mark>

<div class="toolbox">
<div class="card is-key toolbox__wide"><IllusOutils kind="solo" /><div><h3>Individuel, puis collectif</h3><p>Un temps individuel et en silence pour écrire ses idées, puis un tour de partage : tout le monde s'exprime, pas seulement les plus rapides.</p></div></div>
<div class="card" v-click><IllusOutils kind="un-deux-quatre" /><div><h3>1-2-4-Tous</h3><p>En solo, à deux, à quatre, puis tout le groupe.</p></div></div>
<div class="card" v-click><IllusOutils kind="baton" /><div><h3>Bâton de parole</h3><p>Seule la personne qui tient le bâton parle.</p></div></div>
<div class="card" v-click><IllusOutils kind="timebox" /><div><h3>Time-box</h3><p>Une durée par sujet, un minuteur visible.</p></div></div>
<div class="card" v-click><IllusOutils kind="parking" /><div><h3>Parking lot</h3><p>Le hors-sujet est noté, on y revient à la fin.</p></div></div>
<div class="card" v-click><IllusOutils kind="vote" /><div><h3>Vote par points</h3><p>Des gommettes : la priorité ressort.</p></div></div>
<div class="card" v-click><IllusOutils kind="poing" /><div><h3>Fist of Five</h3><p>De 0 à 5 doigts : l'adhésion avant de trancher.</p></div></div>
</div>

<style scoped>
.toolbox { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; margin-top: .4rem; }
.toolbox .card { padding: .55rem .8rem .6rem; display: flex; flex-direction: column; gap: .3rem; }
.toolbox .card h3 { margin: 0; font-size: 1em; color: var(--accent); }
.toolbox .card p { margin: .1rem 0 0; font-size: .76em; line-height: 1.3; }
.toolbox :deep(.outil) { max-height: 74px; }
.toolbox__wide { grid-column: 1 / -1; flex-direction: row !important; align-items: center; gap: 1.2rem !important; }
.toolbox__wide :deep(.outil) { width: 170px; flex: none; }
.toolbox .is-key h3 { color: var(--onhl); }
.toolbox .is-key :deep(.fig), .toolbox .is-key :deep(.fill) { fill: var(--onhl); }
.toolbox .is-key :deep(.note) { fill: #fff; }
.toolbox .is-key :deep(.lbl--muted), .toolbox .is-key :deep(.lbl) { fill: var(--onhl); }
.toolbox .is-key :deep(.arrow), .toolbox .is-key :deep(.board) { stroke: var(--onhl); }
.toolbox .is-key :deep(.tip) { fill: var(--onhl); }
</style>

<!--
Choisir une ou deux techniques adaptées au but de la réunion. Le réflexe de base : un round individuel (chaque personne écrit, en silence) avant le round collectif, pour que tout le monde puisse s'exprimer, y compris les personnes plus discrètes. Ensuite : explorer (1-2-4-Tous), entendre tout le monde (bâton de parole), tenir le temps (time-box, parking lot), prioriser (vote par points), décider (Fist of Five).
Le bâton de parole et le parking lot ont été vus à l'embarquement : les rappeler.
1-2-4-Tous vient des Liberating Structures (Henri Lipmanowicz et Keith McCandless).
-->

---

<span class="kicker">Concepts · boîte à outils</span>

# Workshop <mark>Tactics</mark>

<a class="wt-box" href="https://pipdecks.com/products/workshop-tactics" target="_blank" rel="noopener"><PublicImg src="images/workshop-tactics-box.webp" alt="Le paquet de cartes Workshop Tactics" /></a>

<p class="lead wt-lead">Un jeu de cartes de facilitation : une carte par technique, avec <strong>quand l'utiliser</strong> au recto et <strong>les étapes</strong> au verso.</p>

<div class="grid-2 wt">
<div class="card wt-card">
<div class="wt-top"><span class="wt-fam">Technique</span><span class="wt-time">15'</span></div>
<h3>Meeting Wizard</h3>
<p class="wt-why">Poser le cadre en début de réunion, validé par tout le monde.</p>
<ol>
<li><strong>Intention</strong> : pourquoi cette réunion ?</li>
<li><strong>Résultat attendu</strong> : qu'aura-t-on en sortant ?</li>
<li><strong>Déroulé</strong> : les étapes, dans l'ordre</li>
<li><strong>Rôles</strong> : qui anime, qui note, qui tient le temps</li>
<li><strong>Règles</strong> et <strong>horaires</strong>, pauses comprises</li>
</ol>
<p class="wt-ex">Le groupe peut tout amender, puis on commence.</p>
</div>
<div class="card wt-card">
<div class="wt-top"><span class="wt-fam">Discuter</span><span class="wt-time">1 h</span></div>
<h3>Democratic Discussion</h3>
<p class="wt-why">Construire l'ordre du jour ensemble, et voir où on en est.</p>
<div class="wt-board"><span>À discuter</span><span>En cours</span><span>Discuté</span></div>
<ol>
<li>Chaque personne écrit ses sujets, un par post-it</li>
<li>Vote : les sujets sont classés par nombre de voix</li>
<li><strong>10 minutes</strong> par sujet, minuteur visible</li>
<li>À la sonnerie, le groupe choisit : on continue ou on passe</li>
</ol>
</div>
</div>

<p class="source wt-src">Workshop Tactics · Charles Burdett, Pip Decks · <a href="https://pipdecks.com/products/workshop-tactics" target="_blank" rel="noopener">voir les cartes sur pipdecks.com</a></p>

<style scoped>
.wt { gap: 1.2rem; margin-top: .6rem; }
.wt-box { position: absolute; top: 28px; right: 60px; }
.wt-box img { display: block; height: 205px; width: auto; filter: drop-shadow(0 0 18px rgba(255, 232, 31, .25)); }
.wt-src a { color: var(--accent); text-decoration: underline; }
.slidev-layout p.wt-lead { max-width: 880px; }
.wt-card { padding: .8rem 1.1rem; font-size: .82em; }
.wt-card h3 { margin: .15rem 0 .2rem; font-size: 1.35em; }
.wt-top { display: flex; justify-content: space-between; font-family: var(--mono); font-size: .8em; text-transform: uppercase; letter-spacing: .08em; }
.wt-fam { color: var(--accent); font-weight: 700; }
.wt-time { color: var(--muted); }
.wt-why { margin: 0 0 .4rem; color: var(--hl); font-weight: 700; }
.wt-card ol { margin: 0; padding-left: 1.3em; }
.wt-card li { margin: .15em 0; line-height: 1.3; }
.wt-ex { margin: .4rem 0 0; color: var(--muted); font-style: italic; }
.wt-board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: .45rem; }
.wt-board span { border: 2px solid var(--line); padding: 2px 6px; font-family: var(--mono); font-size: .75em; text-align: center; }
.wt-board span:first-child { border-color: var(--hl); color: var(--hl); }
</style>

<!--
Workshop Tactics (Pip Decks) : un jeu de cartes, chaque carte est une technique d'atelier. Elles sont rangées par famille selon le besoin du groupe : se fixer un but, comprendre, formuler le problème, trouver des idées, évaluer, décider, discuter, plus des techniques de base. Le jeu est payant : pipdecks.com.
Meeting Wizard : à afficher en ouverture de toute réunion. Il répond aux questions que le groupe se pose sans les dire : pourquoi on est là, qu'est-ce qu'on doit produire, combien de temps ça dure.
Democratic Discussion : le format Lean Coffee. Le groupe choisit ses sujets et l'ordre ; le minuteur et le vote « on continue ? » évitent qu'un sujet mange toute la réunion.
Origines citées sur les cartes : Meeting Wizard, Hoier, Hersted et Lausten (2011) ; Democratic Discussion, Jim Benson et Jeremy Lightsmith (2009).
Les cartes : https://pipdecks.com/products/workshop-tactics (cliquer sur le paquet).
Pour la mini-réunion qui suit : chaque personne peut ouvrir avec un Meeting Wizard express (intention, résultat attendu, durée) en 30 secondes.
-->

---

<span class="kicker">Pratique · par trois · 17'</span>

<Artefacts :items="[['06-facilitation/canevas-facilitation.html', 'Canevas de préparation'], ['06-facilitation/cartes-sujet.html', 'Cartes sujet']]" />

# Votre mini-réunion

<span class="scene">Le conseil est divisé entre deux routes</span>

<div class="cols">
<div>

1. **En solo, 2'** : tirez un sujet et remplissez le **canevas** (au moins le but et le processus)
2. Chaque personne anime une réunion de **5 minutes**
3. Les deux autres participent… et peuvent **rejouer discrètement une carte** du briefing
4. On tourne : trois passages

</div>
<div class="box">

### Sujets possibles

- Choisir entre deux routes
- Répartir les tours de garde
- Décider quoi laisser derrière soi

</div>
</div>

> C-3PO montre la différence : l'expertise donne la réponse, la facilitation pose la question.

<p class="more">D'autres outils : <a href="https://www.sessionlab.com/library" target="_blank" rel="noopener">SessionLab</a> · <a href="https://www.liberatingstructures.com/ls-menu/" target="_blank" rel="noopener">Liberating Structures</a> · <a href="https://toolbox.hyperisland.com/" target="_blank" rel="noopener">Hyper Island Toolbox</a> · <a href="https://retromat.org/fr/" target="_blank" rel="noopener">Retromat</a> · <a href="https://pipdecks.com/products/workshop-tactics" target="_blank" rel="noopener">Workshop Tactics</a></p>

<style scoped>
.more { margin-top: 1rem; font-size: .8em; color: var(--muted); }
.more a { color: var(--accent); text-decoration: underline; }
</style>

---

<span class="kicker">Conclusion · 10'</span>

# Une responsabilité partagée

<p class="lead">La facilitation n'est pas réservée à la personne qui anime : <mark>tout le monde</mark> peut aider une réunion à avancer.</p>

Quel geste de facilitation ferez-vous, même sans animer ?
