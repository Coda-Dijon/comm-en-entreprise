<script setup lang="ts">
/*
 * Liens vers les imprimables d'une activité, en haut à droite de la slide.
 * Les fichiers viennent de artefacts/, servis via le lien symbolique public/artefacts.
 * Usage : <Artefacts :items="[['01-fondamentaux/message-du-vent.html', 'Message du vent']]" />
 */
defineProps<{ items: [string, string][] }>()

const base = import.meta.env.BASE_URL
</script>

<template>
  <nav class="artefacts" aria-label="Imprimables de l'activité">
    <a
      v-for="[path, label] in items"
      :key="path"
      :href="`${base}artefacts/${path}`"
      target="_blank"
      rel="noopener"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 9V3h10v6M7 18H4v-7h16v7h-3M7 14h10v7H7z" />
      </svg>
      {{ label }}
    </a>
  </nav>
</template>

<style scoped>
.artefacts {
  position: absolute;
  top: 22px;
  right: 34px;
  display: flex;
  gap: 8px;
  z-index: 5;
}
.artefacts a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1px solid var(--accent);
  border-radius: 999px;
  color: var(--accent);
  font-size: 12px;
  line-height: 1.2;
  text-decoration: none;
  background: rgba(0, 0, 0, 0.6);
}
.artefacts a:hover {
  background: var(--accent);
  color: var(--onhl, #000);
}
.artefacts svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linejoin: round;
}
</style>
