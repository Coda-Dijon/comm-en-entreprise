<script setup lang="ts">
/*
 * Encart photo d'un personnage (fiches des six types, module 04).
 * Image attendue : public/images/pcm/<id>.jpg (ou .png, .webp), format paysage 16:9.
 * Tant que le fichier manque, un cadre en pointillés indique le chemin attendu.
 */
import { computed, ref } from 'vue'

const props = defineProps<{ id: string; alt?: string }>()

const EXTENSIONS = ['jpg', 'png', 'webp']
const attempt = ref(0)
const missing = ref(false)

const src = computed(
  () => `${import.meta.env.BASE_URL}images/pcm/${props.id}.${EXTENSIONS[attempt.value]}`,
)

function next() {
  if (attempt.value < EXTENSIONS.length - 1) attempt.value++
  else missing.value = true
}
</script>

<template>
  <figure class="pilot-photo">
    <img v-if="!missing" :src="src" :alt="alt ?? id" @error="next">
    <figcaption v-else class="pilot-photo__empty">
      <span>Photo du film</span>
      <code>public/images/pcm/{{ id }}.jpg</code>
    </figcaption>
  </figure>
</template>

<style scoped>
.pilot-photo {
  margin: 0;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 6px;
  overflow: hidden;
  background: #05070B;
  outline: 2px solid var(--pcm, var(--accent));
  outline-offset: -2px;
}
.pilot-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.pilot-photo__empty {
  height: 100%;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 2px dashed var(--line);
  border-radius: 6px;
  color: var(--muted);
  font-size: 15px;
}
.pilot-photo__empty code {
  font-size: 12px;
  color: var(--pcm, var(--accent));
  background: none;
}
</style>
