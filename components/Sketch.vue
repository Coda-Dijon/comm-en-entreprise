<script setup lang="ts">
/*
 * Une planche de sketchnote (fond blanc) posée sur la slide, comme une feuille.
 * Image attendue dans public/images/<src>. Hauteur maximale réglable.
 */
import { computed } from 'vue'

const props = withDefaults(defineProps<{ src: string; alt?: string; height?: number; credit?: string }>(), {
  height: 470,
  credit: '@blocculus',
})

const url = computed(() => `${import.meta.env.BASE_URL}images/${props.src}`)
</script>

<template>
  <figure class="sketch">
    <img :src="url" :alt="alt ?? ''" :style="{ maxHeight: `${height}px` }">
    <figcaption v-if="credit">{{ credit }}</figcaption>
  </figure>
</template>

<style scoped>
.sketch {
  margin: 8px auto 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.sketch img {
  display: block;
  max-width: 100%;
  background: #fff;
  border-radius: 6px;
  padding: 8px 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, .55), 0 0 0 1px rgba(255, 232, 31, .25);
}
.sketch figcaption {
  font-size: 11px;
  letter-spacing: .08em;
  opacity: .55;
}
</style>
