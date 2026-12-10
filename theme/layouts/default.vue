<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { useSaber } from '../saber'
defineProps<{ eyebrow?: string }>()
const { $page } = useSlideContext()
const saber = useSaber($page)
</script>
<template>
  <div class="slidev-layout" :style="{ '--saber': saber }">
    <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
    <slot />
  </div>
</template>
