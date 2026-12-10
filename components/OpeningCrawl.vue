<!-- Le texte d'ouverture qui défile en perspective. Figé à l'export, animé en présentation. -->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

defineProps<{ episode: string; title: string }>()

const { currentPage, isPrintMode } = useNav()
const { $page } = useSlideContext()
// On relance le défilement à chaque arrivée sur la slide
const playing = computed(() => !isPrintMode.value && currentPage.value === $page.value)
</script>

<template>
  <div class="crawl" aria-live="off">
    <div class="crawl__plane">
      <div :key="String(playing)" class="crawl__text" :class="{ 'is-playing': playing }">
        <p class="crawl__episode">{{ episode }}</p>
        <p class="crawl__title">{{ title }}</p>
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.crawl {
  position: absolute;
  inset: 0;
  overflow: hidden;
  perspective: 420px;
  perspective-origin: 50% 30%;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 30%, #000 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 30%, #000 100%);
}

.crawl__plane {
  position: absolute;
  left: 50%;
  bottom: -40px;
  width: 760px;
  height: 900px;
  margin-left: -380px;
  transform: rotateX(28deg);
  transform-origin: 50% 100%;
}

.crawl__text {
  position: absolute;
  top: 0;
  width: 100%;
  color: var(--hl);
  font-family: var(--font);
  font-weight: 700;
  font-size: 40px;
  line-height: 1.45;
  text-align: justify;
  transform: translateY(260px);
}

.crawl__text.is-playing {
  animation: crawl 60s linear forwards;
}

.crawl__text :deep(p) {
  margin: 0 0 1.1em;
}

.crawl__episode,
.crawl__title {
  text-align: center;
  font-family: var(--title);
  text-transform: uppercase;
}

.crawl__episode {
  font-size: 30px;
  letter-spacing: 0.1em;
  margin-bottom: 0.2em !important;
}

.crawl__title {
  font-size: 54px;
  font-weight: 900;
  letter-spacing: 0.06em;
}

@keyframes crawl {
  from { transform: translateY(900px); }
  to { transform: translateY(-1900px); }
}
</style>
