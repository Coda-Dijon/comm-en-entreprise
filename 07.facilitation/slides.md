---
layout: section
number: 7
part: Facilitation
---

# <mark>Facilitation</mark>

Scène du conseil divisé entre deux routes · 50 minutes.


---
layout: statement
class: chapter-slide
transition: film
---

<ChapterText episode="Chapitre VII" title="Deux routes">

Grâce à Luke, le conseil hésite maintenant entre deux routes. Le premier briefing de l'escadron tourne au désastre : personne n'écoute, tout le monde décide.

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

<Artefacts :items="[['07-facilitation/cartes-comportement.html', 'Cartes comportement'], ['07-facilitation/fiche-observateur-daily.html', 'Fiche d’observation'], ['07-facilitation/tableau-daily.html', 'Tableau du daily']]" />

# Daily Stand-up from hell

<span class="scene">Le briefing de l'escadron qui tourne mal</span>

1. **5 à 7 volontaires** jouent le point quotidien sur l'avancée de la mission
2. Chaque personne tire **en secret** une carte de comportement
3. **5 minutes** de briefing : chaque personne joue sa carte sans l'annoncer
4. Les personnes qui **observent** notent ce qu'elles voient

> Les cartes décrivent des **comportements**, pas des personnes.

---

<span class="kicker">Connexion · les cartes</span>

<Artefacts :items="[['07-facilitation/cartes-comportement.html', 'Cartes personnage']]" />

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

# Préparer sa réunion

<div class="cols cols--wide-right" style="align-items: start">
<div>

### Une question ouverte

Elle ne se répond pas par oui ou non. Elle invite à explorer.

- ✗ « Est-ce qu'on passe par la ceinture ? »
- ✓ « **Quelle route** nous permet d'arriver avant la patrouille ? »

</div>
<div>

### Une boîte à outils

<div class="grid-2 tools">
<div class="card is-key tools__wide"><h3>Individuel, puis collectif</h3><p>Un temps individuel et en silence pour écrire ses idées, puis un tour de partage : tout le monde s'exprime, pas seulement les plus rapides.</p></div>
<div class="card"><h3>1-2-4-Tous</h3><p>En solo, à deux, à quatre, puis tout le groupe : tout le monde a réfléchi avant de parler.</p></div>
<div class="card"><h3>Bâton de parole</h3><p>Un tour où chaque personne parle, sans être coupée.</p></div>
<div class="card"><h3>Time-box</h3><p>Une durée par sujet, un gardien du temps visible.</p></div>
<div class="card"><h3>Parking lot</h3><p>Le hors-sujet est noté, on y revient à la fin.</p></div>
<div class="card"><h3>Vote par points</h3><p>Trois gommettes par personne pour faire émerger les priorités.</p></div>
<div class="card"><h3>Poing à cinq</h3><p>De 0 à 5 doigts : mesurer l'adhésion avant de trancher.</p></div>
</div>

</div>
</div>

<!--
Préparer, c'est choisir une question ouverte et une ou deux techniques adaptées au but de la réunion. Le réflexe de base : un round individuel (chaque personne écrit, en silence) avant le round collectif, pour que tout le monde puisse s'exprimer, y compris les personnes plus discrètes. Ensuite : explorer (1-2-4-Tous), entendre tout le monde (bâton de parole), tenir le temps (time-box, parking lot), prioriser (vote par points), décider (poing à cinq).
Le bâton de parole et le parking lot ont été vus à l'embarquement : les rappeler.
1-2-4-Tous vient des Liberating Structures (Henri Lipmanowicz et Keith McCandless).
-->

---

<span class="kicker">Pratique · par trois · 17'</span>

<Artefacts :items="[['07-facilitation/cartes-sujet.html', 'Cartes sujet']]" />

# Votre mini-réunion

<span class="scene">Le conseil est divisé entre deux routes</span>

<div class="cols">
<div>

1. Chaque personne anime une réunion de **5 minutes**
2. Les deux autres participent… et peuvent **rejouer discrètement une carte** du briefing
3. On tourne : trois passages

</div>
<div class="box">

### Sujets possibles

- Choisir entre deux routes
- Répartir les tours de garde
- Décider quoi laisser derrière soi

</div>
</div>

> C-3PO montre la différence : l'expertise donne la réponse, la facilitation pose la question.

---

<span class="kicker">Conclusion · 10'</span>

# Une responsabilité partagée

<p class="lead">La facilitation n'est pas réservée à la personne qui anime : <mark>tout le monde</mark> peut aider une réunion à avancer.</p>

Quel geste de facilitation ferez-vous, même sans animer ?
