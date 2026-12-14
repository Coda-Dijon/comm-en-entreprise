<!-- Présentation d'un chapitre : le texte posé à l'écran, qui apparaît en fondu.
     Le passage au slide suivant se fait en fondu au noir (transition « film », voir star-wars.css).
     Seuls les Épisodes I et II (début de chaque jour) gardent le texte déroulant (OpeningCrawl) et la musique. -->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

defineProps<{ episode: string; title: string }>()

const { currentPage, isPrintMode } = useNav()
const { $page } = useSlideContext()
const playing = computed(() => !isPrintMode.value && currentPage.value === $page.value)
</script>

<template>
  <div :key="String(playing)" class="chapter" :class="{ 'is-playing': playing }">
    <p class="chapter__episode">{{ episode }}</p>
    <p class="chapter__title">{{ title }}</p>
    <div class="chapter__text"><slot /></div>
  </div>
</template>

<style scoped>
.chapter {
  max-width: 960px;
  margin: 0 auto;
  text-align: center;
}

.chapter__episode {
  margin: 0 0 6px;
  color: var(--accent);
  font-family: var(--title);
  font-size: 22px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.chapter__title {
  margin: 0 0 34px;
  color: var(--hl);
  font-family: var(--title);
  font-size: 50px;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.chapter__text {
  color: var(--fg);
  font-family: var(--font);
  font-size: 25px;
  line-height: 1.5;
}

.chapter__text :deep(p) {
  margin: 0 0 0.9em;
}

/* Apparition en fondu, une ligne après l'autre, comme un carton de film */
.is-playing > * {
  opacity: 0;
  animation: chapter-in 1.6s ease forwards;
}
.is-playing .chapter__title { animation-delay: 0.5s; }
.is-playing .chapter__text { animation-delay: 1.3s; }

@keyframes chapter-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>
