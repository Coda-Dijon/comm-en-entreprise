<!-- Image du dossier public/, préfixée par la base du site (GitHub Pages sert le deck sous un sous-chemin). -->
<script setup lang="ts">
const props = defineProps<{ src: string; alt?: string }>()
const url = `${import.meta.env.BASE_URL}${props.src.replace(/^\//, '')}`
</script>

<template>
  <img :src="url" :alt="alt ?? ''">
</template>
