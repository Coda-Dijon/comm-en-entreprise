<!--
Aperçu de vidéo YouTube qu'on lance d'un clic.
Avant le clic : la miniature locale (public/images/videos/<id>.jpg) et un bouton lecture ; YouTube n'est pas contacté.
Au clic : le lecteur youtube-nocookie se charge et démarre. En quittant le slide, la vidéo s'arrête.
À l'export (PDF, PNG) : la miniature reste, avec l'adresse courte de la vidéo.
Le clic ne fait pas avancer le slide.
-->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

const props = defineProps<{ id: string; title: string; channel?: string; duration?: string }>()

const { currentPage, isPrintMode } = useNav()
const { $page } = useSlideContext()

const playing = ref(false)
const thumb = `${import.meta.env.BASE_URL}images/videos/${props.id}.jpg`
const src = computed(() => `https://www.youtube-nocookie.com/embed/${props.id}?autoplay=1&rel=0&modestbranding=1`)

watch(currentPage, p => { if (p !== $page.value) playing.value = false })
</script>

<template>
  <figure class="vprev">
    <div class="vprev__frame">
      <iframe
        v-if="playing && !isPrintMode"
        :src="src"
        :title="title"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowfullscreen
      />
      <button v-else class="vprev__poster" type="button" :aria-label="`Lire la vidéo : ${title}`" @click.stop="playing = true">
        <img :src="thumb" alt="">
        <span class="vprev__play" aria-hidden="true"><svg viewBox="0 0 68 48"><path d="M66.5 7.7A8.5 8.5 0 0 0 60.5 1.7C55.2.3 34 .3 34 .3S12.8.3 7.5 1.7a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3Z" /><path d="M27 34.3 44.7 24 27 13.7Z" fill="#fff" /></svg></span>
        <span v-if="duration" class="vprev__dur">{{ duration }}</span>
      </button>
    </div>
    <figcaption>
      <strong>{{ title }}</strong>
      <span v-if="channel">{{ channel }}</span>
      <span class="vprev__url">youtu.be/{{ id }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.vprev { margin: 0; display: flex; flex-direction: column; gap: 10px; }
.vprev__frame { position: relative; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; background: #000; border: 1px solid var(--line); box-shadow: 0 0 26px rgba(47, 184, 255, .22); }
.vprev__frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.vprev__poster { position: absolute; inset: 0; padding: 0; border: 0; background: none; cursor: pointer; }
.vprev__poster img { width: 100%; height: 100%; object-fit: cover; display: block; transition: filter .2s, transform .3s; }
.vprev__poster:hover img { filter: brightness(.85); transform: scale(1.02); }
.vprev__play { position: absolute; left: 50%; top: 50%; width: 92px; transform: translate(-50%, -50%); transition: transform .2s; filter: drop-shadow(0 4px 14px rgba(0, 0, 0, .5)); }
.vprev__play svg { display: block; width: 100%; }
.vprev__play path:first-child { fill: #e62117; }
.vprev__poster:hover .vprev__play { transform: translate(-50%, -50%) scale(1.1); }
.vprev__dur { position: absolute; right: 10px; bottom: 10px; padding: 2px 7px; border-radius: 4px; background: rgba(0, 0, 0, .8); color: #fff; font: 600 14px var(--font); }
.vprev figcaption { font-size: 16px; color: var(--muted); display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: baseline; }
.vprev figcaption strong { color: var(--fg); flex-basis: 100%; }
.vprev__url { margin-left: auto; font-family: var(--mono, monospace); font-size: 14px; color: var(--saber-blue); }
</style>
