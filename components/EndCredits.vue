<!--
  Fin façon film : le logo se referme en volet circulaire (iris), puis le générique
  passe carton par carton et le dernier reste à l'écran.
  En présentation, l'animation démarre à l'arrivée sur le slide. À l'export, tout est posé.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

const { currentPage, isPrintMode } = useNav()
const { $page } = useSlideContext()
const playing = computed(() => !isPrintMode.value && currentPage.value === $page.value)
</script>

<template>
  <div :key="String(playing)" class="end" :class="{ 'is-playing': playing, 'is-static': !playing }">
    <div class="end__iris">
      <SwLogo top="La mission" bottom="rebelle" />
    </div>

    <div class="end__card end__card--1">
      <p class="role">Avec</p>
      <p class="star">Aurélien Celestrano</p>
      <p class="star">Yoan Thirion</p>
    </div>

    <div class="end__card end__card--2">
      <p class="role">Et</p>
      <p class="star star--promo">La Promo B1 · 2028</p>
      <p class="as">dans le rôle de l'équipage rebelle</p>
    </div>

    <div class="end__card end__card--3">
      <dl class="cast">
        <dt>Luke, Han, Leia</dt><dd>Promo B1 · 2028</dd>
        <dt>Lando, C-3PO, Chewbacca</dt><dd>Promo B1 · 2028</dd>
        <dt>Cassian, Boba Fett</dt><dd>Promo B1 · 2028</dd>
        <dt>Mission</dt><dd>Communication en entreprise</dd>
      </dl>
      <p class="wookiee">Aucun Wookiee n'a été maltraité pendant cette formation.</p>
    </div>
  </div>
</template>

<style scoped>
.end {
  position: absolute;
  inset: 0;
  background: #000;
  overflow: hidden;
  font-family: var(--title);
  text-transform: uppercase;
  text-align: center;
  color: var(--hl);
}

.end__iris,
.end__card {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.end p { margin: 0; }

.role {
  font-size: 22px;
  letter-spacing: 0.3em;
  color: var(--fg);
}

.star {
  font-size: 50px;
  font-weight: 900;
  letter-spacing: 0.08em;
  filter: drop-shadow(0 0 10px rgba(255, 232, 31, 0.35));
}

.star--promo { font-size: 58px; }

.as {
  font-family: var(--font);
  text-transform: none;
  font-size: 22px;
  color: var(--fg);
  font-style: italic;
}

.cast {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 40px;
  row-gap: 14px;
  margin: 0;
  font-size: 20px;
  letter-spacing: 0.12em;
}
.cast dt { text-align: right; color: var(--fg); }
.cast dd { margin: 0; text-align: left; font-weight: 700; }

.wookiee {
  margin-top: 40px !important;
  font-family: var(--font);
  text-transform: none;
  font-size: 17px;
  color: var(--muted);
}

/* ---------- Présentation : iris, puis cartons ---------- */
.is-playing .end__iris {
  animation: iris 1.6s ease-in 2.4s forwards;
}
.is-playing .end__card { opacity: 0; }
.is-playing .end__card--1 { animation: card 5s ease 4.6s forwards; }
.is-playing .end__card--2 { animation: card 5s ease 10s forwards; }
.is-playing .end__card--3 { animation: last 1.4s ease 15.4s forwards; }

@keyframes iris {
  from { clip-path: circle(75% at 50% 50%); }
  to { clip-path: circle(0% at 50% 50%); }
}

@keyframes card {
  0% { opacity: 0; transform: scale(0.96); }
  15%, 80% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.02); }
}

@keyframes last {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: none; }
}

/* ---------- Export : une seule planche, tout est visible ---------- */
.is-static .end__iris {
  justify-content: flex-start;
  padding-top: 40px;
  transform: scale(0.55);
  transform-origin: 50% 0;
}
.is-static .end__card--1 { justify-content: flex-start; padding-top: 250px; }
.is-static .end__card--1 .star { font-size: 36px; }
.is-static .end__card--2 { justify-content: flex-start; padding-top: 420px; }
.is-static .end__card--2 .role { display: none; }
.is-static .end__card--2 .star { font-size: 40px; }
.is-static .end__card--3 { display: none; }
</style>
