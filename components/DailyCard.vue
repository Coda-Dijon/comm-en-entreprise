<script setup lang="ts">
import { computed } from 'vue'

// Carte personnage du Daily Stand-up from hell (module 07), avec l'image imprimée sur la carte.
// Les images sont dans artefacts/07-facilitation/images/<id>.png (publiées via public/artefacts).
const props = defineProps<{ id: string; name: string; color?: string; quote?: string; reserve?: boolean }>()

const url = computed(() => `${import.meta.env.BASE_URL}artefacts/07-facilitation/images/${props.id}.png`)
</script>

<template>
  <div class="dcard" :class="{ 'dcard--reserve': reserve }" :style="{ '--c': color ?? '#8a93a6' }">
    <img :src="url" :alt="name">
    <div class="dcard__body">
      <h3>{{ name }}<small v-if="reserve"> · réserve</small></h3>
      <p><slot /></p>
      <em v-if="quote">« {{ quote }} »</em>
    </div>
  </div>
</template>

<style scoped>
.dcard {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 8px 10px 8px 8px;
  border: 1px solid rgba(255, 255, 255, .14);
  border-top: 3px solid var(--c);
  border-radius: 8px;
  background: rgba(255, 255, 255, .04);
  min-height: 0;
}
.dcard img {
  flex: 0 0 auto;
  width: 64px;
  height: 80px;
  object-fit: contain;
  background: #fff;
  border-radius: 5px;
  padding: 2px;
  box-shadow: 0 0 0 2px var(--c);
}
.dcard__body { min-width: 0; }
.dcard h3 {
  margin: 0 0 3px;
  font-size: 13px;
  line-height: 1.15;
  color: var(--c);
}
.dcard h3 small { font-size: 10px; opacity: .7; }
.dcard p {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.35;
}
.dcard em {
  display: block;
  margin-top: 3px;
  font-size: 10.5px;
  line-height: 1.3;
  opacity: .75;
}
.dcard--reserve { opacity: .8; border-style: dashed; border-top-style: solid; }
</style>
